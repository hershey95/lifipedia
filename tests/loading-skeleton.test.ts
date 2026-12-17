import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** 로딩 스켈레톤(ref-design-system 4.12). 서버 조회가 긴 화면에서 빈 화면 대신 자리표시를 보인다. */
describe('loading.tsx', () => {
  it('루트 loading 이 있고 스크린리더에 로딩 중임을 알린다', () => {
    expect(existsSync('src/app/loading.tsx')).toBe(true);
    const src = readFileSync('src/app/loading.tsx', 'utf8');
    expect(src).toContain('export default function Loading');
    expect(src).toContain('role="status"');
    expect(src).toContain('sr-only');
  });
  it('움직임 감소 설정을 존중한다(motion-safe 때만 pulse)', () => {
    const src = readFileSync('src/app/loading.tsx', 'utf8');
    expect(src).toContain('motion-safe:animate-pulse');
    expect(src).not.toMatch(/(?<!motion-safe:)animate-pulse/);
  });
});
