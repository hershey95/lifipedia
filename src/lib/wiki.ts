/**
 * 위키 편집 — 편집 이력과 동시 편집 충돌 처리.
 */
import { createHash } from 'node:crypto';
import { createTwoFilesPatch } from 'diff';

/** 편집 이력에 남기고 되돌릴 수 있는 필드들 */
export const EDITABLE_FIELDS = [
  'name',
  'tier',
  'priceKrw',
  'description',
  'specSummary',
  'recommendReason',
  'imageUrl',
  'purchaseLinks',
  'sources', // 맨 끝. 비어 있으면 해시·diff·변경 필드에서 없는 것으로 본다(W47 5.3, W51 9.3)
] as const;

export type EditableField = (typeof EDITABLE_FIELDS)[number];
export type ItemSnapshot = Record<EditableField, unknown>;

export function toSnapshot(item: Record<string, unknown>): ItemSnapshot {
  const out = {} as ItemSnapshot;
  for (const field of EDITABLE_FIELDS) out[field] = item[field] ?? null;
  out.sources = item.sources ?? [];
  return out;
}

/**
 * 비교·해시·diff 에 쓰는 값. `sources` 의 null·[]·없음은 모두 "없음"(undefined)으로 본다.
 * 그래야 출처가 생기기 전 리비전의 해시가 그대로이고, 옛 스냅샷과 비교해도 "출처 변경"으로 잡히지 않는다.
 * ponytail: 필드 추가 때마다 같은 예외. 세 번째가 오면 "빈 값 생략" 규칙으로 일반화
 */
function fieldValue(snapshot: Partial<ItemSnapshot>, f: EditableField): unknown {
  const v = snapshot[f] ?? null;
  return f === 'sources' && (v === null || (Array.isArray(v) && v.length === 0)) ? undefined : v;
}

/** 스냅샷 속 외부 URL(imageUrl + 구매 링크 + 출처). 되돌리기·판정이 현재 규칙으로 다시 검증할 때 쓴다. */
export function snapshotUrls(snapshot: Partial<ItemSnapshot>): string[] {
  const urls = (v: unknown) => (Array.isArray(v) ? v.map((l: { url?: unknown } | null) => l?.url) : []);
  return [snapshot.imageUrl, ...urls(snapshot.purchaseLinks), ...urls(snapshot.sources)].filter(
    (u): u is string => typeof u === 'string' && u !== '',
  );
}

const TIERS = ['BUDGET', 'MID', 'PREMIUM'];
const text = (v: unknown) => (typeof v === 'string' ? v : '');

/**
 * 지난 리비전을 현재 문서 위에 덮어 보여 줄 때의 필드. 스냅샷에 없는 값은 지어내지 않는다:
 * 본문 필드는 빈 값, name·tier 는 현재 값. (imageUrl·purchaseLinks 는 호출하는 쪽이 URL 검증과 함께 처리한다.)
 */
export function pastItemView(
  snap: Partial<Record<EditableField, unknown>>,
  current: { name: string; tier: string },
) {
  const name = typeof snap.name === 'string' && snap.name.trim() ? snap.name : current.name;
  const tier = typeof snap.tier === 'string' && TIERS.includes(snap.tier) ? snap.tier : current.tier;
  return {
    name,
    tier,
    priceKrw: typeof snap.priceKrw === 'number' ? snap.priceKrw : null,
    description: text(snap.description),
    specSummary: text(snap.specSummary),
    recommendReason: text(snap.recommendReason),
  };
}

function render(snapshot: ItemSnapshot): string {
  return EDITABLE_FIELDS.filter((f) => fieldValue(snapshot, f) !== undefined).map((field) => {
    const value = snapshot[field];
    const text = value === null || value === undefined ? '' : typeof value === 'string' ? value : JSON.stringify(value, null, 2);
    return `## ${field}\n${text}\n`;
  }).join('\n');
}

/** 두 리비전 사이의 unified diff. 편집 이력 화면에 그대로 표시된다. */
export function buildDiff(before: ItemSnapshot, after: ItemSnapshot, fromRevision: number, toRevision: number): string {
  return createTwoFilesPatch(
    `revision ${fromRevision}`,
    `revision ${toRevision}`,
    render(before),
    render(after),
    undefined,
    undefined,
    { context: 3 },
  );
}

export function changedFields(before: ItemSnapshot, after: ItemSnapshot): EditableField[] {
  return EDITABLE_FIELDS.filter((f) => JSON.stringify(fieldValue(before, f)) !== JSON.stringify(fieldValue(after, f)));
}

export type ConflictResult =
  | { status: 'clean'; merged: ItemSnapshot }
  | { status: 'stale-but-mergeable'; merged: ItemSnapshot; alsoChangedByOthers: EditableField[] }
  | { status: 'conflict'; conflictingFields: EditableField[] };

/**
 * 동시 편집 처리.
 *  - 내가 본 리비전이 최신이면 그대로 저장한다.
 *  - 그 사이 남이 '다른 필드'만 고쳤다면 필드 단위로 자동 병합한다.
 *  - 남과 내가 '같은 필드'를 고쳤다면 충돌로 돌려보내 유저가 직접 해결하게 한다.
 */
export function resolveEdit(params: {
  /** 편집자가 폼을 열 때 본 버전 */
  base: ItemSnapshot;
  /** 편집자가 제출한 버전 */
  incoming: ItemSnapshot;
  /** DB 의 현재 최신 버전 */
  current: ItemSnapshot;
}): ConflictResult {
  const mine = changedFields(params.base, params.incoming);
  const theirs = changedFields(params.base, params.current);

  const overlapping = mine.filter((f) => theirs.includes(f));
  const trulyConflicting = overlapping.filter(
    (f) => JSON.stringify(fieldValue(params.incoming, f)) !== JSON.stringify(fieldValue(params.current, f)),
  );

  if (trulyConflicting.length > 0) {
    return { status: 'conflict', conflictingFields: trulyConflicting };
  }

  const merged = { ...params.current };
  for (const field of mine) merged[field] = params.incoming[field];

  if (theirs.length === 0) return { status: 'clean', merged };
  return { status: 'stale-but-mergeable', merged, alsoChangedByOthers: theirs };
}

/** 키 순서에 의존하지 않는 정규화 JSON. 같은 내용이면 항상 같은 문자열. */
export function canonicalJson(snapshot: ItemSnapshot): string {
  return JSON.stringify(
    EDITABLE_FIELDS.filter((f) => fieldValue(snapshot, f) !== undefined).map((f) => [f, sortKeys(snapshot[f] ?? null)]),
  );
}

function sortKeys(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, x]) => [k, sortKeys(x)]));
  }
  return v;
}

export function snapshotHash(snapshot: ItemSnapshot): string {
  return createHash('sha256').update(canonicalJson(snapshot)).digest('hex');
}

/** 변경 문자 수(삽입+삭제). 파일 헤더 줄(+++/---)은 제외한다. */
export function diffDelta(diff: string): number {
  let n = 0;
  for (const line of diff.split('\n')) {
    if ((line.startsWith('+') && !line.startsWith('+++')) || (line.startsWith('-') && !line.startsWith('---'))) n += line.length - 1;
  }
  return n;
}
