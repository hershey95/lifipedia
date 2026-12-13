import { beforeEach, describe, expect, it, vi } from 'vitest';

const { tx, db, count, auth, recompute } = vi.hoisted(() => ({
  tx: {
    commentVote: { findUnique: vi.fn(), findMany: vi.fn(), create: vi.fn(), update: vi.fn(), delete: vi.fn() },
    talkComment: { update: vi.fn(), updateMany: vi.fn() },
    notification: { createMany: vi.fn() },
  },
  db: {
    talkComment: { findUnique: vi.fn() },
    item: { update: vi.fn() },
    $transaction: vi.fn(),
  },
  count: vi.fn(),
  auth: { user: { id: 'u1', trustScore: 1, createdAt: new Date(0), suspendedUntil: null } as Record<string, unknown> | null, suspended: false },
  recompute: vi.fn(),
}));

vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/auth', () => ({ currentUser: async () => auth.user, isSuspended: () => auth.suspended }));
vi.mock('@/lib/api', async (orig) => ({ ...(await orig<typeof import('@/lib/api')>()), countSince: (...a: unknown[]) => count(...a) }));
// 세 투표 모델 합(W52 Q): 예전처럼 count 를 세 번 부른다 — 119/120 경계 테스트가 그대로 성립
vi.mock('@/lib/abuse', async (orig) => ({
  ...(await orig<typeof import('@/lib/abuse')>()),
  commentVotesLastHour: async () => Number(await count()) + Number(await count()) + Number(await count()),
}));
vi.mock('@/lib/scoring-service', () => ({ recomputeItemScore: (...a: unknown[]) => recompute(...a) }));

import { POST } from '@/app/api/talk/[commentId]/vote/route';

const req = (body: unknown) => new Request('http://x', { method: 'POST', body: JSON.stringify(body) });
const call = (type = 'UP') => POST(req({ type }), { params: Promise.resolve({ commentId: 'c1' }) });
const voter = (userId: string, createdAt = new Date()) => ({ type: 'UP', weight: 1, userId, createdAt, user: { createdAt: new Date(0) } });

beforeEach(() => {
  vi.clearAllMocks();
  auth.user = { id: 'u1', trustScore: 1, createdAt: new Date(0), suspendedUntil: null };
  auth.suspended = false;
  count.mockResolvedValue(0);
  db.$transaction.mockImplementation((fn: (t: typeof tx) => unknown) => fn(tx));
  db.talkComment.findUnique.mockResolvedValue({
    id: 'c1', itemId: 'i1', parentId: null, authorId: 'u2', createdAt: new Date(), isRemoved: false, conceptAt: null,
    item: { isRemoved: false, theme: { status: 'ACTIVE' } },
  });
  tx.commentVote.findUnique.mockResolvedValue(null);
  tx.commentVote.findMany.mockResolvedValue([voter('u1')]);
  tx.talkComment.updateMany.mockResolvedValue({ count: 1 });
});

describe('POST /api/talk/[commentId]/vote', () => {
  it('신규 created, 같은 방향 removed, 반대 changed', async () => {
    expect((await (await call()).json()).action).toBe('created');
    expect(tx.commentVote.create).toHaveBeenCalledTimes(1);
    tx.commentVote.findUnique.mockResolvedValue({ type: 'UP' });
    expect((await (await call('UP')).json()).action).toBe('removed');
    expect(tx.commentVote.delete).toHaveBeenCalled();
    expect((await (await call('DOWN')).json()).action).toBe('changed');
    expect(tx.commentVote.update).toHaveBeenCalled();
  });

  it('쓰기는 트랜잭션 안에서만, 집계를 갱신하고 랭킹·기여는 건드리지 않는다', async () => {
    const res = await call();
    expect(db.$transaction).toHaveBeenCalledTimes(1);
    expect(tx.talkComment.update.mock.calls[0][0].data).toMatchObject({ upCount: 1, downCount: 0 });
    expect(recompute).not.toHaveBeenCalled();
    expect(db.item.update).not.toHaveBeenCalled();
    expect((await res.json()).myVote).toBe('UP');
  });

  it('비로그인 401, 잘못된 본문 400', async () => {
    auth.user = null;
    expect((await call()).status).toBe(401);
    auth.user = { id: 'u1', trustScore: 1, createdAt: new Date(0), suspendedUntil: null };
    expect((await call('SIDEWAYS')).status).toBe(400);
  });

  it('투표 세 종류의 합이 119면 통과하고 120이면 429', async () => {
    count.mockResolvedValueOnce(100).mockResolvedValueOnce(10).mockResolvedValueOnce(9);
    expect((await call()).status).toBe(200);
    count.mockResolvedValueOnce(100).mockResolvedValueOnce(10).mockResolvedValueOnce(10);
    expect((await call()).status).toBe(429);
  });

  it('제재 중이면 403 이고 쓰기가 없다', async () => {
    auth.suspended = true;
    expect((await call()).status).toBe(403);
    expect(db.$transaction).not.toHaveBeenCalled();
  });

  it('답글은 표가 모여도 개념글이 되지 않는다', async () => {
    db.talkComment.findUnique.mockResolvedValueOnce({
      id: 'c1', itemId: 'i1', parentId: 'c0', authorId: 'u2', createdAt: new Date(), isRemoved: false, conceptAt: null,
      item: { isRemoved: false, theme: { status: 'ACTIVE' } },
    });
    tx.commentVote.findMany.mockResolvedValue(['a', 'b', 'c', 'd', 'e'].map((u) => ({ ...voter(u), weight: 2 })));
    expect((await (await call()).json()).becameConcept).toBe(false);
    expect(tx.talkComment.updateMany).not.toHaveBeenCalled();
  });

  it('본인 댓글 403, 비ACTIVE 403, 삭제 댓글 404', async () => {
    db.talkComment.findUnique.mockResolvedValueOnce({
      id: 'c1', parentId: null, authorId: 'u1', createdAt: new Date(), isRemoved: false, conceptAt: null,
      item: { isRemoved: false, theme: { status: 'ACTIVE' } },
    });
    expect((await call()).status).toBe(403);
    db.talkComment.findUnique.mockResolvedValueOnce({
      id: 'c1', parentId: null, authorId: 'u2', createdAt: new Date(), isRemoved: false, conceptAt: null,
      item: { isRemoved: false, theme: { status: 'PROPOSED' } },
    });
    expect((await call()).status).toBe(403);
    db.talkComment.findUnique.mockResolvedValueOnce({
      id: 'c1', parentId: null, authorId: 'u2', createdAt: new Date(), isRemoved: true, conceptAt: null,
      item: { isRemoved: false, theme: { status: 'ACTIVE' } },
    });
    expect((await call()).status).toBe(404);
    expect(tx.commentVote.create).not.toHaveBeenCalled();
  });

  it('블라인드 댓글 409 이고 쓰기가 없다(개념글도 되지 않는다)', async () => {
    db.talkComment.findUnique.mockResolvedValueOnce({
      id: 'c1', parentId: null, authorId: 'u2', createdAt: new Date(), isRemoved: false, conceptAt: null, blindedAt: new Date(),
      item: { isRemoved: false, theme: { status: 'ACTIVE' } },
    });
    expect((await call()).status).toBe(409);
    expect(db.$transaction).not.toHaveBeenCalled();
  });

  it('개념글 조건을 처음 채우면 conceptAt 을 기록하고 becameConcept 가 참', async () => {
    tx.commentVote.findMany.mockResolvedValue(['a', 'b', 'c', 'd', 'e'].map((u) => ({ ...voter(u), weight: 2 })));
    const body = await (await call()).json();
    expect(body.becameConcept).toBe(true);
    const claim = tx.talkComment.updateMany.mock.calls[0][0];
    expect(claim.where).toEqual({ id: 'c1', conceptAt: null });
    expect(claim.data.conceptAt).toBeInstanceOf(Date);
    // 같은 트랜잭션 안에서 작성자에게 개념글 알림 1건(행위자 없음)
    expect(tx.notification.createMany).toHaveBeenCalledTimes(1);
    expect(tx.notification.createMany.mock.calls[0][0].data).toEqual([
      { userId: 'u2', kind: 'CONCEPT_REACHED', actorId: null, itemId: 'i1', refId: 'c1' },
    ]);
  });

  it('동시에 먼저 등재된 경우(updateMany count 0) becameConcept 는 거짓 — 알림 중복 방지', async () => {
    tx.commentVote.findMany.mockResolvedValue(['a', 'b', 'c', 'd', 'e'].map((u) => ({ ...voter(u), weight: 2 })));
    tx.talkComment.updateMany.mockResolvedValue({ count: 0 });
    expect((await (await call()).json()).becameConcept).toBe(false);
    expect(tx.notification.createMany).not.toHaveBeenCalled();
  });

  it('조건 미달이면 updateMany 를 부르지 않는다', async () => {
    await call();
    expect(tx.talkComment.updateMany).not.toHaveBeenCalled();
  });

  it('conceptAt 이 이미 있으면 다시 쓰지 않는다', async () => {
    db.talkComment.findUnique.mockResolvedValueOnce({
      id: 'c1', parentId: null, authorId: 'u2', createdAt: new Date(), isRemoved: false, conceptAt: new Date(1),
      item: { isRemoved: false, theme: { status: 'ACTIVE' } },
    });
    tx.commentVote.findMany.mockResolvedValue(['a', 'b', 'c', 'd', 'e'].map((u) => ({ ...voter(u), weight: 2 })));
    const body = await (await call()).json();
    expect(body.becameConcept).toBe(false);
    expect(tx.talkComment.updateMany).not.toHaveBeenCalled();
    expect(tx.talkComment.update.mock.calls[0][0].data).not.toHaveProperty('conceptAt');
  });
});
