import { z } from 'zod';
import { prisma } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { ok, fail, handleError } from '@/lib/api';
import { resolveCase } from '@/lib/moderation-service';
import { isOperator } from '@/lib/operator';

export const dynamic = 'force-dynamic';

const body = z.strictObject({
  outcome: z.enum(['RESTORED', 'REMOVED', 'PENALIZED']),
  /** 공개 기록에 그대로 실린다. */
  note: z.string().trim().min(1).max(500),
});

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const user = await currentUser();
    if (!user || !isOperator(user.id)) return fail(403, '권한이 없습니다.');
    const { id } = await ctx.params;
    const payload = body.parse(await request.json().catch(() => null));
    const result = await prisma.$transaction((tx) => resolveCase(tx, id, { ...payload, operatorId: user.id }));
    if (!result.ok) return fail(result.status, result.error);
    return ok({ resolved: true });
  } catch (error) {
    return handleError(error);
  }
}
