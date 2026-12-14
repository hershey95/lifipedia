/** 쓰기 라우트 CSRF 방어(ref-security P1-5). 순수 함수, 미들웨어가 쓴다. */
const SAFE = new Set(['GET', 'HEAD', 'OPTIONS']);

export function isCrossSiteWrite({ method, origin, host, secFetchSite = null }: { method: string; origin: string | null; host: string | null; secFetchSite?: string | null }): boolean {
  if (SAFE.has(method.toUpperCase())) return false;
  // 브라우저는 쓰기 요청에 Origin 을 붙인다. 없으면 서버 간 호출(cron 등). 다만 Sec-Fetch-Site 가 cross-site 면 브라우저가 보낸 것이다.
  if (origin === null) return secFetchSite === 'cross-site';
  if (!host) return true;
  try {
    return new URL(origin).host !== host;
  } catch {
    return true; // 'null'(샌드박스·data: 출처) 포함
  }
}

// ponytail: 프록시 헤더를 믿는다. 프록시가 여럿이면 허용 호스트 목록(env)으로
export const requestHost = (h: Headers) => h.get('x-forwarded-host')?.split(',')[0].trim() || h.get('host');
