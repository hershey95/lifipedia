import { z } from 'zod';
import { prisma } from '@/lib/db';
import { currentUser, isSuspended } from '@/lib/auth';
import { ok, fail, handleError, countSince, httpUrl } from '@/lib/api';
import { ABUSE_LIMITS, checkRate } from '@/lib/abuse';
import { canContribute } from '@/lib/theme-lifecycle';
import { recordEdit } from '@/lib/contribution';
import { buildDiff, changedFields, diffDelta, resolveEdit, snapshotHash, toSnapshot, type ItemSnapshot } from '@/lib/wiki';
import { REVERT_LOOKBACK_REVISIONS } from '@/lib/contribution-rules';
import { canEditAt, protectionMessage, userLevel } from '@/lib/protection';
import { loadProtection } from '@/lib/protection-service';
import { checkEdit } from '@/lib/edit-filter';
import { sourcesSchema } from '@/lib/sources';
import { validateTierAgainstPeers, type Tier } from '@/lib/tier';
import { noHiddenChars, HIDDEN_CHARS_MESSAGE } from '@/lib/me';

export const dynamic = 'force-dynamic';

const body = z.object({
  /** 편집자가 폼을 열 때 본 리비전. 동시 편집 감지의 기준. */
  baseRevision: z.number().int().min(1),
  summary: z.string().trim().max(200).refine(noHiddenChars, HIDDEN_CHARS_MESSAGE).optional(),
  /** 편집 필터의 confirm 사유를 확인하고 그대로 저장할 때 true */
  confirmed: z.boolean().default(false),
  /** 가격대 검증 경고를 확인하고 그대로 저장할 때 true (생성의 confirmTier 와 같다) */
  confirmTier: z.boolean().default(false),
  name: z.string().trim().min(1).max(80).refine(noHiddenChars, HIDDEN_CHARS_MESSAGE),
  tier: z.enum(['BUDGET', 'MID', 'PREMIUM']),
  priceKrw: z.number().int().min(0).max(1_000_000_000).nullable().optional(),
  description: z.string().trim().min(10).max(20_000),
  specSummary: z.string().trim().max(5_000).nullable().optional(),
  recommendReason: z.string().trim().max(5_000).nullable().optional(),
  imageUrl: httpUrl.nullable().optional(),
  purchaseLinks: z.array(z.object({ label: z.string().trim().min(1).max(40), url: httpUrl })).max(8),
  /** 필수(W52 S-2b): 빠지면 출처가 지워진 채 저장되므로 받지 않는다. */
  sources: sourcesSchema,
});

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id: itemId } = await ctx.params;
    const user = await currentUser();
    if (!user) return fail(401, '로그인이 필요합니다.');
    if (isSuspended(user)) return fail(403, '제재 중인 계정입니다.');

    const recentEdits = await countSince(prisma.editHistory, { editorId: user.id }, 3_600);
    const rate = checkRate(recentEdits, ABUSE_LIMITS.EDITS_PER_HOUR, 3_600);
    if (!rate.allowed) return fail(429, rate.reason!);

    const raw: unknown = await request.json().catch(() => null);
    // 출처 칸이 생기기 전에 열린 편집 창은 sources 를 보내지 않는다.
    if (raw && typeof raw === 'object' && !('sources' in raw)) {
      return fail(400, '편집 화면이 바뀌었습니다. 새로고침 후 다시 편집해 주세요.');
    }
    const payload = body.parse(raw);

    const item = await prisma.item.findUnique({
      where: { id: itemId },
      include: { theme: { select: { id: true, status: true } } },
    });
    if (!item || item.isRemoved) return fail(404, '문서를 찾을 수 없습니다.');
    if (!canContribute(item.theme.status)) return fail(403, '정식 상황 갤러리에서만 편집할 수 있습니다.');

    const p = await loadProtection(item);
    const mine = userLevel(user);
    if (!canEditAt(p.level, mine)) {
      return fail(403, protectionMessage(p.level), { protection: { required: p.level, reasons: p.reasons, userLevel: mine } });
    }

    const current = toSnapshot(item as unknown as Record<string, unknown>);

    // 편집자가 기준으로 삼은 리비전의 스냅샷을 이력에서 꺼내온다.
    const baseHistory = await prisma.editHistory.findUnique({
      where: { itemId_revision: { itemId, revision: payload.baseRevision } },
      select: { snapshot: true },
    });
    if (!baseHistory) return fail(400, '기준 리비전을 찾을 수 없습니다. 최신 문서를 다시 불러와 주세요.');

    const base = baseHistory.snapshot as unknown as ItemSnapshot;
    const incoming = toSnapshot(payload as unknown as Record<string, unknown>);

    const resolution = resolveEdit({ base, incoming, current });

    if (resolution.status === 'conflict') {
      return fail(409, '다른 사용자가 같은 항목을 먼저 수정했습니다. 변경 내용을 확인하고 다시 저장해 주세요.', {
        conflict: true,
        conflictingFields: resolution.conflictingFields,
        currentRevision: item.revision,
        currentSnapshot: current,
      });
    }

    if (changedFields(current, resolution.merged).length === 0) {
      return fail(400, '변경된 내용이 없습니다.');
    }

    // 편집 필터(W49 W4). block 만 서버 방어이고 confirm 은 마찰이다. 되돌리기 라우트에는 적용하지 않는다.
    const filter = checkEdit(current, resolution.merged);
    if (filter.block.length) return fail(422, 'blocked', { block: filter.block });
    if (filter.confirm.length && !payload.confirmed) {
      return fail(422, 'confirm', { confirm: filter.confirm, hint: filter.hint });
    }

    // 가격대 검증(ref-security 2.2): 생성과 같은 규칙. tier 를 바꿀 때만 한다(경쟁 제품을 다른 가격대로 빼돌리는 우회).
    // priceKrw 를 안 보내거나 null 로 지우면 기존 가격으로 검사한다(가격을 비워 검증을 건너뛰는 우회 방지, 안티 12-30 3번).
    const merged = resolution.merged as { tier: Tier; priceKrw?: number | null };
    const checkedPrice = merged.priceKrw ?? item.priceKrw;
    if (merged.tier !== item.tier && checkedPrice != null && !payload.confirmTier) {
      const peers = await prisma.item.findMany({
        where: { themeId: item.themeId, id: { not: itemId }, isRemoved: false },
        select: { priceKrw: true },
      });
      const check = validateTierAgainstPeers(
        checkedPrice,
        merged.tier,
        peers.map((s) => s.priceKrw).filter((p): p is number => p !== null),
      );
      if (!check.ok) return fail(409, check.message, { needsTierConfirmation: true, suggestion: check.suggestion });
    }

    const nextRevision = item.revision + 1;
    const diff = buildDiff(current, resolution.merged, item.revision, nextRevision);
    const contentHash = snapshotHash(resolution.merged);

    // 최근 리비전 중 같은 내용이 있으면 '수동 되돌리기'로 보고 미적립 처리한다.
    // 타인 기여의 무효화는 되돌리기 API 에서만 일어난다 (오탐으로 남의 기여를 깎지 않도록).
    const lookback = await prisma.editHistory.findFirst({
      where: { itemId, contentHash, revision: { gte: item.revision - REVERT_LOOKBACK_REVISIONS, lt: item.revision } },
      orderBy: { revision: 'desc' },
      select: { revision: true },
    });
    const revertOfRevision = lookback?.revision ?? null;

    const saved = await prisma.$transaction(async (tx) => {
      const { count } = await tx.item.updateMany({
        where: { id: itemId, revision: item.revision },
        data: {
          ...(resolution.merged as unknown as Record<string, never>),
          revision: nextRevision,
        },
      });
      if (count === 0) throw Object.assign(new Error('revision race'), { code: 'P2002' });
      const updated = { revision: nextRevision };

      const history = await tx.editHistory.create({
        data: {
          itemId,
          editorId: user.id,
          revision: nextRevision,
          summary: payload.summary,
          diff,
          snapshot: resolution.merged as unknown as object,
          contentHash,
          revertOfRevision,
        },
      });

      await tx.theme.update({ where: { id: item.theme.id }, data: { lastActivityAt: new Date() } });
      await recordEdit(tx, {
        userId: user.id,
        itemId,
        editId: history.id,
        revertOfRevision,
        changedFields: changedFields(current, resolution.merged),
        deltaChars: diffDelta(diff),
      });

      return updated;
    });

    return ok({
      revision: saved.revision,
      hint: filter.hint,
      autoMerged: resolution.status === 'stale-but-mergeable',
      alsoChangedByOthers: resolution.status === 'stale-but-mergeable' ? resolution.alsoChangedByOthers : [],
    });
  } catch (error) {
    return handleError(error);
  }
}
