import { createIpLimiter } from '@/lib/views';

/** 검색 IP 당 분당 한도. 문서 첨부 검색(글자마다 호출)도 같은 예산이라 넉넉히 잡았다. */
export const SEARCH_IP_LIMIT_PER_MINUTE = 60;

// 라우트 핸들러와 서버 컴포넌트가 같은 모듈을 따로 만들 수 있어 globalThis 에 하나만 둔다(예산이 갈리지 않게)
const g = globalThis as unknown as { searchLimiter?: ReturnType<typeof createIpLimiter> };
const limiter = (g.searchLimiter ??= createIpLimiter(SEARCH_IP_LIMIT_PER_MINUTE, 60_000));

/**
 * ponytail: x-forwarded-for 는 위조할 수 있고, 헤더가 없으면(프록시 없이 포트를 직접 여는 배포) 한도를 적용하지 않는다.
 * 'unknown' 한 키를 모두가 공유하면 정상 이용자끼리 서로 막기 때문이다. 프록시 쪽 제한으로 옮기는 것이 근본 대책.
 */
export function allowSearch(headers: Headers): boolean {
  const ip = headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (!ip) return true;
  return limiter(ip);
}
