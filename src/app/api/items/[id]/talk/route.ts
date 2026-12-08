import { z } from 'zod';
import { prisma } from '@/lib/db';
import { currentUser, isSuspended } from '@/lib/auth';
import { ok, fail, handleError, countSince } from '@/lib/api';
import { ABUSE_LIMITS, checkRate } from '@/lib/abuse';
import { notificationsFor } from '@/lib/notify';
import { blockedBodyUrls } from '@/lib/edit-filter';
import { BLINDED_ERROR } from '@/lib/comments';

export const dynamic = 'force-dynamic';

const body = z.object({
  bodyText: z.string().trim().min(1).max(5_000),
  parentId: z.string().cuid().optional(),
});

/** 토론(talk) 문서 — 편집 근거와 반박이 오가는 곳. */
export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id: itemId } = await ctx.params;
    const user = await currentUser();
    if (!user) return fail(401, '로그인이 필요합니다.');
    if (isSuspended(user)) return fail(403, '제재 중인 계정입니다.');

    const recent = await countSince(prisma.talkComment, { authorId: user.id }, 3_600);
    const rate = checkRate(recent, ABUSE_LIMITS.COMMENTS_PER_HOUR, 3_600);
    if (!rate.allowed) return fail(429, rate.reason!);

    const payload = body.parse(await request.json());
    const block = blockedBodyUrls([payload.bodyText]);
    if (block.length) return fail(422, 'blocked', { block });

    const item = await prisma.item.findUnique({ where: { id: itemId }, select: { id: true, isRemoved: true } });
    if (!item || item.isRemoved) return fail(404, '항목을 찾을 수 없습니다.');

    let parentAuthorId: string | null = null;
    if (payload.parentId) {
      const parent = await prisma.talkComment.findUnique({
        where: { id: payload.parentId },
        select: { itemId: true, authorId: true, blindedAt: true },
      });
      if (!parent || parent.itemId !== itemId) return fail(400, '답글 대상을 찾을 수 없습니다.');
      if (parent.blindedAt) return fail(409, BLINDED_ERROR);
      parentAuthorId = parent.authorId;
    }

    const comment = await prisma.$transaction(async (tx) => {
      const created = await tx.talkComment.create({
        data: { itemId, authorId: user.id, parentId: payload.parentId, body: payload.bodyText },
        select: { id: true, body: true, createdAt: true, parentId: true },
      });
      if (payload.parentId) {
        const rows = notificationsFor({ kind: 'TALK_REPLY', actorId: user.id, recipientId: parentAuthorId, itemId, refId: created.id });
        if (rows.length) await tx.notification.createMany({ data: rows });
      }
      return created;
    });

    return ok({ comment }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}
