import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db, auth, contribution } = vi.hoisted(() => ({
  db: {
    moderationCase: { findUnique: vi.fn(), updateMany: vi.fn(), count: vi.fn(), findMany: vi.fn() },
    report: { findMany: vi.fn(), updateMany: vi.fn() },
    auditLog: { findFirst: vi.fn(), create: vi.fn() },
    sanction: { findFirst: vi.fn(), findMany: vi.fn(), count: vi.fn(), create: vi.fn() },
    user: { findUnique: vi.fn(), updateMany: vi.fn() },
    post: { findUnique: vi.fn(), updateMany: vi.fn() },
    postComment: { findUnique: vi.fn(), updateMany: vi.fn() },
    talkComment: { findUnique: vi.fn(), updateMany: vi.fn() },
    theme: { findUnique: vi.fn(), update: vi.fn() },
    item: { findUnique: vi.fn(), update: vi.fn(), updateMany: vi.fn() },
    editHistory: { findUnique: vi.fn(), findMany: vi.fn(), create: vi.fn() },
    contributionEvent: { findMany: vi.fn(), updateMany: vi.fn() },
    notification: { createMany: vi.fn() },
    $transaction: vi.fn(),
  },
  auth: { user: { id: 'admin1' } as { id: string } | null },
  contribution: { recordEdit: vi.fn(), voidRevertedContributions: vi.fn(), recomputeTrust: vi.fn() },
}));

vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/auth', () => ({ currentUser: async () => auth.user }));
vi.mock('@/lib/contribution', () => contribution);

import { GET as list } from '@/app/api/admin/cases/route';
import { POST as resolve } from '@/app/api/admin/cases/[id]/resolve/route';
import { POST as takedown } from '@/app/api/admin/takedown/route';

const req = (b: unknown) => new Request('http://x', { method: 'POST', body: JSON.stringify(b) });
const call = (outcome: string, note = '광고 글') =>
  resolve(req({ outcome, note }), { params: Promise.resolve({ id: 'c1' }) });

const aCase = (targetType: string, extra: Record<string, unknown> = {}) =>
  db.moderationCase.findUnique.mockResolvedValue({ id: 'c1', targetType, targetId: 't1', revisionId: null, status: 'OPERATOR', ...extra });

const snapshot = { name: 'n', tier: 'MID', description: '옛 본문입니다 0123456789', purchaseLinks: [] };
const anItem = (revision: number) =>
  db.item.findUnique.mockResolvedValue({
    id: 't1', revision, themeId: 'th1', createdById: 'author', isRemoved: false,
    ...snapshot, description: '새 본문입니다 0123456789', theme: { id: 'th1' },
  });

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv('ADMIN_USER_IDS', 'admin1, admin2');
  auth.user = { id: 'admin1' };
  db.$transaction.mockImplementation((fn: (t: typeof db) => unknown) => fn(db));
  db.moderationCase.updateMany.mockResolvedValue({ count: 1 });
  db.moderationCase.count.mockResolvedValue(1);
  db.report.findMany.mockResolvedValue([{ reporterId: 'a', caseId: 'c1' }]);
  db.auditLog.findFirst.mockResolvedValue(null);
  db.sanction.findFirst.mockResolvedValue(null);
  db.sanction.findMany.mockResolvedValue([]);
  db.sanction.count.mockResolvedValue(0);
  db.post.findUnique.mockResolvedValue({ authorId: 'author', themeId: 'th1' });
  db.user.findUnique.mockResolvedValue({ id: 't1' });
  db.contributionEvent.findMany.mockResolvedValue([{ id: 'ev1', userId: 'author' }]);
  db.item.updateMany.mockResolvedValue({ count: 1 });
  db.editHistory.create.mockResolvedValue({ id: 'h-new' });
  db.editHistory.findMany.mockResolvedValue([{ editorId: 'author' }]);
});

const logged = () => db.auditLog.create.mock.calls[0][0].data;

describe('운영자 판별 (fail closed)', () => {
  it('ADMIN_USER_IDS 가 없으면 목록·판정·임시조치 모두 403', async () => {
    vi.stubEnv('ADMIN_USER_IDS', '');
    aCase('POST');
    expect((await list()).status).toBe(403);
    expect((await call('REMOVED')).status).toBe(403);
    expect((await takedown(req({ targetType: 'POST', targetId: 't1', reason: 'r' }))).status).toBe(403);
    expect(db.moderationCase.updateMany).not.toHaveBeenCalled();
  });
  it('비로그인·비운영자는 403', async () => {
    auth.user = null;
    expect((await call('REMOVED')).status).toBe(403);
    auth.user = { id: 'u1' };
    expect((await call('REMOVED')).status).toBe(403);
  });
});

describe('POST /api/admin/cases/[id]/resolve', () => {
  it('없는 사건 404, 이미 끝난 사건 409(효과 없음)', async () => {
    db.moderationCase.findUnique.mockResolvedValue(null);
    expect((await call('RESTORED')).status).toBe(404);
    aCase('POST');
    db.moderationCase.updateMany.mockResolvedValue({ count: 0 });
    expect((await call('REMOVED')).status).toBe(409);
    expect(db.post.updateMany).not.toHaveBeenCalled();
    expect(db.auditLog.create).not.toHaveBeenCalled();
  });
  it('EXPIRED 는 운영자가 고를 수 없고 USER 사건의 REMOVED 는 400', async () => {
    aCase('POST');
    expect((await call('EXPIRED')).status).toBe(400);
    aCase('USER');
    expect((await call('REMOVED')).status).toBe(400);
    expect((await call('RESTORED', '')).status).toBe(400);
  });
  it('본인이 썼거나 신고한 사건은 403', async () => {
    aCase('POST');
    db.post.findUnique.mockResolvedValue({ authorId: 'admin1', themeId: 'th1' });
    expect((await call('RESTORED')).status).toBe(403);
    db.post.findUnique.mockResolvedValue({ authorId: 'author', themeId: 'th1' });
    db.report.findMany.mockResolvedValue([{ reporterId: 'admin1', caseId: 'c1' }]);
    expect((await call('RESTORED')).status).toBe(403);
    expect(db.moderationCase.updateMany).not.toHaveBeenCalled();
  });

  it('RESTORED: 블라인드 해제, 신고 DISMISSED, 공개 기록, 작성자 알림', async () => {
    aCase('POST');
    expect((await call('RESTORED')).status).toBe(200);
    expect(db.moderationCase.updateMany.mock.calls[0][0]).toMatchObject({
      where: { id: 'c1', status: 'OPERATOR' },
      data: { status: 'RESOLVED', outcome: 'RESTORED', operatorNote: '광고 글' },
    });
    expect(db.post.updateMany.mock.calls[0][0].data).toEqual({ blindedAt: null });
    expect(db.report.updateMany.mock.calls[0][0]).toMatchObject({ where: { caseId: 'c1' }, data: { status: 'DISMISSED' } });
    expect(logged()).toMatchObject({ actor: 'OPERATOR', action: 'CASE_RESOLVED', detail: { outcome: 'RESTORED', note: '광고 글' } });
    expect(JSON.stringify(logged())).not.toContain('author');
    expect(db.notification.createMany.mock.calls[0][0].data).toEqual([
      { userId: 'author', kind: 'CASE_RESOLVED', actorId: null, itemId: null, refId: 'c1' },
    ]);
    expect(db.sanction.create).not.toHaveBeenCalled();
  });
  it('30일 안 세 번째 구제면 신고 권한 정지', async () => {
    aCase('POST');
    db.moderationCase.count.mockResolvedValue(3);
    await call('RESTORED');
    expect(db.sanction.create.mock.calls[0][0].data).toMatchObject({ userId: 'a', kind: 'REPORT_BAN', step: 1, caseId: 'c1' });
    expect(db.moderationCase.count.mock.calls[0][0].where).toMatchObject({ outcome: 'RESTORED' });
    expect(db.user.updateMany).not.toHaveBeenCalled();
  });
  it('임시조치된 글은 구제해도 블라인드를 풀지 않는다', async () => {
    aCase('POST');
    db.auditLog.findFirst.mockResolvedValue({ id: 'log1' });
    await call('RESTORED');
    expect(db.post.updateMany).not.toHaveBeenCalled();
  });

  it('REMOVED: 글은 isRemoved, 신고 ACTIONED, 제재 없음', async () => {
    aCase('POST');
    await call('REMOVED');
    expect(db.post.updateMany).toHaveBeenCalledWith({ where: { id: 't1' }, data: { isRemoved: true } });
    expect(db.report.updateMany.mock.calls[0][0].data).toEqual({ status: 'ACTIONED' });
    expect(db.sanction.create).not.toHaveBeenCalled();
  });
  it('PENALIZED: 90일 안 두 번째면 step 2, 7일 정지(기존 정지를 줄이지 않는다)', async () => {
    aCase('POST');
    db.sanction.count.mockResolvedValue(1);
    const until = new Date(Date.now() + 7 * 86_400_000);
    db.sanction.findMany.mockResolvedValue([{ suspendedUntil: until, liftedAt: null }]);
    await call('PENALIZED');
    const s = db.sanction.create.mock.calls[0][0].data;
    expect(s).toMatchObject({ userId: 'author', kind: 'PENALTY', step: 2, caseId: 'c1', rewardBanCategoryId: null });
    expect(Math.round((s.suspendedUntil.getTime() - Date.now()) / 86_400_000)).toBe(7);
    expect(db.user.updateMany.mock.calls[0][0]).toMatchObject({
      where: { id: 'author', OR: [{ suspendedUntil: null }, { suspendedUntil: { lt: until } }] },
      data: { suspendedUntil: until },
    });
  });
  it('USER 의 PENALIZED 는 대상 자신에게 제재', async () => {
    aCase('USER');
    await call('PENALIZED');
    expect(db.sanction.create.mock.calls[0][0].data).toMatchObject({ userId: 't1', step: 1 });
  });

  it('문서 최신 리비전 REMOVED: editorId 없는 되돌리기 리비전을 만든다', async () => {
    aCase('ITEM', { revisionId: 3 });
    anItem(3);
    db.editHistory.findUnique.mockImplementation(async ({ where }) =>
      where.itemId_revision.revision === 2 ? { id: 'h2', snapshot } : { id: 'h3', editorId: 'author' },
    );
    expect((await call('REMOVED')).status).toBe(200);
    expect(db.editHistory.create.mock.calls[0][0].data).toMatchObject({
      editorId: null, revision: 4, revertOfRevision: 2, caseId: 'c1', summary: '판정 #c1: r2로 되돌림',
    });
    expect(contribution.recordEdit).not.toHaveBeenCalled();
    expect(contribution.voidRevertedContributions).toHaveBeenCalled();
    expect(logged().detail.applied).toBe(true);
  });
  it('문서 중간 리비전: 내용은 두고 그 편집의 기여만 무효, 신뢰도 재계산', async () => {
    aCase('ITEM', { revisionId: 2 });
    anItem(5);
    db.editHistory.findUnique.mockResolvedValue({ id: 'h2', editorId: 'author' });
    await call('REMOVED');
    expect(db.item.updateMany).not.toHaveBeenCalled();
    expect(db.contributionEvent.findMany.mock.calls[0][0].where).toMatchObject({ editId: 'h2', voidedAt: null });
    expect(db.contributionEvent.updateMany).toHaveBeenCalled();
    expect(contribution.recomputeTrust).toHaveBeenCalledWith(db, 'author');
    expect(logged().detail.applied).toBe(false);
  });
  it('문서 생성(r1) 자체가 위반이면 문서를 내리고 생성 기여를 무효화한다', async () => {
    aCase('ITEM', { revisionId: 1 });
    anItem(1);
    db.editHistory.findUnique.mockResolvedValue({ id: 'h1', editorId: 'author' });
    await call('REMOVED');
    expect(db.item.update).toHaveBeenCalledWith({ where: { id: 't1' }, data: { isRemoved: true } });
    expect(db.contributionEvent.updateMany).toHaveBeenCalled();
  });
  it('되돌릴 내용에 차단 링크가 있으면 되돌리지 않고 기록에 남긴다', async () => {
    aCase('ITEM', { revisionId: 3 });
    anItem(3);
    db.editHistory.findUnique.mockImplementation(async ({ where }) =>
      where.itemId_revision.revision === 2
        ? { id: 'h2', snapshot: { ...snapshot, purchaseLinks: [{ label: 'x', url: 'https://bit.ly/abc' }] } }
        : { id: 'h3', editorId: 'author' },
    );
    expect((await call('REMOVED')).status).toBe(200);
    expect(db.editHistory.create).not.toHaveBeenCalled();
    expect(contribution.recomputeTrust).toHaveBeenCalled();
    expect(logged().detail).toMatchObject({ applied: false, reason: 'blocked' });
  });
});

describe('POST /api/admin/takedown', () => {
  it('블라인드하고 공개 기록만 남긴다', async () => {
    const res = await takedown(req({ targetType: 'POST', targetId: 't1', reason: '권리침해 요청' }));
    expect(res.status).toBe(200);
    expect(db.post.updateMany.mock.calls[0][0].data.blindedAt).toBeInstanceOf(Date);
    expect(logged()).toMatchObject({ actor: 'OPERATOR', action: 'TAKEDOWN', detail: { note: '권리침해 요청' } });
  });
  it('없는 대상 404, 문서는 400', async () => {
    db.post.findUnique.mockResolvedValue(null);
    expect((await takedown(req({ targetType: 'POST', targetId: 'zz', reason: 'r' }))).status).toBe(404);
    expect((await takedown(req({ targetType: 'ITEM', targetId: 't1', reason: 'r' }))).status).toBe(400);
    expect(db.auditLog.create).not.toHaveBeenCalled();
  });
  it('같은 대상 재호출: 블라인드는 다시 하고 TAKEDOWN 기록은 건너뛴다(W52 Z)', async () => {
    db.auditLog.findFirst.mockResolvedValue({ id: 'a1' });
    const res = await takedown(req({ targetType: 'POST', targetId: 't1', reason: 'r' }));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ blinded: true, already: true });
    expect(db.post.updateMany.mock.calls[0][0].data.blindedAt).toBeInstanceOf(Date);
    expect(db.auditLog.findFirst.mock.calls[0][0].where).toMatchObject({ action: 'TAKEDOWN', targetType: 'POST', targetId: 't1' });
    expect(db.auditLog.create).not.toHaveBeenCalled();
  });
});
