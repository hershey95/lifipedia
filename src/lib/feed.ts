/** 갤러리(/theme/[slug]) 탭·정렬·티어 파라미터 — 순수 함수. 잘못된 값은 기본값으로 돌아간다. */
import { tierFromSlug, TIER_SLUGS, type Tier } from '@/lib/tier';

export type FeedParams = {
  tab: 'rank' | 'list' | 'talk' | 'board';
  sort: 'hot' | 'new' | 'top';
  tier: Tier | null;
  /** 토론 탭에서 개념글만 보기 (`best=1`) */
  best: boolean;
};
export const FEED_DEFAULTS: FeedParams = { tab: 'rank', sort: 'hot', tier: null, best: false };

const TABS = ['rank', 'list', 'talk', 'board'] as const;
const SORTS = ['hot', 'new', 'top'] as const;
type Sp = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined) => (typeof v === 'string' ? v : undefined);

export function parseFeedParams(sp: Sp): FeedParams {
  const tab = TABS.find((t) => t === one(sp.tab)) ?? FEED_DEFAULTS.tab;
  const sort = SORTS.find((s) => s === one(sp.sort)) ?? FEED_DEFAULTS.sort;
  const t = one(sp.tier);
  return { tab, sort, tier: t ? tierFromSlug(t) : null, best: one(sp.best) === '1' };
}

/** 기본값인 키는 URL 에서 뺀다. */
export function feedHref(slug: string, p: Partial<FeedParams>): string {
  const q = new URLSearchParams();
  if (p.tab && p.tab !== FEED_DEFAULTS.tab) q.set('tab', p.tab);
  if (p.sort && p.sort !== FEED_DEFAULTS.sort) q.set('sort', p.sort);
  if (p.tier) q.set('tier', TIER_SLUGS[p.tier]);
  if (p.best) q.set('best', '1');
  const s = q.toString();
  return `/theme/${encodeURIComponent(slug)}${s ? `?${s}` : ''}`;
}

/** 목록 탭에 둘 정렬. 여러 종류가 섞인 목록은 최신순만(ADR 0006). */
export function listSorts(mixed: boolean): FeedParams['sort'][] {
  return mixed ? ['new'] : [...SORTS];
}

export const FEED_ORDER_BY = {
  hot: [{ score: 'desc' }, { id: 'desc' }],
  new: [{ createdAt: 'desc' }, { id: 'desc' }],
  top: [{ upCount: 'desc' }, { id: 'desc' }],
} as const;
