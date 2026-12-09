import Link from 'next/link';
import { notFound } from 'next/navigation';
import { unstable_cache } from 'next/cache';
import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import { safeDecode } from '@/lib/api';
import { currentUser } from '@/lib/auth';
import { rankTier } from '@/lib/scoring-service';
import { TIERS, TIER_LABELS, TIER_SLUGS } from '@/lib/tier';
import { promotionProgress, promotionThreshold } from '@/lib/theme-lifecycle';
import { FollowButton } from '@/components/FollowButton';
import { AdSlot } from '@/components/AdSlot';
import { TierBadge } from '@/components/TierBadge';
import { RANKING_CONSTANTS } from '@/lib/ranking';
import { categoryPath, descendantIds, tierTopsByLeaf } from '@/lib/taxonomy';
import { POPULARITY_RULES } from '@/lib/popularity';
import { viewDay } from '@/lib/views';
import { ViewBeacon } from '@/components/ViewBeacon';
import {
  buildBestItems,
  buildSituationCards,
  MONTHLY_POPULAR_RULES,
  pickMonthlyPopular,
  type BestItem,
  type SituationCard,
} from '@/lib/situation';
import { FEED_ORDER_BY, feedHref, listSorts, parseFeedParams } from '@/lib/feed';
import { parseBoardParams } from '@/lib/board';
import { Board } from '@/components/Board';
import { BLINDED_PLACEHOLDER, visibleBody } from '@/lib/comments';
import { viewerOf } from '@/lib/operator';
import { personLabel } from '@/lib/people';

type Params = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const LIST_MAX = 100;
const fmt = (d: Date) => d.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'short', timeStyle: 'short' });

async function loadTheme(slug: string) {
  const decoded = safeDecode(slug);
  if (decoded === null) return null;
  return prisma.theme.findUnique({
    where: { slug: decoded },
    select: {
      id: true, slug: true, name: true, description: true, status: true, category: true, kind: true,
      followerCount: true, createdAt: true,
      proposer: { select: { id: true, name: true } },
      _count: { select: { items: true } },
      parent: { select: { slug: true, name: true, kind: true } },
      subThemes: { where: { kind: 'SITUATION' }, select: { slug: true, name: true, description: true }, orderBy: { name: 'asc' } },
    },
  });
}

/** 상황 갤러리의 인기 분류 카드. 60초 캐시(투표·편집 직후 최대 60초 지연, 인기는 30일 창 지표라 무방). asOf 는 안에서 만든다: 밖에서 넘기면 키가 매번 달라진다. */
const loadSituationCards = unstable_cache(
  async (situationId: string): Promise<{ cards: SituationCard[]; best: BestItem[] }> => {
    const links = await prisma.situationCategory.findMany({ where: { situationId }, select: { categoryId: true } });
    const asOf = new Date();
    const since = new Date(asOf.getTime() - POPULARITY_RULES.WINDOW_DAYS * 86_400_000);
    const cats = await prisma.theme.findMany({
      where: { kind: 'CATEGORY' },
      select: { id: true, slug: true, name: true, parentId: true, followerCount: true },
    });
    const catIds = cats.map((c) => c.id);
    const [items, votes, edits, comments, pageViews, firstView] = await Promise.all([
      prisma.item.findMany({
        where: { themeId: { in: catIds }, isRemoved: false },
        select: { id: true, themeId: true, name: true, slug: true, score: true },
      }),
      prisma.vote.findMany({
        where: { createdAt: { gte: since }, item: { themeId: { in: catIds } } },
        select: { weight: true, createdAt: true, item: { select: { id: true, themeId: true } } },
      }),
      prisma.editHistory.findMany({
        where: { createdAt: { gte: since }, item: { themeId: { in: catIds } } },
        select: { createdAt: true, item: { select: { id: true, themeId: true } } },
      }),
      prisma.talkComment.findMany({
        where: { isRemoved: false, createdAt: { gte: since }, item: { themeId: { in: catIds } } },
        select: { createdAt: true, item: { select: { id: true, themeId: true } } },
      }),
      prisma.pageView.findMany({ where: { day: { gte: viewDay(since) } }, select: { targetType: true, targetId: true, count: true } }),
      prisma.pageView.findFirst({ orderBy: { day: 'asc' }, select: { day: true } }),
    ]);
    const itemTheme = new Map(items.map((i) => [i.id, i.themeId]));
    const views = pageViews.flatMap((v) => {
      const themeId = v.targetType === 'THEME' ? v.targetId : itemTheme.get(v.targetId);
      return themeId ? [{ themeId, count: v.count }] : [];
    });
    const viewsTrackedDays = firstView ? Math.floor((Date.parse(viewDay(asOf)) - Date.parse(firstView.day)) / 86_400_000) : 0;
    const linkedIds = links.map((l) => l.categoryId);
    const cards = buildSituationCards({
      views,
      viewsTrackedDays,
      cats,
      linkedIds,
      items,
      votes: votes.map((v) => ({ weight: v.weight, createdAt: v.createdAt, themeId: v.item.themeId })),
      edits: edits.map((e) => ({ createdAt: e.createdAt, themeId: e.item.themeId })),
      comments: comments.map((c) => ({ createdAt: c.createdAt, themeId: c.item.themeId })),
      asOf,
    });
    const best = buildBestItems({
      cats,
      linkedIds,
      items,
      votes: votes.map((v) => ({ itemId: v.item.id, weight: v.weight, createdAt: v.createdAt })),
      edits: edits.map((e) => ({ itemId: e.item.id, createdAt: e.createdAt })),
      comments: comments.map((c) => ({ itemId: c.item.id, createdAt: c.createdAt })),
      views: pageViews.filter((v) => v.targetType === 'ITEM').map((v) => ({ itemId: v.targetId, count: v.count })),
      viewsTrackedDays,
      asOf,
    });
    return { cards, best };
  },
  ['situation-cards'],
  { revalidate: 60 },
);

type MonthlyCard = { tier: (typeof TIERS)[number]; name: string; href: string; rankLabel: string };

/** 중·대분류의 "이번 달 인기 문서". 60초 캐시, asOf 는 안에서 만든다(loadSituationCards 와 같은 이유). */
const loadMonthlyPopular = unstable_cache(
  async (parentId: string): Promise<MonthlyCard[]> => {
    const asOf = new Date();
    const since = new Date(asOf.getTime() - MONTHLY_POPULAR_RULES.WINDOW_DAYS * 86_400_000);
    const cats = await prisma.theme.findMany({
      where: { kind: 'CATEGORY' },
      select: { id: true, slug: true, name: true, parentId: true },
    });
    const themeId = { in: cats.map((c) => c.id) };
    const [items, votes] = await Promise.all([
      prisma.item.findMany({
        where: { themeId, isRemoved: false },
        select: { id: true, name: true, slug: true, themeId: true, tier: true, score: true, isRemoved: true },
      }),
      prisma.vote.findMany({
        where: { createdAt: { gte: since }, item: { themeId, isRemoved: false } },
        select: { itemId: true, type: true, weight: true, createdAt: true },
      }),
    ]);
    const byId = new Map(cats.map((c) => [c.id, c]));
    return Promise.all(
      pickMonthlyPopular({ parentId, cats, items, votes, asOf }).map(async ({ tier, item }) => {
        const cat = byId.get(item.themeId)!;
        const entry = (await rankTier({ themeId: item.themeId, tier })).find((e) => e.item.id === item.id);
        const rank = !entry ? '50위 밖' : entry.breakdown.isProvisional ? '순위 미정' : `${entry.rank}위`;
        return {
          tier,
          name: item.name,
          href: `/theme/${cat.slug}/item/${item.slug}`,
          rankLabel: `${cat.name} ${TIER_LABELS[tier]} ${rank}`,
        };
      }),
    );
  },
  ['monthly-popular'],
  { revalidate: 60 },
);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const theme = await loadTheme(slug);
  if (!theme) return { title: '분류·상황 갤러리를 찾을 수 없음' };

  return {
    title: theme.name,
    description: theme.description ?? `${theme.name} — 저가·중가·고가별 Top 1을 유저 추천으로 가립니다.`,
    alternates: { canonical: `/theme/${theme.slug}` },
  };
}

export default async function ThemePage({ params, searchParams }: Params) {
  const { slug } = await params;
  const theme = await loadTheme(slug);
  if (!theme) notFound();
  const sp = await searchParams;
  const { tab, sort, tier: tierFilter, best: bestOnly } = parseFeedParams(sp);
  const boardParams = parseBoardParams(sp);

  const me = await currentUser();
  const viewer = viewerOf(me);
  const [cats, links] = await Promise.all([
    prisma.theme.findMany({ where: { kind: 'CATEGORY' }, select: { id: true, slug: true, name: true, parentId: true } }),
    theme.kind === 'SITUATION'
      ? prisma.situationCategory.findMany({ where: { situationId: theme.id }, select: { categoryId: true } })
      : Promise.resolve([]),
  ]);
  // 목록·토론·최근 변경의 범위(H8): 자기 + 하위 분류, 상황 갤러리는 배치된 분류까지. 순위 탭은 자기 것만.
  // ponytail: in 목록. 분류가 수천 개가 되면 배치 조인 쿼리
  const scopeIds = [
    ...new Set([theme.id, ...[theme.id, ...links.map((l) => l.categoryId)].flatMap((id) => descendantIds(id, cats))]),
  ];
  const mixed = theme.kind === 'SITUATION' || scopeIds.length > 1;
  const sorts = listSorts(mixed);
  const listSort = sorts.includes(sort) ? sort : sorts[0];
  const itemWhere = { themeId: { in: scopeIds }, isRemoved: false };
  const [following, tierTops, listItems, talkRows, recent] = await Promise.all([
    me
      ? prisma.themeFollow.findUnique({
          where: { themeId_userId: { themeId: theme.id, userId: me.id } },
          select: { themeId: true },
        })
      : Promise.resolve(null),
    tab === 'rank'
      ? Promise.all(TIERS.map((tier) => rankTier({ themeId: theme.id, tier, limit: 1 })))
      : Promise.resolve([]),
    tab === 'list'
      ? prisma.item.findMany({
          where: { ...itemWhere, ...(tierFilter && { tier: tierFilter }) },
          orderBy: [...FEED_ORDER_BY[listSort]],
          take: LIST_MAX,
          select: {
            id: true, slug: true, name: true, tier: true, priceKrw: true, upCount: true, updatedAt: true,
            theme: { select: { slug: true, name: true } },
            _count: { select: { comments: { where: { isRemoved: false } } } },
          },
        })
      : Promise.resolve([]),
    tab === 'talk'
      ? prisma.talkComment.findMany({
          where: { isRemoved: false, item: itemWhere, ...(bestOnly && { conceptAt: { not: null } }) },
          orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
          take: 20,
          select: {
            id: true, body: true, createdAt: true, blindedAt: true, authorId: true,
            author: { select: { name: true } },
            item: { select: { name: true, slug: true, theme: { select: { slug: true } } } },
          },
        })
      : Promise.resolve([]),
    prisma.editHistory.findMany({
      where: { item: itemWhere },
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: 5,
      select: { id: true, revision: true, createdAt: true, item: { select: { name: true, slug: true, theme: { select: { slug: true } } } } },
    }),
  ]);

  // 분류 갤러리: 경로(루트→자기)와 하위 분류 칩. 상황 갤러리는 해당 없음.
  let crumbs: { slug: string; name: string }[] = [];
  let children: { slug: string; name: string }[] = [];
  type GroupItem = { id: string; themeId: string; name: string; slug: string; score: number; tier: (typeof TIERS)[number]; priceKrw: number | null };
  let childGroups: { child: { slug: string; name: string }; count: number; tops: Partial<Record<(typeof TIERS)[number], GroupItem>> }[] = [];
  const catSlug = new Map<string, string>();
  if (theme.kind === 'CATEGORY') {
    const byId = new Map(cats.map((c) => [c.id, c]));
    crumbs = (categoryPath(theme.id, cats) ?? [theme.id]).map((id) => byId.get(id)!).filter(Boolean);
    children = cats.filter((c) => c.parentId === theme.id).sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    if (children.length > 0) {
      const items = await prisma.item.findMany({
        where: { themeId: { in: cats.map((c) => c.id) }, isRemoved: false },
        select: { id: true, themeId: true, name: true, slug: true, score: true, tier: true, priceKrw: true },
      });
      for (const c of cats) catSlug.set(c.id, c.slug);
      childGroups = tierTopsByLeaf(theme.id, cats, items).map((g) => {
        const path = (categoryPath(g.leafId, cats) ?? [g.leafId]).map((id) => byId.get(id)!.name);
        const leaf = byId.get(g.leafId)!;
        return { ...g, child: { slug: leaf.slug, name: path.slice(path.indexOf(theme.name) + 1).join(' > ') } };
      });
    }
  }
  const monthly = children.length > 0 ? await loadMonthlyPopular(theme.id) : null;

  // 상황 갤러리: 연결된 분류를 인기순 카드로 (설계 W47-taxonomy 3절)
  let cards: SituationCard[] | null = null;
  let best: BestItem[] = [];
  let unanswered: { id: string; title: string }[] = [];
  if (theme.kind === 'SITUATION') {
    crumbs = [...(theme.parent?.kind === 'SITUATION' ? [theme.parent] : []), { slug: theme.slug, name: theme.name }];
    if (links.length > 0) {
      ({ cards, best } = await loadSituationCards(theme.id));
      // 답변 없는 질문: 삭제 안 된 최상위 댓글이 없는 추천 요청 최신 5개 (ponytail: 작성자 본인 댓글도 답변으로 친다)
      // 캐시 밖에서 읽는다: 블라인드된 제목이 60초 캐시에 남으면 안 된다
      unanswered = await prisma.post.findMany({
        where: {
          themeId: theme.id, kind: 'QUESTION', isRemoved: false, blindedAt: null,
          comments: { none: { parentId: null, isRemoved: false } },
        },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 5,
        select: { id: true, title: true },
      });
    } else cards = [];
  }

  const progress = promotionProgress(theme.followerCount, promotionThreshold());
  const isActive = theme.status === 'ACTIVE';
  const galleryName = theme.kind === 'CATEGORY' ? '분류 갤러리' : '상황 갤러리';
  // 상황 갤러리는 목록·토론 탭에서 카드·게시판을 접어 목록이 바로 보이게 한다.
  const overview = theme.kind !== 'SITUATION' || !isActive || tab === 'rank' || tab === 'board';
  const tabs =
    theme.kind === 'CATEGORY'
      ? ([['rank', '순위'], ['list', '목록'], ['talk', '토론'], ['board', '게시판']] as const)
      : ([['rank', '둘러보기'], ['list', '문서 전체'], ['talk', '토론']] as const);
  const tabNav = isActive ? (
    <nav aria-label="갤러리 보기" className="flex gap-4 border-b border-border pb-2 text-sm">
      {tabs.map(([t, label]) => {
        const current = tab === t || (theme.kind === 'SITUATION' && t === 'rank' && overview);
        return (
          <Link
            key={t}
            href={feedHref(theme.slug, { tab: t })}
            aria-current={current ? 'page' : undefined}
            className={current ? 'font-bold' : ''}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  ) : null;

  const tierSection = isActive && tab === 'rank' ? (
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">가격대별 1위</h2>
            <Link href="/how-ranking-works" className="text-sm">순위는 어떻게 정해지나요?</Link>
          </div>

          {TIERS.map((tier, index) => {
            const ranked = tierTops[index];
            return (
              <div key={tier}>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-bold">
                    <TierBadge tier={tier} /> {TIER_LABELS[tier]} 1위
                  </h3>
                  <Link href={`/theme/${theme.slug}/${TIER_SLUGS[tier]}`} className="text-sm">전체 보기</Link>
                </div>

                {ranked.length === 0 ? (
                  <p className="card text-sm text-fg-muted">
                    아직 등록된 문서가 없습니다.{' '}
                    <Link href={`/theme/${theme.slug}/item/new`}>첫 문서를 작성해 보세요.</Link>
                  </p>
                ) : (
                  <ol className="flex flex-col gap-2">
                    {ranked.map((entry) => (
                      <li key={entry.item.id} className="card flex items-center gap-3">
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/theme/${theme.slug}/item/${entry.item.slug}`}
                            className="block truncate font-semibold no-underline"
                          >
                            {entry.item.name}
                          </Link>
                          <p className="text-xs text-fg-subtle">
                            {entry.item.priceKrw ? `${entry.item.priceKrw.toLocaleString('ko-KR')}원 · ` : ''}
                            참여 {entry.breakdown.distinctVoters}명 · 점수 {entry.breakdown.score.toFixed(1)}
                          </p>
                        </div>
                        {entry.rank === 1 && entry.breakdown.isProvisional ? (
                          <span className="chip bg-bg-subtle text-fg-subtle">미정</span>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                )}

                {ranked[0]?.breakdown.isProvisional ? (
                  <p className="mt-1 text-xs text-fg-subtle">
                    참여자가 {RANKING_CONSTANTS.MIN_DISTINCT_VOTERS}명 미만이라 1위는 아직 &lsquo;미정&rsquo;입니다.
                  </p>
                ) : null}
              </div>
            );
          })}
        </section>
      ) : null;

  return (
    <div className="flex flex-col gap-8">
      <ViewBeacon targetType="THEME" targetId={theme.id} />
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          {crumbs.length > 0 ? (
            <nav aria-label="갤러리 경로" className="mb-1 text-xs text-fg-muted">
              <Link href="/">홈</Link>
              {crumbs.map((c, i) => (
                <span key={c.slug}>
                  {' > '}
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page">{c.name}</span>
                  ) : (
                    <Link href={`/theme/${c.slug}`}>{c.name}</Link>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{theme.name}</h1>
            <StatusChip status={theme.status} />
          </div>
          {theme.description ? <p className="mt-2 max-w-2xl text-fg">{theme.description}</p> : null}
          <p className="mt-2 text-xs text-fg-subtle">
            {theme.category ? (
              <>
                <Link href={`/themes?category=${encodeURIComponent(theme.category)}`}>#{theme.category}</Link> ·{' '}
              </>
            ) : null}
            {/* 제안자가 없는 공식 분류에 "제안: 기록 없음"을 띄우지 않는다(2026-12-10) */}
            {[
              theme.proposer ? `제안: ${personLabel(theme.proposer).text}` : null,
              theme.kind === 'CATEGORY' && children.length === 0 ? `문서 ${theme._count.items.toLocaleString('ko-KR')}개` : null,
            ]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <FollowButton
            themeSlug={theme.slug}
            initialFollowing={Boolean(following)}
            initialCount={theme.followerCount}
            threshold={progress.threshold}
            status={theme.status}
          />
          {isActive && theme.kind === 'CATEGORY' && children.length === 0 ? (
            <Link href={`/theme/${theme.slug}/item/new`} className="btn-ghost no-underline">
              제품 위키 작성
            </Link>
          ) : null}
        </div>
      </header>

      {theme.status === 'PROPOSED' ? (
        <div className="card bg-accent/5">
          <p className="text-sm">
            이 {galleryName}는 아직 <strong>제안 단계</strong>입니다. 팔로워 {progress.threshold}명을 모으면 자동으로
            정식 승격되어 위키 작성과 순위 산정{theme.kind === 'CATEGORY' ? '이' : ', 게시판 글쓰기가'} 열립니다. 현재 {progress.followerCount}명 —{' '}
            <strong>{progress.remaining}명</strong> 남았습니다.
          </p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-raised">
            <div className="h-full bg-accent" style={{ width: `${progress.ratio * 100}%` }} />
          </div>
        </div>
      ) : null}

      {theme.status === 'DORMANT' ? (
        <p className="card bg-bg-subtle text-sm text-fg">
          활동이 없어 휴면 처리된 {galleryName}입니다. 다시 팔로우가 모이면 활성화됩니다.
        </p>
      ) : null}

      {theme.subThemes.length > 0 ? (
        <section aria-labelledby="sub-h" className="flex flex-col gap-3">
          <h2 id="sub-h" className="text-xl font-bold">하위 갤러리</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {theme.subThemes.map((sub) => (
              <Link key={sub.slug} href={`/theme/${sub.slug}`} className="card no-underline hover:border-accent">
                <span className="font-bold">{sub.name}</span>
                {sub.description ? <span className="mt-1 block text-sm text-fg-muted line-clamp-2">{sub.description}</span> : null}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {children.length > 0 ? (
        <nav aria-label="하위 분류" className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-fg-muted">하위 분류</span>
          {children.map((c) => (
            <Link key={c.slug} href={`/theme/${c.slug}`} className="chip no-underline">
              {c.name}
            </Link>
          ))}
        </nav>
      ) : null}

      {/* ADR 0006: 상황 갤러리는 섞인 티어 순위를 보이지 않는다. 순위는 배치된 분류 카드(아래)와 소분류에서 */}

      {monthly ? (
        <section aria-labelledby="monthly-h" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="monthly-h" className="text-xl font-bold">이번 달 인기 문서</h2>
            <span className="text-xs text-fg-subtle">
              최근 {MONTHLY_POPULAR_RULES.WINDOW_DAYS}일 추천 − 비추천 가중 합 기준, 조회수 미포함 ·{' '}
              <Link href="/how-ranking-works#monthly-popular">산정 방식</Link>
            </span>
          </div>
          {monthly.length === 0 ? (
            <p className="card text-sm text-fg-muted">
              최근 {MONTHLY_POPULAR_RULES.WINDOW_DAYS}일 동안 추천이 더 많은 문서가 아직 없습니다.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-3">
              {monthly.map((m) => (
                <li key={m.tier} className="card flex min-w-0 flex-col gap-1">
                  <p><TierBadge tier={m.tier} /></p>
                  <Link href={m.href} className="font-semibold no-underline [overflow-wrap:anywhere]">{m.name}</Link>
                  <p className="text-xs text-fg-muted">{m.rankLabel}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {children.length > 0 && tab === 'rank' ? (
        <section aria-labelledby="child-top-h" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="child-top-h" className="text-xl font-bold">소분류별 저·중·고가</h2>
            <span className="text-xs text-fg-subtle">순위는 같은 종류끼리, 가장 아래 분류에서 매깁니다</span>
          </div>
          {childGroups.length === 0 ? (
            <p className="card text-sm text-fg-muted">아직 문서가 없습니다. 위 하위 분류로 들어가 첫 문서를 작성해 보세요.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {childGroups.map((g) => (
                <li key={g.child.slug} className="card flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <Link href={`/theme/${g.child.slug}`} className="font-semibold no-underline">{g.child.name}</Link>
                    <span className="shrink-0 whitespace-nowrap text-xs text-fg-muted">문서 {g.count.toLocaleString('ko-KR')}개</span>
                  </div>
                  <ul className="flex flex-col gap-1 text-sm">
                    {TIERS.map((t) => {
                      const it = g.tops[t];
                      return (
                        <li key={t} className="flex items-baseline gap-2">
                          <TierBadge tier={t} />
                          {it ? (
                            <Link href={`/theme/${catSlug.get(it.themeId)}/item/${it.slug}`} className="min-w-0 [overflow-wrap:anywhere]">
                              {it.name}
                            </Link>
                          ) : (
                            <span className="text-fg-subtle">아직 없음</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {theme.kind === 'SITUATION' ? tabNav : null}

      {overview && cards ? (
        <section aria-labelledby="cards-h" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="cards-h" className="text-xl font-bold">지금 인기 분류</h2>
            <span className="text-xs text-fg-subtle">
              최근 {POPULARITY_RULES.WINDOW_DAYS}일 투표·편집·댓글 기준 ·{' '}
              <Link href="/how-ranking-works#popularity">산정 방식</Link>
            </span>
          </div>
          {cards.length === 0 ? (
            <p className="card text-sm text-fg-muted">
              아직 배치된 분류 갤러리가 없습니다. <Link href="/#categories">분류 둘러보기</Link>
            </p>
          ) : (
            <ol className="grid gap-3 sm:grid-cols-2">
              {cards.map((c) => (
                <li key={c.id} className="card flex flex-col gap-1">
                  <p className="text-xs text-fg-subtle">{c.pathNames.join(' > ')}</p>
                  <Link href={`/theme/${c.slug}`} className="font-semibold no-underline">{c.name}</Link>
                  <p className="text-xs text-fg-muted">
                    문서 {c.itemCount.toLocaleString('ko-KR')}개 · 인기 {c.score.toFixed(1)}
                  </p>
                  {c.topItem ? (
                    <p className="text-xs text-fg-muted">
                      1위 후보{' '}
                      <Link href={`/theme/${c.topItem.themeSlug}/item/${c.topItem.slug}`}>{c.topItem.name}</Link>
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          )}
        </section>
      ) : null}

      {overview && best.length > 0 ? (
        <section aria-labelledby="best-h" className="flex flex-col gap-2">
          <h2 id="best-h" className="text-xl font-bold">베스트 문서</h2>
          <ol className="flex flex-col gap-1 text-sm">
            {best.map((b) => (
              <li key={b.id}>
                <Link href={`/theme/${b.themeSlug}/item/${b.slug}`}>{b.name}</Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {overview && unanswered.length > 0 ? (
        <section aria-labelledby="unanswered-h" className="flex flex-col gap-2">
          <h2 id="unanswered-h" className="text-xl font-bold">답변 없는 질문</h2>
          <ul className="flex flex-col gap-1 text-sm">
            {unanswered.map((q) => (
              <li key={q.id}>
                <Link href={`/theme/${theme.slug}/post/${q.id}`}>{q.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {theme.kind === 'SITUATION' && overview ? (
        <Board
          themeId={theme.id}
          themeSlug={theme.slug}
          base={`/theme/${encodeURIComponent(theme.slug)}`}
          params={boardParams}
          canWrite={isActive}
          viewer={viewer}
        />
      ) : null}

      <AdSlot slot="theme-top" />

      {theme.kind === 'CATEGORY' ? tabNav : null}

      {isActive && tab === 'list' ? (
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <p className="flex flex-wrap items-center gap-2">
              <span className="text-fg-muted">정렬</span>
              {sorts.map((s) => (
                <Link
                  key={s}
                  href={feedHref(theme.slug, { tab: 'list', sort: s, tier: tierFilter })}
                  aria-current={listSort === s ? 'page' : undefined}
                  className={listSort === s ? 'font-bold' : ''}
                >
                  {{ hot: '인기', new: '최신', top: '추천순' }[s]}
                </Link>
              ))}
            </p>
            <p className="flex flex-wrap items-center gap-2">
              <span className="text-fg-muted">가격대</span>
              {[null, ...TIERS].map((t) => (
                <Link
                  key={t ?? 'all'}
                  href={feedHref(theme.slug, { tab: 'list', sort, tier: t })}
                  aria-current={tierFilter === t ? 'page' : undefined}
                  className={tierFilter === t ? 'font-bold' : ''}
                >
                  {t ? TIER_LABELS[t] : '전체'}
                </Link>
              ))}
            </p>
          </div>
          <p className="text-xs text-fg-subtle">
            {mixed
              ? '여러 종류의 문서가 섞여 있어 최신순으로만 보여 줍니다. 순위는 소분류에서 매깁니다.'
              : '인기 = 마지막 투표 시점의 점수입니다. 순위 탭과 순서가 다를 수 있습니다.'}
          </p>
          {listItems.length === 0 ? (
            <p className="card text-sm text-fg-muted">
              {tierFilter ? '이 가격대의 문서가 없습니다.' : '아직 문서가 없습니다.'}
              {mixed ? (
                ' 문서는 소분류에서 만듭니다.'
              ) : (
                <>
                  {' '}<Link href={`/theme/${theme.slug}/item/new`}>첫 문서를 작성해 보세요.</Link>
                </>
              )}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="sr-only">{theme.name} 문서 목록</caption>
                <thead className="text-left text-xs text-fg-muted">
                  <tr>
                    <th scope="col" className="py-1 pr-2">{mixed ? '분류' : '번호'}</th>
                    <th scope="col" className="py-1 pr-2">가격대</th>
                    <th scope="col" className="py-1 pr-2">제품</th>
                    <th scope="col" className="py-1 pr-2 text-right">가격</th>
                    <th scope="col" className="py-1 pr-2 text-right">추천</th>
                    <th scope="col" className="py-1">수정일</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {listItems.map((it, i) => (
                    <tr key={it.id}>
                      <td className="py-2 pr-2 tabular-nums text-fg-subtle">
                        {mixed ? <Link href={`/theme/${it.theme.slug}`}>{it.theme.name}</Link> : i + 1}
                      </td>
                      <td className="py-2 pr-2"><TierBadge tier={it.tier} /></td>
                      <td className="py-2 pr-2">
                        <Link href={`/theme/${it.theme.slug}/item/${it.slug}`} className="font-semibold">{it.name}</Link>{' '}
                        <Link href={`/theme/${it.theme.slug}/item/${it.slug}/talk`} className="text-xs text-fg-subtle">
                          [{it._count.comments}]
                        </Link>
                      </td>
                      <td className="py-2 pr-2 text-right tabular-nums">
                        {it.priceKrw ? `${it.priceKrw.toLocaleString('ko-KR')}원` : '-'}
                      </td>
                      <td className="py-2 pr-2 text-right tabular-nums">{it.upCount.toLocaleString('ko-KR')}</td>
                      <td className="py-2 text-xs text-fg-muted">{fmt(it.updatedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {listItems.length >= LIST_MAX ? (
            <p className="text-xs text-fg-subtle">{mixed ? '최신' : '상위'} {LIST_MAX}개만 표시합니다.</p>
          ) : null}
        </section>
      ) : null}

      {isActive && tab === 'talk' ? (
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">{bestOnly ? '개념글 토론' : '최근 토론'}</h2>
            <Link href={feedHref(theme.slug, { tab: 'talk', best: !bestOnly })} className="text-sm">
              {bestOnly ? '현재: 개념글만 보는 중 · 전체 보기' : '현재: 전체 보는 중 · 개념글만 보기'}
            </Link>
          </div>
          {talkRows.length === 0 ? (
            <p className="card text-sm text-fg-muted">{bestOnly ?'아직 개념글이 없습니다.' : '아직 토론이 없습니다.'}</p>
          ) : (
            <ul className="flex flex-col divide-y divide-border rounded-xl border border-border">
              {talkRows.map((row) => ({ ...row, body: visibleBody(row, viewer) ?? BLINDED_PLACEHOLDER })).map((c) => (
                <li key={c.id} className="px-4 py-3 text-sm">
                  <Link href={`/theme/${c.item.theme.slug}/item/${c.item.slug}/talk`} className="font-semibold">{c.item.name}</Link>
                  <span className="text-xs text-fg-subtle">
                    {' '}· {personLabel(c.author).text} ·{fmt(c.createdAt)}
                  </span>
                  <p className="mt-1 text-fg [overflow-wrap:anywhere]">
                    {c.body.length > 120 ? `${c.body.slice(0, 120)}…` : c.body}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {theme.kind === 'CATEGORY' && tab === 'board' ? (
        <Board
          themeId={theme.id}
          themeSlug={theme.slug}
          base={feedHref(theme.slug, { tab: 'board' })}
          params={boardParams}
          canWrite={isActive}
          viewer={viewer}
        />
      ) : null}

      {theme.kind === 'CATEGORY' && children.length === 0 ? tierSection : null}

      <section aria-labelledby="recent-h">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 id="recent-h" className="text-sm font-bold">최근 변경</h2>
          <Link href="/recent" className="text-xs">전체 보기</Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-xs text-fg-subtle">아직 변경이 없습니다.</p>
        ) : (
          <ul className="flex flex-col gap-1 text-xs text-fg">
            {recent.map((r) => (
              <li key={r.id}>
                <time dateTime={r.createdAt.toISOString()}>{fmt(r.createdAt)}</time> ·{' '}
                <Link href={`/theme/${r.item.theme.slug}/item/${r.item.slug}`}>{r.item.name}</Link> r{r.revision}
              </li>
            ))}
          </ul>
        )}
      </section>

      <AdSlot slot="theme-inline" />
    </div>
  );
}

function StatusChip({ status }: { status: 'PROPOSED' | 'ACTIVE' | 'DORMANT' }) {
  const map = {
    PROPOSED: ['제안됨', 'bg-mid/10 text-mid'],
    ACTIVE: ['정식', 'bg-budget/10 text-budget'],
    DORMANT: ['휴면', 'bg-surface-raised text-fg-subtle'],
  } as const;
  const [label, className] = map[status];
  return <span className={`chip ${className}`}>{label}</span>;
}
