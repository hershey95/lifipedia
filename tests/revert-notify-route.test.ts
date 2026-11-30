import { beforeEach, describe, expect, it, vi } from 'vitest';

const { tx, db } = vi.hoisted(() => ({
  tx: {
    item: { updateMany: vi.fn() },
    editHistory: { create: vi.fn(), findMany: vi.fn() },
    theme: { update: vi.fn() },
    notification: { createMany: vi.fn() },
  },
  db: { item: { findUnique: vi.fn() }, editHistory: { findUnique: vi.fn() }, $transaction: vi.fn() },
}));
vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/auth', () => ({ currentUser: async () => ({ id: 'u1', createdAt: new Date(0), contributionCount: 100 }), isSuspended: () => false }));
vi.mock('@/lib/api', async (orig) => ({ ...(await orig<typeof import('@/lib/api')>()), countSince: async () => 0 }));
vi.mock('@/lib/protection-service', () => ({ loadProtection: async () => ({ level: 'NONE', reasons: [], signals: {} }) }));
vi.mock('@/lib/contribution', () => ({ recordEdit: vi.fn(), voidRevertedContributions: vi.fn() }));

import { POST } from '@/app/api/items/[id]/revert/route';

const snapshot = { name: 'n', tier: 'MID', description: '옛 본문입니다 0123456789', purchaseLinks: [] };
const call = () =>
  POST(new Request('http://x', { method: 'POST', body: JSON.stringify({ toRevision: 1, baseRevision: 2 }) }), {
    params: Promise.resolve({ id: 'i1' }),
  });

beforeEach(() => {
  vi.clearAllMocks();
  db.$transaction.mockImplementation((fn: (t: typeof tx) => unknown) => fn(tx));
  db.item.findUnique.mockResolvedValue({
    id: 'i1', isRemoved: false, revision: 2, ...snapshot, description: '새 본문입니다 0123456789',
    theme: { id: 't1', status: 'ACTIVE' },
  });
  db.editHistory.findUnique.mockResolvedValue({ snapshot });
  tx.item.updateMany.mockResolvedValue({ count: 1 });
  tx.editHistory.create.mockResolvedValue({ id: 'h3' });
});

describe('POST /api/items/[id]/revert 알림', () => {
  it('되돌려진 리비전의 편집자가 남이면 EDIT_REVERTED 1건', async () => {
    tx.editHistory.findMany.mockResolvedValue([{ editorId: 'u2' }]);
    expect((await call()).status).toBe(200);
    expect(tx.notification.createMany.mock.calls[0][0].data).toEqual([
      { userId: 'u2', kind: 'EDIT_REVERTED', actorId: 'u1', itemId: 'i1', refId: 'h3' },
    ]);
  });

  it('내 편집만 되돌렸으면 알림 없음', async () => {
    tx.editHistory.findMany.mockResolvedValue([{ editorId: 'u1' }]);
    expect((await call()).status).toBe(200);
    expect(tx.notification.createMany).not.toHaveBeenCalled();
  });
});
