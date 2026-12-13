import { prisma } from '@/lib/db';
import { rankTier } from '@/lib/scoring-service';
import {
  PROTECTION_RULES,
  mergeSignals,
  requiredProtection,
  type ProtectionLevel,
  type ProtectionReason,
  type ProtectionSignals,
} from '@/lib/protection';

const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

/** 보호 신호를 모아 단계를 계산한다. 계산 규칙은 protection.ts, 여기는 쿼리만. */
export async function loadProtection(
  item: { id: string; themeId: string; tier: 'BUDGET' | 'MID' | 'PREMIUM' },
  now: Date = new Date(),
): Promise<{ level: ProtectionLevel; reasons: ProtectionReason[]; signals: ProtectionSignals }> {
  const R = PROTECTION_RULES;
  const [recentReverts, top, reporters] = await Promise.all([
    prisma.editHistory.count({
      where: {
        itemId: item.id,
        revertOfRevision: { not: null },
        createdAt: { gte: new Date(now.getTime() - R.EDIT_WAR_WINDOW_HOURS * HOUR_MS) },
      },
    }),
    // 갤러리 화면이 1위를 정하는 함수와 같은 것을 쓴다.
    // ponytail: 가격대 전체의 표를 읽는다. 가격대당 문서가 수백 개가 되면 Item.score 근사로 바꾼다.
    rankTier({ themeId: item.themeId, tier: item.tier, asOf: now, limit: 1 }),
    // 자동 신고(reporterId null)와 신규 계정 신고는 세지 않는다.
    prisma.report.findMany({
      where: {
        targetType: 'ITEM',
        targetId: item.id,
        status: 'OPEN',
        reporterId: { not: null },
        reporter: { createdAt: { lte: new Date(now.getTime() - R.SEMI_MIN_ACCOUNT_DAYS * DAY_MS) } },
      },
      distinct: ['reporterId'],
      select: { reporterId: true },
    }),
  ]);
  const signals: ProtectionSignals = {
    recentReverts,
    isTopRank: top[0]?.item.id === item.id && !top[0].breakdown.isProvisional,
    openReporters: reporters.length,
  };
  return { ...requiredProtection(signals), signals };
}

export type ProtectedDoc = {
  name: string; href: string; gallery: string;
  level: ProtectionLevel; reasons: ProtectionReason[]; signals: ProtectionSignals;
};

/** /protected 목록. 문서마다 loadProtection 을 부르지 않고 신호별로 한 번씩 모은다(W52 설계서 2.6). 계산은 문서 화면과 같은 requiredProtection. */
export async function loadProtectedItems(now: Date = new Date()): Promise<ProtectedDoc[]> {
  const R = PROTECTION_RULES;
  const [revertRows, reportRows, pairs] = await Promise.all([
    prisma.editHistory.groupBy({
      by: ['itemId'],
      where: { revertOfRevision: { not: null }, createdAt: { gte: new Date(now.getTime() - R.EDIT_WAR_WINDOW_HOURS * HOUR_MS) } },
      _count: { _all: true },
    }),
    prisma.report.findMany({
      where: {
        targetType: 'ITEM',
        status: 'OPEN',
        reporterId: { not: null },
        reporter: { createdAt: { lte: new Date(now.getTime() - R.SEMI_MIN_ACCOUNT_DAYS * DAY_MS) } },
      },
      select: { targetId: true, reporterId: true },
    }),
    prisma.item.groupBy({ by: ['themeId', 'tier'], where: { isRemoved: false, theme: { status: 'ACTIVE' } } }),
  ]);

  const reverts = new Map(revertRows.map((r) => [r.itemId, r._count._all]));
  const reporterSets = new Map<string, Set<string>>();
  for (const r of reportRows) reporterSets.set(r.targetId, (reporterSets.get(r.targetId) ?? new Set()).add(r.reporterId!));
  const reporters = new Map([...reporterSets].map(([id, s]) => [id, s.size]));

  // ponytail: (갤러리, 가격대) 쌍 수만큼 rankTier. 소분류 169개×3이면 최대 500회. 느리면 Item.score 근사(tierTopsByLeaf)로
  const tops = new Set<string>();
  for (const p of pairs) {
    const top = await rankTier({ themeId: p.themeId, tier: p.tier, asOf: now, limit: 1 });
    if (top[0] && !top[0].breakdown.isProvisional) tops.add(top[0].item.id);
  }

  const levels = [...mergeSignals({ reverts, reporters, tops })]
    .map(([id, signals]) => ({ id, signals, ...requiredProtection(signals) }))
    .filter((x) => x.level !== 'NONE');
  if (levels.length === 0) return [];

  const docs = await prisma.item.findMany({
    where: { id: { in: levels.map((l) => l.id) }, isRemoved: false, theme: { status: 'ACTIVE' } },
    select: { id: true, name: true, slug: true, theme: { select: { slug: true, name: true } } },
  });
  const byId = new Map(docs.map((d) => [d.id, d]));
  return levels
    .filter((l) => byId.has(l.id))
    .map((l) => {
      const d = byId.get(l.id)!;
      return { name: d.name, href: `/theme/${d.theme.slug}/item/${d.slug}`, gallery: d.theme.name, level: l.level, reasons: l.reasons, signals: l.signals };
    })
    .sort((a, b) => (a.level === b.level ? a.name.localeCompare(b.name, 'ko') : a.level === 'EXTENDED' ? -1 : 1));
}
