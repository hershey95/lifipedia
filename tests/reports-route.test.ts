import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db, count, auth } = vi.hoisted(() => ({
  db: {
    report: { findFirst: vi.fn(), findMany: vi.fn(), create: vi.fn(), updateMany: vi.fn() },
    sanction: { findFirst: vi.fn() },
    item: { findUnique: vi.fn() },
    moderationCase: { findFirst: vi.fn(), create: vi.fn() },
    post: { updateMany: vi.fn(), findUnique: vi.fn() },
    user: { findUnique: vi.fn() },
    postComment: { updateMany: vi.fn() },
    talkComment: { updateMany: vi.fn() },
    auditLog: { create: vi.fn() },
    $transaction: vi.fn(),
  },
  count: vi.fn(),
  auth: { user: { id: 'u1' } as Record<string, unknown> | null },
}));

vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/auth', () => ({
  currentUser: async () => auth.user,
  isSuspended: (u: { suspended?: boolean }) => !!u.suspended,
}));
vi.mock('@/lib/api', async (orig) => ({ ...(await orig<typeof import('@/lib/api')>()), countSince: (...a: unknown[]) => count(...a) }));

import { POST } from '@/app/api/reports/route';

const call = (b: unknown) => POST(new Request('http://x', { method: 'POST', body: JSON.stringify(b) }));
const valid = { targetType: 'ITEM', targetId: 'i1', reason: 'AI_GENERATED' };
const postReport = { targetType: 'POST', targetId: 'p1', reason: 'SPAM' };

const OLD = new Date(Date.now() - 60 * 86_400_000);
const rep = (reporterId: string, createdAt = OLD) => ({
  id: `r-${reporterId}`,
  reporterId,
  revisionId: null,
  reporter: { trustScore: 1, createdAt },
});
/** 미배정 신고(caseId=null 조회)와 이전 사건에 쓰인 신고(caseId not null 조회)를 나눠 돌려준다. */
const reports = (open: unknown[], used: unknown[] = []) =>
  db.report.findMany.mockImplementation(async ({ where }: { where: { caseId: unknown } }) => (where.caseId === null ? open : used));

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv('ADMIN_USER_IDS', 'admin1');
  auth.user = { id: 'u1' };
  count.mockResolvedValue(0);
  db.$transaction.mockImplementation((fn: (t: typeof db) => unknown) => fn(db));
  db.report.findFirst.mockResolvedValue(null);
  db.report.create.mockResolvedValue({ id: 'r1', status: 'OPEN' });
  db.sanction.findFirst.mockResolvedValue(null);
  db.item.findUnique.mockResolvedValue({ revision: 7, name: 'n', description: 'd' });
  db.post.findUnique.mockResolvedValue({ title: 't', body: 'b' });
  db.user.findUnique.mockResolvedValue({ name: null });
  db.moderationCase.findFirst.mockResolvedValue(null);
  db.moderationCase.create.mockResolvedValue({ id: 'c1' });
  reports([]);
});

describe('POST /api/reports', () => {
  it('비로그인 401', async () => {
    auth.user = null;
    expect((await call(valid)).status).toBe(401);
  });
  it('AI_GENERATED 사유는 201, 문서 신고에는 현재 리비전을 넣는다', async () => {
    const res = await call(valid);
    expect(res.status).toBe(201);
    expect(db.report.create.mock.calls[0][0].data).toMatchObject({ reason: 'AI_GENERATED', reporterId: 'u1', revisionId: 7 });
  });
  it('클라이언트가 보낸 caseId·status 는 저장하지 않는다', async () => {
    await call({ ...postReport, caseId: 'x', status: 'ACTIONED', revisionId: 1 });
    const { data } = db.report.create.mock.calls[0][0];
    expect(data.caseId).toBeUndefined();
    expect(data.status).toBeUndefined();
    expect(data.revisionId).toBeUndefined();
  });
  it('중복 신고는 200 alreadyReported', async () => {
    db.report.findFirst.mockResolvedValue({ id: 'r0' });
    const res = await call(valid);
    expect(res.status).toBe(200);
    expect((await res.json()).alreadyReported).toBe(true);
    expect(db.report.create).not.toHaveBeenCalled();
    expect(db.report.findFirst.mock.calls[0][0].where).toMatchObject({ targetType: 'ITEM' });
  });
  it('목록에 없는 사유는 400', async () => {
    expect((await call({ ...valid, reason: 'NOPE' })).status).toBe(400);
  });
  it('하루 한도를 넘으면 429', async () => {
    count.mockResolvedValue(20);
    expect((await call(valid)).status).toBe(429);
  });
  it('신고 권한이 정지된 계정은 403', async () => {
    db.sanction.findFirst.mockResolvedValue({ id: 's1' });
    const res = await call(valid);
    expect(res.status).toBe(403);
    expect(db.report.create).not.toHaveBeenCalled();
    expect(db.sanction.findFirst.mock.calls[0][0].where).toMatchObject({ userId: 'u1', kind: 'REPORT_BAN', liftedAt: null });
  });
  it('정지 중인 계정은 신고할 수 없다', async () => {
    auth.user = { id: 'u1', suspended: true };
    expect((await call(valid)).status).toBe(403);
    expect(db.report.create).not.toHaveBeenCalled();
  });
  it('64자를 넘는 targetId 는 400', async () => {
    expect((await call({ ...valid, targetId: 'x'.repeat(65) })).status).toBe(400);
  });
  it('USER 대상은 201', async () => {
    expect((await call({ targetType: 'USER', targetId: 'u9', reason: 'ABUSIVE' })).status).toBe(201);
  });
});

describe('사건 개설', () => {
  it('7일 이상 신고자 3명이면 사건 1건 + 게시판 글 블라인드 + 공개 기록(신고자 id 없음)', async () => {
    reports([rep('a'), rep('b'), rep('c')]);
    expect((await call(postReport)).status).toBe(201);
    const { data } = db.moderationCase.create.mock.calls[0][0];
    expect(data).toMatchObject({ targetType: 'POST', targetId: 'p1', status: 'OPERATOR' });
    expect(Math.round((data.deadlineAt.getTime() - Date.now()) / 3_600_000)).toBe(72);
    expect(db.report.updateMany.mock.calls[0][0]).toMatchObject({ where: { id: { in: ['r-a', 'r-b', 'r-c'] } }, data: { caseId: 'c1' } });
    expect(db.post.updateMany.mock.calls[0][0].data.blindedAt).toBeInstanceOf(Date);
    const log = db.auditLog.create.mock.calls[0][0].data;
    expect(log).toMatchObject({ actor: 'RULE', action: 'CASE_OPENED', detail: { caseId: 'c1', reporters: 3 } });
    expect(JSON.stringify(log)).not.toMatch(/"(a|b|c)"/);
  });
  it('같은 신고자 두 번과 7일 미만 계정은 세지 않는다', async () => {
    reports([rep('a'), rep('a'), rep('b'), rep('c', new Date())]);
    await call(postReport);
    expect(db.moderationCase.create).not.toHaveBeenCalled();
  });
  it('같은 대상의 이전 사건에 쓰인 신고자는 다시 세지 않는다(만료·재신고 고리)', async () => {
    reports([rep('a'), rep('b'), rep('c')], [{ reporterId: 'c' }]);
    await call(postReport);
    expect(db.moderationCase.create).not.toHaveBeenCalled();
  });
  it('최근 30일 신고만 읽는다', async () => {
    await call(postReport);
    const { gte } = db.report.findMany.mock.calls[0][0].where.createdAt;
    expect(Math.round((Date.now() - gte.getTime()) / 86_400_000)).toBe(30);
  });
  it('운영자가 없으면 사건은 열되 블라인드하지 않는다', async () => {
    vi.stubEnv('ADMIN_USER_IDS', ' ');
    reports([rep('a'), rep('b'), rep('c')]);
    await call(postReport);
    expect(db.moderationCase.create).toHaveBeenCalled();
    expect(db.post.updateMany).not.toHaveBeenCalled();
  });
  it('문서 신고는 블라인드하지 않고 사건에 리비전을 남긴다', async () => {
    reports([{ ...rep('a'), revisionId: 7 }, rep('b'), rep('c')]);
    await call(valid);
    expect(db.moderationCase.create.mock.calls[0][0].data.revisionId).toBe(7);
    expect(db.post.updateMany).not.toHaveBeenCalled();
    expect(db.talkComment.updateMany).not.toHaveBeenCalled();
  });
  it('USER 사건 개설은 공개 기록에 남기지 않는다', async () => {
    reports([rep('a'), rep('b'), rep('c')]);
    await call({ targetType: 'USER', targetId: 'u9', reason: 'ABUSIVE' });
    expect(db.moderationCase.create).toHaveBeenCalled();
    expect(db.auditLog.create).not.toHaveBeenCalled();
  });
  it('없는 대상에는 사건을 열지 않고 공개 기록도 남기지 않는다', async () => {
    db.post.findUnique.mockResolvedValue(null);
    reports([rep('a'), rep('b'), rep('c')]);
    await call(postReport);
    expect(db.moderationCase.create).not.toHaveBeenCalled();
    expect(db.auditLog.create).not.toHaveBeenCalled();
  });
  it('열린 사건이 있으면 새 사건 없이 caseId 만 붙인다', async () => {
    db.moderationCase.findFirst.mockResolvedValue({ id: 'c0' });
    await call(postReport);
    expect(db.moderationCase.create).not.toHaveBeenCalled();
    expect(db.report.updateMany.mock.calls[0][0]).toMatchObject({
      where: { targetType: 'POST', targetId: 'p1', status: 'OPEN', caseId: null },
      data: { caseId: 'c0' },
    });
  });
});
