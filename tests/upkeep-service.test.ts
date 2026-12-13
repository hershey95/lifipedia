import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db } = vi.hoisted(() => ({
  db: {
    item: { findMany: vi.fn() },
    theme: { findMany: vi.fn() },
    editHistory: { groupBy: vi.fn() },
    post: { findMany: vi.fn() },
  },
}));
vi.mock('@/lib/db', () => ({ prisma: db }));

import { findUnanswered, loadUpkeep } from '@/lib/upkeep-service';

const DAY = 86_400_000;
const row = (id: string, name: string, extra: Record<string, unknown> = {}) => ({
  id, name, slug: id, description: 'x'.repeat(400) + '\n## 출처\n', specSummary: '', recommendReason: '',
  priceKrw: 1, imageUrl: null, revision: 2, createdAt: new Date(Date.now() - 400 * DAY),
  theme: { slug: 't', name: '갤' }, ...extra,
});

beforeEach(() => {
  for (const m of [db.item.findMany, db.theme.findMany, db.editHistory.groupBy, db.post.findMany]) m.mockReset().mockResolvedValue([]);
});

describe('findUnanswered', () => {
  it('블라인드·삭제된 글과 답변 있는 글을 빼고, 분류로 좁힌다', async () => {
    await findUnanswered({ themeIds: ['g1'], take: 20 });
    const where = db.post.findMany.mock.calls[0][0].where;
    expect(where).toMatchObject({
      kind: 'QUESTION', isRemoved: false, blindedAt: null,
      comments: { none: { parentId: null, isRemoved: false } },
      themeId: { in: ['g1'] },
    });
  });
});

describe('loadUpkeep', () => {
  it('90일 미편집은 마지막 편집 기록(없으면 createdAt) 기준, 오래된 순. 나가는 링크 없음도 모은다', async () => {
    db.item.findMany.mockResolvedValueOnce([
      row('a', '편집 최근', { description: row('a', '').description + ' [[B]]' }),
      row('b', '기록 없음'),
      row('c', '오래 방치'),
    ]);
    db.editHistory.groupBy.mockResolvedValue([
      { itemId: 'a', _max: { createdAt: new Date(Date.now() - 10 * DAY) } },
      { itemId: 'c', _max: { createdAt: new Date(Date.now() - 500 * DAY) } },
    ]);
    const u = await loadUpkeep(null);
    expect(u.stale.map((d) => d.name)).toEqual(['오래 방치', '기록 없음']);
    expect(u.stale[0].days).toBeGreaterThanOrEqual(500);
    expect(u.noLinks.map((d) => d.name)).toEqual(['오래 방치', '기록 없음']); // 오래된 순
  });
});
