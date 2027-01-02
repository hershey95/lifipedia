/**
 * 어뷰징 탐지 — '규칙 위반' 판정만 한다. 콘텐츠의 옳고 그름은 판단하지 않는다.
 */

export const ABUSE_LIMITS = {
  /** 시간당 투표 상한 */
  VOTES_PER_HOUR: 40,
  /** 시간당 위키 편집 상한 */
  EDITS_PER_HOUR: 20,
  /** 하루 문서 생성 상한 — 쓰레기 문서로 기여(신뢰도)를 쌓는 것을 막는다 */
  ITEMS_PER_DAY: 10,
  /** 시간당 토론 댓글 상한 */
  COMMENTS_PER_HOUR: 20,
  /** 하루 게시판 글 상한. 가입 7일 미만 계정은 더 낮다 */
  POSTS_PER_DAY: 10,
  NEW_ACCOUNT_POSTS_PER_DAY: 3,
  /** 게시판 글·댓글 투표 합계 시간당 상한 */
  COMMENT_VOTES_PER_HOUR: 120,
  /** 시간당 상황·분류 갤러리 팔로우·언팔로우 토글 상한 */
  FOLLOWS_PER_HOUR: 30,
  /** 하루 신고 상한 */
  REPORTS_PER_DAY: 20,
  /** 하루 상황 갤러리 제안 상한 */
  THEME_PROPOSALS_PER_DAY: 3,
  /**
   * 한 유저가 짧은 시간에 같은 상황 갤러리의 문서들에 몰아서 투표하면
   * 조작 가능성으로 표시한다(차단이 아니라 검토 큐 적재용).
   */
  BURST_WINDOW_MINUTES: 5,
  BURST_VOTE_THRESHOLD: 10,
} as const;

export type RateCheck = { allowed: boolean; reason?: string; retryAfterSeconds?: number };

export function checkRate(recentCount: number, limit: number, windowSeconds: number): RateCheck {
  if (recentCount < limit) return { allowed: true };
  return {
    allowed: false,
    reason: `요청이 너무 잦습니다. ${Math.ceil(windowSeconds / 60)}분 내 최대 ${limit}회까지 가능합니다.`,
    retryAfterSeconds: windowSeconds,
  };
}

/** 짧은 시간 창에 몰린 투표인지 — 조작 의심 플래그 */
export function looksLikeVoteBurst(voteTimestamps: Date[], now: Date = new Date()): boolean {
  const windowStart = now.getTime() - ABUSE_LIMITS.BURST_WINDOW_MINUTES * 60_000;
  const inWindow = voteTimestamps.filter((t) => t.getTime() >= windowStart).length;
  return inWindow >= ABUSE_LIMITS.BURST_VOTE_THRESHOLD;
}

type Countable = { count: (args: { where: Record<string, unknown> }) => Promise<number> };

/**
 * 댓글·글·글 댓글 투표는 한 예산(COMMENT_VOTES_PER_HOUR)을 같이 쓴다. 문서 투표(Vote)는 순위에 들어가므로 따로 센다.
 * prisma 를 import 하지 않게 db 를 받는다.
 */
export async function commentVotesLastHour(
  db: { commentVote: Countable; postVote: Countable; postCommentVote: Countable },
  userId: string,
): Promise<number> {
  const where = { userId, createdAt: { gte: new Date(Date.now() - 3_600_000) } };
  const counts = await Promise.all([db.commentVote.count({ where }), db.postVote.count({ where }), db.postCommentVote.count({ where })]);
  return counts.reduce((a, b) => a + b, 0);
}
