/**
 * 조회 지표 (순수 함수, prisma 를 import 하지 않는다). 개인정보를 저장하지 않는다:
 * 방문자별 기록 없이 hash(vid+날+대상) 임시 표식(2일 후 삭제)으로 하루 1인 1회만 센다.
 * 조회수는 정렬 신호일 뿐 문서 점수(ranking.ts)에 넣지 않는다(ADR 0001).
 * 설계: docs/design/2026-W47-taxonomy-situation.md 7.3절
 */
import { createHash } from 'node:crypto';

export const VIEW_RULES = { MARK_RETENTION_DAYS: 2, IP_LIMIT_PER_MINUTE: 60 } as const;
export const VIEW_TARGETS = ['THEME', 'ITEM', 'POST'] as const;
export type ViewTargetType = (typeof VIEW_TARGETS)[number];

const BOT = /bot|crawl|spider|slurp|curl|wget|python-requests|httpclient|headless|preview|facebookexternalhit/i;
export function isBotUa(ua: string | null | undefined): boolean {
  return !ua || BOT.test(ua);
}

/** 한국 시간 기준 'YYYY-MM-DD' */
export function viewDay(at: Date = new Date()): string {
  return new Date(at.getTime() + 9 * 3_600_000).toISOString().slice(0, 10);
}

export function markHash(vid: string, day: string, targetType: ViewTargetType, targetId: string): string {
  return createHash('sha256').update([vid, day, targetType, targetId].join('\u0000')).digest('hex');
}

/**
 * 클라이언트 IP 를 읽는 규칙은 여기 한 곳이다. 없으면 null: 조회는 'unknown' 공용 키로 세고, 검색은 한도를 건너뛴다.
 * ponytail: x-forwarded-for 는 위조할 수 있다. 신뢰 프록시가 덮어쓰는 헤더 우선은 배포 방식 확정 뒤(BACKLOG).
 */
export function clientIp(headers: Headers): string | null {
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
}

/** IP 별 분당 한도. ponytail: 프로세스 메모리라 인스턴스가 늘면 인스턴스마다 따로 센다. 그때 DB 카운트로 */
export function createIpLimiter(limit: number, windowMs: number, maxEntries = 10_000) {
  const hits = new Map<string, number[]>();
  let lastSweep = -Infinity;
  const allow = (ip: string, now: number = Date.now()): boolean => {
    // 창마다 한 번, 창 밖 기록만 남은 IP 키를 지운다(메모리가 IP 수에 비례해 자라지 않게)
    if (now - lastSweep >= windowMs) {
      lastSweep = now;
      for (const [k, ts] of hits) if (ts.every((t) => now - t >= windowMs)) hits.delete(k);
    }
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    // 키 수 상한: 한 창 안에 위조 IP 가 쏟아져도 메모리가 자라지 않게 가장 오래된 키(Map 삽입 순서)부터 버린다
    if (!hits.has(ip) && hits.size >= maxEntries) hits.delete(hits.keys().next().value as string);
    if (recent.length >= limit) {
      hits.delete(ip);
      hits.set(ip, recent);
      return false;
    }
    recent.push(now);
    hits.delete(ip); // 삭제 후 재삽입: 최근에 쓰인 키가 Map 뒤로 가서 상한 퇴출 때 가장 늦게 밀려난다(차단 중인 키가 먼저 풀리지 않게)
    hits.set(ip, recent);
    return true;
  };
  return Object.assign(allow, { size: () => hits.size });
}
