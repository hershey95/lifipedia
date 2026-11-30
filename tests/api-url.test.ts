import { describe, expect, it } from 'vitest';
import { httpUrl, safeDecode } from '@/lib/api';

describe('safeDecode', () => {
  it('정상 인코딩과 평문은 풀고, 잘못된 % 는 null', () => {
    expect(safeDecode('%EC%BA%A0%ED%95%91')).toBe('캠핑');
    expect(safeDecode('camping')).toBe('camping');
    expect(safeDecode('%E0%A4%A')).toBeNull();
    expect(safeDecode('%')).toBeNull();
  });
});

describe('httpUrl', () => {
  it('http(s) 주소만 통과', () => {
    expect(httpUrl.safeParse('https://example.com/a?b=1').success).toBe(true);
    expect(httpUrl.safeParse('http://example.com').success).toBe(true);
  });
  it('javascript:/data:/file:/ftp: 와 일반 문자열은 거부', () => {
    for (const bad of ['javascript:alert(1)', 'data:text/html,<script>', 'file:///etc/passwd', 'ftp://x.com', 'example.com']) {
      expect(httpUrl.safeParse(bad).success).toBe(false);
    }
  });
});
