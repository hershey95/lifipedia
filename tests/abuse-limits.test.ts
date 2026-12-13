import { describe, expect, it, vi } from 'vitest';
import { ABUSE_LIMITS, checkRate, commentVotesLastHour } from '@/lib/abuse';

describe('생성·댓글·신고 한도', () => {
  it('문서 생성은 하루 ITEMS_PER_DAY 건까지', () => {
    expect(checkRate(ABUSE_LIMITS.ITEMS_PER_DAY - 1, ABUSE_LIMITS.ITEMS_PER_DAY, 86_400).allowed).toBe(true);
    const r = checkRate(ABUSE_LIMITS.ITEMS_PER_DAY, ABUSE_LIMITS.ITEMS_PER_DAY, 86_400);
    expect(r.allowed).toBe(false);
    expect(r.retryAfterSeconds).toBe(86_400);
  });
  it('한도는 신뢰도 파밍을 막을 만큼 작다 (100건 도달에 10일 이상)', () => {
    expect(100 / ABUSE_LIMITS.ITEMS_PER_DAY).toBeGreaterThanOrEqual(10);
  });
});

describe('commentVotesLastHour (W52 Q)', () => {
  it('댓글·글·글 댓글 투표 세 모델의 지난 1시간 합', async () => {
    const m = (n: number) => ({ count: vi.fn().mockResolvedValue(n) });
    const db = { commentVote: m(1), postVote: m(2), postCommentVote: m(3) };
    expect(await commentVotesLastHour(db, 'u1')).toBe(6);
    const where = db.postVote.count.mock.calls[0][0].where;
    expect(where.userId).toBe('u1');
    expect(where.createdAt.gte).toBeInstanceOf(Date);
  });
});
