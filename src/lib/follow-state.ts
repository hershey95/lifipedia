/** 팔로우 버튼의 낙관적 상태. 서버는 토글이다: 팔로우 중이면 취소, 아니면 팔로우. */
export type FollowState = { following: boolean; count: number };

export function applyFollow(state: FollowState): FollowState {
  return {
    following: !state.following,
    count: Math.max(0, state.count + (state.following ? -1 : 1)),
  };
}
