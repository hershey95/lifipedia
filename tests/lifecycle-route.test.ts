import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db } = vi.hoisted(() => ({
  db: {
    theme: { updateMany: vi.fn() },
    viewMark: { deleteMany: vi.fn() },
    notification: { deleteMany: vi.fn(), createMany: vi.fn() },
    moderationCase: { findMany: vi.fn(), findUnique: vi.fn(), updateMany: vi.fn(), count: vi.fn() },
    report: { findMany: vi.fn(), updateMany: vi.fn() },
    auditLog: { findFirst: vi.fn(), create: vi.fn() },
    sanction: { create: vi.fn() },
    post: { findUnique: vi.fn(), updateMany: vi.fn() },
    $transaction: vi.fn(),
  },
}));
vi.mock('@/lib/db', () => ({ prisma: db }));

import { GET } from '@/app/api/cron/lifecycle/route';

const call = (secret: string) => GET(new Request('http://x', { headers: { authorization: `Bearer ${secret}` } }));

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv('CRON_SECRET', 's3cret');
  db.theme.updateMany.mockResolvedValue({ count: 0 });
  db.viewMark.deleteMany.mockResolvedValue({ count: 0 });
  db.notification.deleteMany.mockResolvedValue({ count: 4 });
  db.moderationCase.findMany.mockResolvedValue([]);
  db.$transaction.mockImplementation((fn: (t: typeof db) => unknown) => fn(db));
});

describe('GET /api/cron/lifecycle', () => {
  it('CRON_SECRET 이 틀리면 401 이고 아무것도 지우지 않는다', async () => {
    expect((await call('wrong')).status).toBe(401);
    expect(db.notification.deleteMany).not.toHaveBeenCalled();
  });

  it('기한 지난 사건은 EXPIRED 로 닫고, 허위 신고 집계·알림이 없다', async () => {
    db.moderationCase.findMany.mockResolvedValue([{ id: 'c1' }]);
    db.moderationCase.findUnique.mockResolvedValue({ id: 'c1', targetType: 'POST', targetId: 'p1', revisionId: null });
    db.moderationCase.updateMany.mockResolvedValue({ count: 1 });
    db.report.findMany.mockResolvedValue([{ reporterId: 'a' }]);
    db.post.findUnique.mockResolvedValue({ authorId: 'author', themeId: 'th1' });
    db.auditLog.findFirst.mockResolvedValue(null);

    expect((await (await call('s3cret')).json()).casesExpired).toBe(1);
    expect(db.moderationCase.findMany.mock.calls[0][0].where).toMatchObject({ status: 'OPERATOR' });
    expect(db.moderationCase.updateMany.mock.calls[0][0].data).toMatchObject({ status: 'RESOLVED', outcome: 'EXPIRED' });
    expect(db.post.updateMany.mock.calls[0][0].data).toEqual({ blindedAt: null });
    expect(db.report.updateMany.mock.calls[0][0].data).toEqual({ status: 'DISMISSED' });
    expect(db.auditLog.create.mock.calls[0][0].data).toMatchObject({ actor: 'RULE', detail: { outcome: 'EXPIRED' } });
    expect(db.moderationCase.count).not.toHaveBeenCalled();
    expect(db.sanction.create).not.toHaveBeenCalled();
    expect(db.notification.createMany).not.toHaveBeenCalled();
  });

  it('읽은 지 90일 지난 알림만 지우고 건수를 돌려준다', async () => {
    const res = await call('s3cret');
    expect((await res.json()).notificationsDeleted).toBe(4);
    const { lt } = db.notification.deleteMany.mock.calls[0][0].where.readAt;
    expect(Math.round((Date.now() - lt.getTime()) / 86_400_000)).toBe(90);
  });
});
