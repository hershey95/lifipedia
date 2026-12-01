import { describe, expect, it } from 'vitest';
import { pickMonthlyPopular } from '@/lib/situation';

const NOW = new Date('2026-12-01T00:00:00Z');
const day = (n: number) => new Date(NOW.getTime() - n * 86_400_000);
const cats = [
  { id: 'camp', parentId: null },
  { id: 'tent', parentId: 'camp' },
  { id: 'bp', parentId: 'tent' },
  { id: 'chair', parentId: 'camp' },
  { id: 'rice', parentId: null },
];
type T = 'BUDGET' | 'MID' | 'PREMIUM';
const item = (id: string, themeId: string, tier: T = 'MID', score = 0, isRemoved = false) => ({
  id, themeId, tier, score, isRemoved, name: id, slug: id,
});
const vote = (itemId: string, weight = 1, type: 'UP' | 'DOWN' = 'UP', age = 1) => ({ itemId, weight, type, createdAt: day(age) });
const pick = (items: ReturnType<typeof item>[], votes: ReturnType<typeof vote>[]) =>
  pickMonthlyPopular({ parentId: 'camp', cats, items, votes, asOf: NOW });

describe('pickMonthlyPopular', () => {
  it('손자 소분류까지 모아 티어마다 가중 합이 가장 큰 문서 1개를 고른다', () => {
    const out = pick(
      [item('a', 'bp', 'MID'), item('b', 'chair', 'MID'), item('c', 'chair', 'BUDGET')],
      [vote('a', 3), vote('b', 2), vote('c', 1)],
    );
    expect(out.map((p) => [p.tier, p.item.id, p.sum])).toEqual([['BUDGET', 'c', 1], ['MID', 'a', 3]]);
    expect(out[1].item).toEqual({ id: 'a', name: 'a', slug: 'a', themeId: 'bp' });
  });

  it('30일 밖의 표는 세지 않는다', () => {
    expect(pick([item('a', 'bp')], [vote('a', 5, 'UP', 31)])).toEqual([]);
    expect(pick([item('a', 'bp')], [vote('a', 5, 'UP', 30)])).toHaveLength(1);
  });

  it('합이 0 이하인 티어는 비운다', () => {
    expect(pick([item('a', 'bp')], [vote('a', 1), vote('a', 1, 'DOWN')])).toEqual([]);
    expect(pick([item('a', 'bp')], [vote('a', 2, 'DOWN')])).toEqual([]);
  });

  it('합이 같으면 score, 그다음 id 순', () => {
    const votes = [vote('x'), vote('y')];
    expect(pick([item('x', 'bp', 'MID', 1), item('y', 'bp', 'MID', 9)], votes)[0].item.id).toBe('y');
    expect(pick([item('y', 'bp'), item('x', 'bp')], votes)[0].item.id).toBe('x');
  });

  it('삭제된 문서와 다른 대분류의 문서는 섞이지 않는다', () => {
    expect(pick([item('a', 'bp', 'MID', 0, true), item('b', 'rice')], [vote('a'), vote('b')])).toEqual([]);
  });
});
