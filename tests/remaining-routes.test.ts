import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/** W52 T: 테스트가 없던 라우트 4개. 코드는 고치지 않고 현재 동작을 고정한다. */
const { db, auth, snap } = vi.hoisted(() => ({
  db: {
    theme: { findUnique: vi.fn(), findMany: vi.fn(), update: vi.fn(), count: vi.fn() },
    themeFollow: { findUnique: vi.fn(), create: vi.fn(), delete: vi.fn(), count: vi.fn() },
    item: { findMany: vi.fn() },
    $transaction: vi.fn(),
  },
  auth: { user: { id: 'u1' } as { id: string } | null },
  snap: { generateSnapshots: vi.fn() },
}));
vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/auth', () => ({ currentUser: async () => auth.user, isSuspended: () => false }));
vi.mock('@/lib/snapshot', async (orig) => ({ ...(await orig<typeof import('@/lib/snapshot')>()), generateSnapshots: snap.generateSnapshots }));

import { GET as cron } from '@/app/api/cron/snapshot/route';
import { POST as follow } from '@/app/api/themes/[slug]/follow/route';
import { GET as search } from '@/app/api/search/route';
import { POST as createTheme } from '@/app/api/themes/route';

beforeEach(() => {
  vi.clearAllMocks();
  auth.user = { id: 'u1' };
  db.$transaction.mockImplementation((fn: (t: typeof db) => unknown) => fn(db));
  db.theme.findMany.mockResolvedValue([]);
  db.item.findMany.mockResolvedValue([]);
  snap.generateSnapshots.mockResolvedValue({ created: 0 });
});
afterEach(() => vi.unstubAllEnvs());

describe('cron/snapshot', () => {
  const call = (auth?: string) => cron(new Request('http://x/api/cron/snapshot', { headers: auth ? { authorization: auth } : {} }));
  it('CRON_SECRET 이 없으면 맞는 헤더 모양이어도 401', async () => {
    vi.stubEnv('CRON_SECRET', '');
    expect((await call('Bearer ')).status).toBe(401);
    expect(snap.generateSnapshots).not.toHaveBeenCalled();
  });
  it('틀린 Bearer 401, 맞으면 200', async () => {
    vi.stubEnv('CRON_SECRET', 's3cret');
    expect((await call('Bearer nope')).status).toBe(401);
    expect((await call('Bearer s3cret')).status).toBe(200);
    expect(snap.generateSnapshots).toHaveBeenCalledTimes(1);
  });
});

describe('themes/[slug]/follow', () => {
  const call = () => follow(new Request('http://x', { method: 'POST' }), { params: Promise.resolve({ slug: 's' }) });
  it('비로그인 401', async () => {
    auth.user = null;
    expect((await call()).status).toBe(401);
  });
  it('followerCount 는 ThemeFollow 행 수로 다시 센다(H5 전제)', async () => {
    db.theme.findUnique.mockResolvedValue({ id: 't1', status: 'ACTIVE' });
    db.themeFollow.findUnique.mockResolvedValue(null);
    db.themeFollow.count.mockResolvedValue(7);
    db.theme.update.mockImplementation(async ({ data }: { data: { followerCount: number } }) => ({ slug: 's', status: 'ACTIVE', followerCount: data.followerCount, promotedAt: null }));
    const res = await call();
    expect(res.status).toBe(200);
    expect(db.themeFollow.create).toHaveBeenCalledTimes(1);
    expect(db.theme.update.mock.calls[0][0].data.followerCount).toBe(7);
    expect((await res.json()).following).toBe(true);
  });
  it('토글을 반복해도(행 수가 안 늘어도) 시간당 30회를 넘으면 429, 다른 사용자는 영향 없음', async () => {
    db.theme.findUnique.mockResolvedValue({ id: 't1', status: 'ACTIVE' });
    db.themeFollow.findUnique.mockResolvedValue(null);
    db.themeFollow.count.mockResolvedValue(1);
    db.theme.update.mockResolvedValue({ slug: 's', status: 'ACTIVE', followerCount: 1, promotedAt: null });
    auth.user = { id: 'u-spam' };
    for (let i = 0; i < 30; i++) expect((await call()).status).toBe(200);
    const blocked = await call();
    expect(blocked.status).toBe(429);
    expect((await blocked.json()).retryAfterSeconds).toBe(3_600);
    auth.user = { id: 'u-other' };
    expect((await call()).status).toBe(200);
  });
});

describe('search', () => {
  it('빈 질의는 400', async () => {
    expect((await search(new Request('http://x/api/search?q=%20'))).status).toBe(400);
  });
  it('문서는 삭제되지 않은 ACTIVE 분류만 찾는다', async () => {
    expect((await search(new Request('http://x/api/search?q=랜턴'))).status).toBe(200);
    expect(db.item.findMany.mock.calls[0][0].where).toMatchObject({ isRemoved: false, theme: { status: 'ACTIVE' } });
  });
});

describe('themes 생성', () => {
  const call = (body: unknown) => createTheme(new Request('http://x', { method: 'POST', body: JSON.stringify(body) }));
  it('비로그인 401', async () => {
    auth.user = null;
    expect((await call({ name: '새 갤러리' })).status).toBe(401);
  });
  it('이름이 너무 짧으면 400', async () => {
    db.theme.count.mockResolvedValue(0);
    expect((await call({ name: 'a' })).status).toBe(400);
  });
});

describe('search 요청 제한', () => {
  it('같은 x-forwarded-for 의 61번째 호출은 429, 다른 IP 는 200, 헤더 없는 요청은 계속 200', async () => {
    const req = (ip?: string) =>
      search(new Request('http://x/api/search?q=랜턴', { headers: ip ? { 'x-forwarded-for': ip } : {} }));
    for (let i = 0; i < 60; i++) expect((await req('198.51.100.9')).status).toBe(200);
    expect((await req('198.51.100.9')).status).toBe(429);
    expect((await req('198.51.100.10')).status).toBe(200);
    for (let i = 0; i < 65; i++) expect((await req()).status).toBe(200);
  });
});
