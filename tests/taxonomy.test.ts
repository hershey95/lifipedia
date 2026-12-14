import { describe, expect, it } from 'vitest';
import { shouldUpdateGuide, canHoldItems, categoryPath, descendantIds, isLeaf, planReassignment, tierTopsByLeaf, type CategoryNode } from '@/lib/taxonomy';

describe('descendantIds', () => {
  const tree: CategoryNode[] = [
    { id: 'grand', parentId: 'child' }, // 순서가 거꾸로여도 손자까지 모은다
    { id: 'child', parentId: 'root' },
    { id: 'root', parentId: null },
    { id: 'other', parentId: null },
    { id: 'otherChild', parentId: 'other' },
  ];
  it('자기와 손자까지 포함한다', () => {
    expect(descendantIds('root', tree).sort()).toEqual(['child', 'grand', 'root']);
  });
  it('다른 대분류를 섞지 않는다', () => {
    expect(descendantIds('other', tree).sort()).toEqual(['other', 'otherChild']);
  });
  it('리프면 자기만', () => {
    expect(descendantIds('grand', tree)).toEqual(['grand']);
  });
});

const cats: CategoryNode[] = [
  { id: 'camp', parentId: null },
  { id: 'tent', parentId: 'camp' },
  { id: 'pack', parentId: 'tent' },
  { id: 'chair', parentId: 'camp' },
];

describe('categoryPath', () => {
  it('루트부터 자기까지 id 를 돌려준다', () => {
    expect(categoryPath('pack', cats)).toEqual(['camp', 'tent', 'pack']);
    expect(categoryPath('camp', cats)).toEqual(['camp']);
  });
  it('없는 id·순환·깊이 3 초과는 null', () => {
    expect(categoryPath('nope', cats)).toBeNull();
    expect(categoryPath('a', [{ id: 'a', parentId: 'b' }, { id: 'b', parentId: 'a' }])).toBeNull();
    const deep = [
      { id: '1', parentId: null },
      { id: '2', parentId: '1' },
      { id: '3', parentId: '2' },
      { id: '4', parentId: '3' },
    ];
    expect(categoryPath('4', deep)).toBeNull();
  });
});

describe('isLeaf', () => {
  it('자식이 없으면 리프', () => {
    expect(isLeaf('pack', cats)).toBe(true);
    expect(isLeaf('chair', cats)).toBe(true);
    expect(isLeaf('tent', cats)).toBe(false);
  });
});

describe('planReassignment', () => {
  const items = [
    { id: 'i1', themeId: 'old1' },
    { id: 'i2', themeId: 'pack' },
    { id: 'i3', themeId: 'old3' },
    { id: 'i4', themeId: 'old4' },
  ];
  it('이동·제자리·미매핑을 구분하고, 비리프 대상은 미매핑으로 둔다', () => {
    const plan = planReassignment(items, { i1: 'chair', i2: 'pack', i4: 'tent' }, cats);
    expect(plan.moves).toEqual([{ itemId: 'i1', from: 'old1', to: 'chair' }]);
    expect(plan.unchanged).toEqual(['i2']);
    expect(plan.unmapped.sort()).toEqual(['i3', 'i4']);
  });
});

describe('tierTopsByLeaf (H8: 중·대분류는 소분류별 저·중·고가 대표)', () => {
  const cats = [
    { id: 'tent', parentId: null },
    { id: 'bp', parentId: 'tent' },
    { id: 'family', parentId: 'tent' },
    { id: 'bp-ul', parentId: 'bp' },
  ];
  const items = [
    { id: 'a', themeId: 'bp-ul', tier: 'MID' as const, score: 1 },
    { id: 'b', themeId: 'bp-ul', tier: 'MID' as const, score: 5 },
    { id: 'c', themeId: 'bp-ul', tier: 'PREMIUM' as const, score: 0 },
    { id: 'e', themeId: 'family', tier: 'BUDGET' as const, score: 2 },
    { id: 'd', themeId: 'other', tier: 'BUDGET' as const, score: 9 },
  ];
  it('하위 어디든 문서가 속한 분류마다 묶고, 티어별 최고점 1개, 바깥 문서는 뺀다', () => {
    const r = tierTopsByLeaf('tent', cats, items);
    expect(r.map((g) => g.leafId)).toEqual(['bp-ul', 'family']);
    expect(r[0].count).toBe(3);
    expect(r[0].tops.MID?.id).toBe('b');
    expect(r[0].tops.PREMIUM?.id).toBe('c');
    expect(r[0].tops.BUDGET).toBeUndefined();
  });
});

describe('canHoldItems (W52 Z: /item/new·POST /api/items 공용 판정)', () => {
  const cats: CategoryNode[] = [
    { id: 'big', parentId: null },
    { id: 'mid', parentId: 'big' },
    { id: 'leaf', parentId: 'mid' },
  ];
  it('소분류만 참, 중분류·상황 갤러리는 거짓', () => {
    expect(canHoldItems({ id: 'leaf', kind: 'CATEGORY' }, cats)).toBe(true);
    expect(canHoldItems({ id: 'mid', kind: 'CATEGORY' }, cats)).toBe(false);
    expect(canHoldItems({ id: 's', kind: 'SITUATION' }, cats)).toBe(false);
  });
});

describe('shouldUpdateGuide (분류 갤러리 설명 갱신)', () => {
  const guide = '고를 때 먼저 볼 3가지: ① 가 ② 나 ③ 다.';
  it('파일에 설명이 없으면 건드리지 않는다', () => {
    expect(shouldUpdateGuide(null, undefined)).toBe(false);
  });
  it('DB 설명이 비었거나 같은 형식의 이전 안내문이면 갱신한다', () => {
    expect(shouldUpdateGuide(null, guide)).toBe(true);
    expect(shouldUpdateGuide('', guide)).toBe(true);
    expect(shouldUpdateGuide('고를 때 먼저 볼 3가지: ① 옛 ② 옛 ③ 옛.', guide)).toBe(true);
  });
  it('같은 내용이거나 사람이 쓴 다른 설명은 덮어쓰지 않는다', () => {
    expect(shouldUpdateGuide(guide, guide)).toBe(false);
    expect(shouldUpdateGuide('운영자가 직접 쓴 소개', guide)).toBe(false);
  });
});
