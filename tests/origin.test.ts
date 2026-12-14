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
  it('Origin 이 없어도 브라우저가 cross-site 라고 밝힌 쓰기는 차단', () => {
    expect(isCrossSiteWrite({ method: 'POST', origin: null, host, secFetchSite: 'cross-site' })).toBe(true);
    expect(isCrossSiteWrite({ method: 'POST', origin: null, host, secFetchSite: 'same-origin' })).toBe(false);
    expect(isCrossSiteWrite({ method: 'POST', origin: null, host, secFetchSite: null })).toBe(false);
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

describe('middleware 분기', () => {
  const call = async (path: string, init: { method: string; headers?: Record<string, string> }) => {
    const { middleware } = await import('@/middleware');
    const { NextRequest } = await import('next/server');
    return middleware(new NextRequest(`https://${host}${path}`, init));
  };
  it('/api/auth/·/api/cron/ 은 다른 출처여도 통과', async () => {
    for (const path of ['/api/auth/callback', '/api/cron/snapshot']) {
      expect((await call(path, { method: 'POST', headers: { origin: 'https://evil.test', host } })).status).toBe(200);
    }
  });
  it('그 밖의 /api 쓰기는 다른 출처면 403', async () => {
    const res = await call('/api/items', { method: 'POST', headers: { origin: 'https://evil.test', host } });
    expect(res.status).toBe(403);
  });
});
