import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** 접근성: 키보드 사용자가 헤더를 건너뛰고 본문으로 가는 링크(ref-frontend 4.3). */
describe('본문 바로가기', () => {
  const src = readFileSync('src/app/layout.tsx', 'utf8');
  it('링크 대상 #main 과 main 의 id 가 짝이 맞는다', () => {
    expect(src).toContain('href="#main"');
    expect(src).toMatch(/<main[^>]*id="main"/);
  });
  it('링크가 헤더보다 먼저 나온다(첫 Tab 이 닿는다)', () => {
    expect(src.indexOf('href="#main"')).toBeLessThan(src.indexOf('<Header'));
  });
});
