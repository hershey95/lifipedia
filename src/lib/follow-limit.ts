import { createIpLimiter } from '@/lib/views';
import { ABUSE_LIMITS } from '@/lib/abuse';

// 팔로우 토글은 행을 만들고 지우므로 DB 행 수로는 셀 수 없다(투표와 같은 우회). 요청 수를 메모리 창으로 센다.
// ponytail: 프로세스 메모리라 재시작하면 초기화되고 인스턴스끼리 공유하지 않는다. 다중 인스턴스가 되면 ActionLog(W54-6)로 옮긴다.
const g = globalThis as unknown as { followLimiter?: ReturnType<typeof createIpLimiter> };
const limiter = (g.followLimiter ??= createIpLimiter(ABUSE_LIMITS.FOLLOWS_PER_HOUR, 3_600_000));

/** 사용자 id 당 시간당 팔로우 토글 한도. 넘으면 false. */
export function allowFollow(userId: string): boolean {
  return limiter(userId);
}
