import { prisma } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { ok, fail, handleError } from '@/lib/api';
import { listOpenCases } from '@/lib/moderation-service';
import { isOperator } from '@/lib/operator';

export const dynamic = 'force-dynamic';

/** 운영자 대기 사건. 신고자 id 는 돌려주지 않는다. */
export async function GET() {
  try {
    const user = await currentUser();
    if (!isOperator(user?.id)) return fail(403, '권한이 없습니다.');
    return ok({ cases: await listOpenCases(prisma) });
  } catch (error) {
    return handleError(error);
  }
}
