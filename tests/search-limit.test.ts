import { describe, expect, it } from 'vitest';
import { allowSearch, SEARCH_IP_LIMIT_PER_MINUTE } from '@/lib/search-limit';
import { clientIp, createIpLimiter } from '@/lib/views';

const h = (ip?: string) => new Headers(ip ? { 'x-forwarded-for': ip } : {});

describe('clientIp', () => {
  it('x-forwarded-for 의 첫 값을 공백 없이 돌려준다', () => {
    expect(clientIp(h(' 203.0.113.7 , 10.0.0.1'))).toBe('203.0.113.7');
  });
  it('헤더가 없거나 비어 있으면 null(호출 쪽이 건너뛸지 공용 키를 쓸지 정한다)', () => {
    expect(clientIp(h())).toBeNull();
    expect(clientIp(h(' , 10.0.0.1'))).toBeNull();
  });
});

describe('allowSearch', () => {
  it('같은 IP 는 분당 한도 뒤부터 막고 다른 IP 는 통과한다', () => {
    const ip = '203.0.113.7, 10.0.0.1';
    for (let i = 0; i < SEARCH_IP_LIMIT_PER_MINUTE; i++) expect(allowSearch(h(ip))).toBe(true);
    expect(allowSearch(h(ip))).toBe(false);
    expect(allowSearch(h('203.0.113.8'))).toBe(true);
  });

  it('x-forwarded-for 가 없으면 한도를 적용하지 않는다(공용 키로 서로 막지 않음)', () => {
    for (let i = 0; i < SEARCH_IP_LIMIT_PER_MINUTE + 5; i++) expect(allowSearch(h())).toBe(true);
  });
});

describe('createIpLimiter maxEntries', () => {
  it('키 수 상한을 넘으면 가장 오래된 키부터 버려 메모리가 무한히 자라지 않는다', () => {
    const allow = createIpLimiter(1, 60_000, 3);
    const now = 1_000;
    for (const ip of ['a', 'b', 'c', 'd']) expect(allow(ip, now)).toBe(true);
    expect(allow('a', now + 1)).toBe(true); // a 는 밀려나 새 키로 다시 센다
    expect(allow('d', now + 1)).toBe(false); // 최근 키는 유지된다
  });
  it('한도에 걸려 차단 중인 키는 상한 퇴출 때 가장 늦게 밀려난다(위조 IP 로 차단을 풀 수 없다)', () => {
    const allow = createIpLimiter(1, 60_000, 3);
    const now = 1_000;
    for (const ip of ['a', 'b', 'c']) allow(ip, now);
    expect(allow('a', now + 1)).toBe(false); // a 차단, 최근 사용으로 뒤로 이동
    allow('x', now + 2); // 새 키: 가장 오래된 b 가 밀려난다
    expect(allow('a', now + 3)).toBe(false); // a 는 여전히 차단 중
  });
});
