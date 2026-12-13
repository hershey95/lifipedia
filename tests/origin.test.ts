import { describe, expect, it } from 'vitest';
import { isCrossSiteWrite } from '@/lib/origin';

const host = 'lifipedia.example';
describe('isCrossSiteWrite (W52 O)', () => {
  it('읽기 메서드는 통과', () => {
    for (const method of ['GET', 'HEAD', 'OPTIONS']) expect(isCrossSiteWrite({ method, origin: 'https://evil.test', host })).toBe(false);
  });
  it('Origin 이 없으면 통과(브라우저가 아닌 클라이언트)', () => {
    expect(isCrossSiteWrite({ method: 'POST', origin: null, host })).toBe(false);
  });
  it('같은 호스트는 통과, 다른 호스트·"null"·잘못된 URL 은 차단', () => {
    expect(isCrossSiteWrite({ method: 'POST', origin: `https://${host}`, host })).toBe(false);
    expect(isCrossSiteWrite({ method: 'POST', origin: 'https://evil.test', host })).toBe(true);
    expect(isCrossSiteWrite({ method: 'DELETE', origin: 'null', host })).toBe(true);
    expect(isCrossSiteWrite({ method: 'POST', origin: 'not a url', host })).toBe(true);
  });
  it('호스트가 없으면 차단(비교 불가)', () => {
    expect(isCrossSiteWrite({ method: 'POST', origin: `https://${host}`, host: null })).toBe(true);
  });
});

describe('requestHost', () => {
  it('x-forwarded-host 를 host 보다 먼저 쓴다(NAS 리버스 프록시)', async () => {
    const { requestHost } = await import('@/lib/origin');
    expect(requestHost(new Headers({ host: 'internal:3000', 'x-forwarded-host': host }))).toBe(host);
    expect(requestHost(new Headers({ host }))).toBe(host);
  });
});
