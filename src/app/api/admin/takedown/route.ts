import { z } from 'zod';
import { prisma } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { ok, fail, handleError } from '@/lib/api';
import { setBlinded } from '@/lib/moderation-service';
import { isOperator } from '@/lib/operator';

export const dynamic = 'force-dynamic';

const body = z.strictObject({
  targetType: z.enum(['POST', 'POST_COMMENT', 'COMMENT']),
  targetId: z.string().min(1),
  /** 공개 기록에 그대로 실린다. */
  reason: z.string().trim().min(1).max(500),
});

/** 법적 임시조치(plan 6.5): 블라인드와 공개 기록만. 점수·순위·배정에는 닿지 않는다. */
export async function POST(request: Request) {
  try {
    const user = await currentUser();
    if (!isOperator(user?.id)) return fail(403, '권한이 없습니다.');
    const { targetType, targetId, reason } = body.parse(await request.json().catch(() => null));
    const where = { id: targetId };
    const select = { id: true };

    const found = await prisma.$transaction(async (tx) => {
      const target =
        targetType === 'POST'
          ? await tx.post.findUnique({ where, select })
          : targetType === 'POST_COMMENT'
            ? await tx.postComment.findUnique({ where, select })
            : await tx.talkComment.findUnique({ where, select });
      if (!target) return false;
      await setBlinded(tx, { targetType, targetId }, new Date());
      await tx.auditLog.create({ data: { actor: 'OPERATOR', action: 'TAKEDOWN', targetType, targetId, detail: { note: reason } } });
      return true;
    });
    if (!found) return fail(404, '대상을 찾을 수 없습니다.');
    return ok({ blinded: true });
  } catch (error) {
    return handleError(error);
  }
}
