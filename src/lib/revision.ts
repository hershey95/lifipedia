/** 리비전 쿼리(`?rev=`, `?from=&to=`)와 옛 스냅샷 링크 검증 — 순수 함수. */
import { httpUrl } from '@/lib/api';
import { isBlockedUrl } from '@/lib/edit-filter';

/** 옛 스냅샷에서 렌더·저장해도 되는 URL: http(s) 이고 차단 도메인이 아니다. */
export const isAllowedUrl = (u: unknown): u is string => typeof u === 'string' && httpUrl.safeParse(u).success && !isBlockedUrl(u);

/** 스냅샷의 purchaseLinks(JSON, 모양 보장 없음) 중 지금 규칙을 통과하는 것만. */
export function safeSnapshotLinks(raw: unknown): { label: string; url: string }[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (l): l is { label: string; url: string } => typeof l?.label === 'string' && l.label !== '' && isAllowedUrl(l.url),
  );
}

/** 1..max 의 십진 정수 문자열만 받는다. 아니면 null. */
export function parseRev(v: string | string[] | undefined, max: number): number | null {
  if (typeof v !== 'string' || !/^\d{1,9}$/.test(v)) return null;
  const n = Number(v);
  return n >= 1 && n <= max ? n : null;
}

/**
 * 한 문서의 이력에서 지금 "되돌려진" 상태인 리비전 번호.
 * `voidRevertedContributions` 와 같은 규칙: 되돌리기를 되돌리면 그 구간이 무효화했던 편집은 복원된다.
 */
export function revertedRevisions(history: { revision: number; revertOfRevision: number | null }[]): Set<number> {
  const revertedBy = new Map<number, number>();
  for (const h of [...history].sort((a, b) => a.revision - b.revision)) {
    const to = h.revertOfRevision;
    if (to === null) continue;
    const inRange = (r: number) => r > to && r < h.revision;
    for (const [rev, by] of revertedBy) if (inRange(by)) revertedBy.delete(rev);
    for (let r = to + 1; r < h.revision; r++) revertedBy.set(r, h.revision);
  }
  return new Set(revertedBy.keys());
}

/** 두 리비전. 순서가 거꾸면 뒤집고, 같거나 하나라도 잘못되면 null. */
export function parseRevRange(
  from: string | string[] | undefined,
  to: string | string[] | undefined,
  max: number,
): { from: number; to: number } | null {
  const a = parseRev(from, max);
  const b = parseRev(to, max);
  if (a === null || b === null || a === b) return null;
  return a < b ? { from: a, to: b } : { from: b, to: a };
}
