import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db } = vi.hoisted(() => ({
  db: {
    theme: { updateMany: vi.fn() },
    viewMark: { deleteMany: vi.fn() },
    notification: { deleteMany: vi.fn() },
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
});

describe('GET /api/cron/lifecycle', () => {
  it('CRON_SECRET 이 틀리면 401 이고 아무것도 지우지 않는다', async () => {
    expect((await call('wrong')).status).toBe(401);
    expect(db.notification.deleteMany).not.toHaveBeenCalled();
  });

  it('읽은 지 90일 지난 알림만 지우고 건수를 돌려준다', async () => {
    const res = await call('s3cret');
    expect((await res.json()).notificationsDeleted).toBe(4);
    const { lt } = db.notification.deleteMany.mock.calls[0][0].where.readAt;
    expect(Math.round((Date.now() - lt.getTime()) / 86_400_000)).toBe(90);
  });
});
