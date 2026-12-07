import { z } from 'zod';
import { prisma } from '@/lib/db';
import { currentUser, isSuspended } from '@/lib/auth';
import { ok, fail, handleError, countSince } from '@/lib/api';
import { ABUSE_LIMITS, checkRate } from '@/lib/abuse';
import { JURY_RULES } from '@/lib/jury-rules';
import { openCaseIfNeeded } from '@/lib/moderation-service';

export const dynamic = 'force-dynamic';

const body = z.object({
  targetType: z.enum(['ITEM', 'COMMENT', 'THEME', 'USER', 'POST', 'POST_COMMENT']),
  targetId: z.string().min(1).max(64),
  reason: z.enum(['SPAM', 'ADVERTISING', 'VOTE_MANIPULATION', 'ABUSIVE', 'COPYRIGHT', 'AI_GENERATED', 'OTHER']),
  detail: z.string().trim().max(2_000).optional(),
});

/** 신고 접수. 운영자는 '규칙 위반'만 처리하고 콘텐츠의 옳고 그름은 판단하지 않는다. */
export async function POST(request: Request) {
  try {
    const user = await currentUser();
    if (!user) return fail(401, '로그인이 필요합니다.');
    if (isSuspended(user)) return fail(403, '제재 중인 계정입니다.');

    const recent = await countSince(prisma.report, { reporterId: user.id }, 86_400);
    const rate = checkRate(recent, ABUSE_LIMITS.REPORTS_PER_DAY, 86_400);
    if (!rate.allowed) return fail(429, rate.reason!);

    const payload = body.parse(await request.json());
    const target = { targetType: payload.targetType, targetId: payload.targetId };

    const banned = await prisma.sanction.findFirst({
      where: {
        userId: user.id,
        kind: 'REPORT_BAN',
        liftedAt: null,
        createdAt: { gte: new Date(Date.now() - JURY_RULES.REPORT_BAN_DAYS * 86_400_000) },
      },
      select: { id: true },
    });
    if (banned) return fail(403, '신고 권한이 정지된 계정입니다.');

    const duplicate = await prisma.report.findFirst({
      where: { ...target, reporterId: user.id, status: 'OPEN' },
      select: { id: true },
    });
    if (duplicate) return ok({ report: { id: duplicate.id }, alreadyReported: true });

    // 문서 신고의 문제 리비전은 서버가 현재 리비전으로 채운다(화면의 리비전 선택은 1b).
    const item =
      payload.targetType === 'ITEM'
        ? await prisma.item.findUnique({ where: { id: payload.targetId }, select: { revision: true } })
        : null;

    const report = await prisma.$transaction(async (tx) => {
      const created = await tx.report.create({
        data: { ...payload, reporterId: user.id, revisionId: item?.revision },
        select: { id: true, status: true },
      });
      await openCaseIfNeeded(tx, target);
      return created;
    });

    return ok({ report }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}
