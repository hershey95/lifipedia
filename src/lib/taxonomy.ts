/**
 * 분류 갤러리 트리 (순수 함수, prisma 를 import 하지 않는다).
 * 설계: docs/design/2026-W47-taxonomy-situation.md 1·5절
 */
import type { Tier } from './tier';

export const MAX_CATEGORY_DEPTH = 3; // 대→중→소

export type CategoryNode = { id: string; parentId: string | null };

/** 루트→자기 id 배열. 없는 id·순환·깊이 초과는 null. */
export function categoryPath(id: string, cats: CategoryNode[]): string[] | null {
  const byId = new Map(cats.map((c) => [c.id, c]));
  const path: string[] = [];
  let cur = byId.get(id);
  while (cur) {
    if (path.includes(cur.id) || path.length >= MAX_CATEGORY_DEPTH) return null;
    path.unshift(cur.id);
    if (cur.parentId === null) return path;
    cur = byId.get(cur.parentId);
  }
  return null; // 부모가 없는 id 를 가리킴
}

export function isLeaf(id: string, cats: CategoryNode[]): boolean {
  return !cats.some((c) => c.parentId === id);
}

/** 소분류: 하위 분류가 없고 깊이가 MAX_CATEGORY_DEPTH. 자식 없는 빈 중분류는 소분류가 아니다. */
export function isLeafCategory(id: string, cats: CategoryNode[]): boolean {
  return isLeaf(id, cats) && categoryPath(id, cats)?.length === MAX_CATEGORY_DEPTH;
}

/** 문서를 둘 수 있는 곳: 소분류 분류 갤러리만(ADR 0006). */
export function canHoldItems(theme: { id: string; kind: string }, cats: CategoryNode[]): boolean {
  return theme.kind === 'CATEGORY' && isLeafCategory(theme.id, cats);
}

/** 자기 + 모든 하위 분류 id. */
export function descendantIds(rootId: string, cats: CategoryNode[]): string[] {
  const ids = new Set([rootId]);
  for (let grew = true; grew; ) {
    grew = false;
    for (const c of cats) {
      if (c.parentId && ids.has(c.parentId) && !ids.has(c.id)) {
        ids.add(c.id);
        grew = true;
      }
    }
  }
  return [...ids];
}

/** 문서를 리프 분류로 옮기는 계획. 비리프·없는 분류가 대상이면 미매핑(사람 확인)으로 둔다. */
export function planReassignment(
  items: { id: string; themeId: string }[],
  mapping: Record<string, string>,
  cats: CategoryNode[],
) {
  const moves: { itemId: string; from: string; to: string }[] = [];
  const unchanged: string[] = [];
  const unmapped: string[] = [];
  for (const it of items) {
    const to = mapping[it.id];
    if (!to || !cats.some((c) => c.id === to) || !isLeaf(to, cats)) unmapped.push(it.id);
    else if (to === it.themeId) unchanged.push(it.id);
    else moves.push({ itemId: it.id, from: it.themeId, to });
  }
  return { moves, unchanged, unmapped };
}

/** 중·대분류 페이지(H8): 아래에 있는 소분류(문서가 실제로 속한 분류)마다 티어별 최고점 1개. 종류가 섞이지 않게 소분류 단위로 묶는다. 문서 수 내림차순. */
export function tierTopsByLeaf<T extends { id: string; themeId: string; tier: Tier; score: number }>(
  parentId: string,
  cats: CategoryNode[],
  items: T[],
): { leafId: string; count: number; tops: Partial<Record<Tier, T>> }[] {
  const groups = new Map<string, T[]>();
  for (const i of items) {
    if (i.themeId === parentId || !categoryPath(i.themeId, cats)?.includes(parentId)) continue;
    groups.set(i.themeId, [...(groups.get(i.themeId) ?? []), i]);
  }
  return [...groups].map(([leafId, mine]) => {
    const tops: Partial<Record<Tier, T>> = {};
    for (const i of mine) if (!tops[i.tier] || i.score > tops[i.tier]!.score) tops[i.tier] = i;
    return { leafId, count: mine.length, tops };
  }).sort((a, b) => b.count - a.count || a.leafId.localeCompare(b.leafId));
}

/** import-taxonomy: 이미 있는 분류의 설명을 '먼저 볼 3가지' 안내문으로 갱신해도 되는가. 사람이 쓴 다른 설명은 덮어쓰지 않는다. */
export function shouldUpdateGuide(current: string | null, next: string | undefined): boolean {
  if (!next || current === next) return false;
  return !current || current.startsWith('고를 때 먼저 볼 3가지');
}
