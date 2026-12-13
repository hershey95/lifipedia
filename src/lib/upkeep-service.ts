import { prisma } from '@/lib/db';
import { countWanted, daysSince, hasOutgoingLink, isStale, stubReasons, type StubReason } from '@/lib/upkeep';

const BATCH = 300;
// ponytail: 전 문서 스캔(300개씩, 최대 3000개). 3천 개를 넘으면 링크 테이블(W50+).
export const MAX_SCAN = 3000;
const LIST = 20;

export type UpkeepDoc = { name: string; href: string; gallery: string };
export type Upkeep = {
  stubs: (UpkeepDoc & { reasons: StubReason[] })[];
  wanted: { title: string; count: number }[];
  singleRevision: UpkeepDoc[];
  stale: (UpkeepDoc & { days: number })[];
  noLinks: UpkeepDoc[];
  scanned: number;
};

/** `category` 는 분류 갤러리(Theme) slug. 만들어 주세요의 "이미 있는 제목"은 분류와 무관하게 전체 기준이다. */
export async function loadUpkeep(category: string | null): Promise<Upkeep> {
  const existing = new Set<string>();
  const texts: string[] = [];
  const docs: (UpkeepDoc & { id: string; createdAt: Date; reasons: StubReason[]; linked: boolean })[] = [];
  const singleRevision: UpkeepDoc[] = [];
  let scanned = 0;
  let cursor: string | undefined;

  while (scanned < MAX_SCAN) {
    const rows = await prisma.item.findMany({
      where: { isRemoved: false, theme: { status: 'ACTIVE' } },
      select: {
        id: true, name: true, slug: true, description: true, specSummary: true, recommendReason: true,
        priceKrw: true, imageUrl: true, revision: true, createdAt: true,
        theme: { select: { slug: true, name: true } },
      },
      orderBy: { id: 'asc' },
      take: BATCH,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    });
    if (rows.length === 0) break;
    for (const r of rows) {
      existing.add(r.name);
      if (category && r.theme.slug !== category) continue;
      const doc = { name: r.name, href: `/theme/${r.theme.slug}/item/${r.slug}`, gallery: r.theme.name };
      const text = [r.description, r.specSummary, r.recommendReason].filter(Boolean).join('\n');
      texts.push(text);
      docs.push({ ...doc, id: r.id, createdAt: r.createdAt, reasons: stubReasons(r), linked: hasOutgoingLink(text) });
      if (r.revision === 1 && singleRevision.length < LIST) singleRevision.push(doc);
    }
    scanned += rows.length;
    cursor = rows[rows.length - 1].id;
    if (rows.length < BATCH) break;
  }

  // 마지막 편집 시각. 투표가 Item.updatedAt 을 바꾸므로 EditHistory 로 잰다(W52 설계서 1절 #3).
  // ponytail: in 목록은 최대 MAX_SCAN 개. 넘으면 EditHistory (itemId, createdAt) 인덱스로 서브쿼리
  const last = docs.length
    ? await prisma.editHistory.groupBy({ by: ['itemId'], _max: { createdAt: true }, where: { itemId: { in: docs.map((d) => d.id) } } })
    : [];
  const lastAt = new Map(last.map((l) => [l.itemId, l._max.createdAt]));
  const now = new Date();
  const byOldest = docs
    .map((d) => ({ ...d, at: lastAt.get(d.id) ?? d.createdAt }))
    .sort((a, b) => a.at.getTime() - b.at.getTime());
  const pick = ({ name, href, gallery }: UpkeepDoc) => ({ name, href, gallery });

  // [[분류 이름]] 도 분류 페이지로 해석되므로(wikilinks.ts) 빨간 링크가 아니다
  for (const t of await prisma.theme.findMany({ where: { status: 'ACTIVE' }, select: { name: true } })) existing.add(t.name);
  return {
    stubs: byOldest.filter((d) => d.reasons.length).slice(0, LIST).map((d) => ({ ...pick(d), reasons: d.reasons })),
    wanted: countWanted(texts, existing, LIST),
    singleRevision,
    stale: byOldest.filter((d) => isStale(d.at, now)).slice(0, LIST).map((d) => ({ ...pick(d), days: daysSince(d.at, now) })),
    noLinks: byOldest.filter((d) => !d.linked).slice(0, LIST).map(pick),
    scanned,
  };
}

/**
 * 답변 없는 추천 요청: 삭제 안 된 최상위 댓글이 없는 글, 최신순. (ponytail: 작성자 본인 댓글도 답변으로 친다)
 * 블라인드된 제목이 남지 않도록 캐시 밖에서 부른다.
 */
export function findUnanswered({ themeIds, take }: { themeIds?: string[]; take: number }) {
  return prisma.post.findMany({
    where: {
      kind: 'QUESTION', isRemoved: false, blindedAt: null,
      comments: { none: { parentId: null, isRemoved: false } },
      ...(themeIds ? { themeId: { in: themeIds } } : {}),
    },
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take,
    select: { id: true, title: true, theme: { select: { slug: true, name: true } } },
  });
}
