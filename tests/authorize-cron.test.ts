import { afterEach, describe, expect, it, vi } from 'vitest';
import { authorizeCron } from '@/lib/cron-auth';

const req = (auth?: string) => new Request('http://x/api/cron/x', { headers: auth ? { authorization: auth } : {} });

describe('authorizeCron', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('맞는 Bearer 토큰만 통과한다', () => {
    vi.stubEnv('CRON_SECRET', 's3cret');
    expect(authorizeCron(req('Bearer s3cret'))).toBe(true);
    expect(authorizeCron(req('Bearer s3creT'))).toBe(false);
  });
  it('길이가 다른 값은 예외 없이 거부한다(timingSafeEqual 은 길이가 다르면 던진다)', () => {
    vi.stubEnv('CRON_SECRET', 's3cret');
    expect(authorizeCron(req('Bearer s3cret-and-more'))).toBe(false);
    expect(authorizeCron(req('Bearer '))).toBe(false);
  });
  it('헤더가 없으면 거부', () => {
    vi.stubEnv('CRON_SECRET', 's3cret');
    expect(authorizeCron(req())).toBe(false);
  });
  it('CRON_SECRET 이 비어 있으면 어떤 헤더도 거부', () => {
    vi.stubEnv('CRON_SECRET', '');
    expect(authorizeCron(req('Bearer '))).toBe(false);
  });
});
