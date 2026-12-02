import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db, count, auth } = vi.hoisted(() => ({
  db: { report: { findFirst: vi.fn(), create: vi.fn() } },
  count: vi.fn(),
  auth: { user: { id: 'u1' } as Record<string, unknown> | null },
}));

vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/auth', () => ({ currentUser: async () => auth.user }));
vi.mock('@/lib/api', async (orig) => ({ ...(await orig<typeof import('@/lib/api')>()), countSince: (...a: unknown[]) => count(...a) }));

import { POST } from '@/app/api/reports/route';

const call = (b: unknown) => POST(new Request('http://x', { method: 'POST', body: JSON.stringify(b) }));
const valid = { targetType: 'ITEM', targetId: 'i1', reason: 'AI_GENERATED' };

beforeEach(() => {
  vi.clearAllMocks();
  auth.user = { id: 'u1' };
  count.mockResolvedValue(0);
  db.report.findFirst.mockResolvedValue(null);
  db.report.create.mockResolvedValue({ id: 'r1', status: 'OPEN' });
});

describe('POST /api/reports', () => {
  it('비로그인 401', async () => {
    auth.user = null;
    expect((await call(valid)).status).toBe(401);
  });
  it('AI_GENERATED 사유는 201', async () => {
    const res = await call(valid);
    expect(res.status).toBe(201);
    expect(db.report.create.mock.calls[0][0].data).toMatchObject({ reason: 'AI_GENERATED', reporterId: 'u1' });
  });
  it('중복 신고는 200 alreadyReported', async () => {
    db.report.findFirst.mockResolvedValue({ id: 'r0' });
    const res = await call(valid);
    expect(res.status).toBe(200);
    expect((await res.json()).alreadyReported).toBe(true);
    expect(db.report.create).not.toHaveBeenCalled();
  });
  it('목록에 없는 사유는 400', async () => {
    expect((await call({ ...valid, reason: 'NOPE' })).status).toBe(400);
  });
  it('하루 한도를 넘으면 429', async () => {
    count.mockResolvedValue(20);
    expect((await call(valid)).status).toBe(429);
  });
});
