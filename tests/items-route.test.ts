import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db } = vi.hoisted(() => ({
  db: {
    item: { findMany: vi.fn() },
    theme: { findUnique: vi.fn(), findMany: vi.fn() },
    $transaction: vi.fn(),
  },
}));
vi.mock('@/lib/db', () => ({ prisma: db }));
const me = { id: 'u1', createdAt: new Date(0), contributionCount: 10, trustScore: 1, suspendedUntil: null };
vi.mock('@/lib/auth', () => ({ currentUser: async () => me, isSuspended: () => false }));
vi.mock('@/lib/api', async (orig) => ({ ...(await orig<typeof import('@/lib/api')>()), countSince: async () => 0 }));

import { POST as create } from '@/app/api/items/route';

// 대(big) → 중(mid) → 소(leaf), 자식 없는 중분류(emptyMid)
const cats = [
  { id: 'big', parentId: null },
  { id: 'mid', parentId: 'big' },
  { id: 'leaf', parentId: 'mid' },
  { id: 'emptyMid', parentId: 'big' },
];
const themes: Record<string, { id: string; status: string; kind: string }> = {
  sit: { id: 'sit', status: 'ACTIVE', kind: 'SITUATION' },
  mid: { id: 'mid', status: 'ACTIVE', kind: 'CATEGORY' },
  emptyMid: { id: 'emptyMid', status: 'ACTIVE', kind: 'CATEGORY' },
  leaf: { id: 'leaf', status: 'ACTIVE', kind: 'CATEGORY' },
};
const send = (themeSlug: string) =>
  create(new Request('http://x', {
    method: 'POST',
    body: JSON.stringify({ themeSlug, name: 'n', tier: 'MID', description: '0123456789' }),
  }));

beforeEach(() => {
  vi.clearAllMocks();
  db.theme.findUnique.mockImplementation(async ({ where }: { where: { slug: string } }) => themes[where.slug] ?? null);
  db.theme.findMany.mockResolvedValue(cats);
  db.item.findMany.mockResolvedValue([]);
  db.$transaction.mockResolvedValue({ id: 'i1', slug: 'n' });
});

describe('문서 생성은 소분류에서만', () => {
  it.each(['sit', 'mid', 'emptyMid'])('%s 는 422 이고 쓰기가 없다', async (slug) => {
    const res = await send(slug);
    expect(res.status).toBe(422);
    expect((await res.json()).error).toBe('문서는 소분류에서만 만들 수 있습니다.');
    expect(db.$transaction).not.toHaveBeenCalled();
  });
  it('소분류(자식 없음 + 깊이 3)는 201', async () => {
    const res = await send('leaf');
    expect(res.status).toBe(201);
    expect(db.$transaction).toHaveBeenCalledOnce();
  });
});
