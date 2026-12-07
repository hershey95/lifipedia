import { z } from 'zod';
import { prisma } from '@/lib/db';
import { currentUser, isSuspended } from '@/lib/auth';
import { ok, fail, handleError, countSince } from '@/lib/api';
import { ABUSE_LIMITS, checkRate } from '@/lib/abuse';
import { canContribute } from '@/lib/theme-lifecycle';
import { CONTRIBUTION_RULES, REVERT_LOOKBACK_REVISIONS } from '@/lib/contribution-rules';
import { canEditAt, protectionMessage, userLevel } from '@/lib/protection';
import { loadProtection } from '@/lib/protection-service';
import { applyRevert, checkRestore } from '@/lib/revert-service';

export const dynamic = 'force-dynamic';

const body = z.strictObject({
  toRevision: z.number().int().min(1),
  /** 되돌리기는 자동 병합하지 않는다 — 사용자가 본 최신 리비전이 어긋나면 거절. */
  baseRevision: z.number().int().min(1),
  summary: z.string().trim().max(200).optional(),
});

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id: itemId } = await ctx.params;
    const user = await currentUser();
    if (!user) return fail(401, '로그인이 필요합니다.');
    if (isSuspended(user)) return fail(403, '제재 중인 계정입니다.');

    if (user.contributionCount < CONTRIBUTION_RULES.MIN_CONTRIBUTIONS_TO_REVERT) {
      return fail(403, `되돌리기는 기여 ${CONTRIBUTION_RULES.MIN_CONTRIBUTIONS_TO_REVERT}건 이상부터 할 수 있습니다.`);
    }

    const recentEdits = await countSince(prisma.editHistory, { editorId: user.id }, 3_600);
    const rate = checkRate(recentEdits, ABUSE_LIMITS.EDITS_PER_HOUR, 3_600);
    if (!rate.allowed) return fail(429, rate.reason!);

    const payload = body.parse(await request.json().catch(() => null));

    const item = await prisma.item.findUnique({
      where: { id: itemId },
      include: { theme: { select: { id: true, status: true } } },
    });
    if (!item || item.isRemoved) return fail(404, '항목을 찾을 수 없습니다.');
    if (!canContribute(item.theme.status)) return fail(403, '정식 분류 갤러리에서만 편집할 수 있습니다.');

    const p = await loadProtection(item);
    const mine = userLevel(user);
    if (!canEditAt(p.level, mine)) {
      return fail(403, protectionMessage(p.level), { protection: { required: p.level, reasons: p.reasons, userLevel: mine } });
    }
    if (payload.baseRevision !== item.revision) {
      return fail(409, '그 사이 문서가 바뀌었습니다. 최신 문서를 확인하고 다시 시도해 주세요.', { currentRevision: item.revision });
    }
    if (payload.toRevision >= item.revision) return fail(400, '현재보다 이전 리비전으로만 되돌릴 수 있습니다.');
    if (item.revision - payload.toRevision > REVERT_LOOKBACK_REVISIONS) {
      return fail(400, `최근 ${REVERT_LOOKBACK_REVISIONS}개 리비전 안으로만 되돌릴 수 있습니다.`);
    }

    const target = await prisma.editHistory.findUnique({
      where: { itemId_revision: { itemId, revision: payload.toRevision } },
      select: { snapshot: true },
    });
    if (!target) return fail(404, '되돌릴 리비전을 찾을 수 없습니다.');

    const reject = (r: { status: number; error: string; block?: string[] }) =>
      fail(r.status, r.error, r.block ? { block: r.block } : undefined);
    const checked = checkRestore(item, target.snapshot);
    if (!checked.ok) return reject(checked);

    const result = await prisma.$transaction((tx) =>
      applyRevert(tx, {
        item,
        toRevision: payload.toRevision,
        targetSnapshot: target.snapshot,
        editorId: user.id,
        summary: payload.summary ?? `r${payload.toRevision}로 되돌림`,
      }),
    );
    if (!result.ok) return reject(result);

    return ok({ revision: result.revision, revertOfRevision: payload.toRevision });
  } catch (error) {
    return handleError(error);
  }
}
