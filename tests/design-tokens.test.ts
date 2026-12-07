import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/app/globals.css', 'utf8');
const tw = readFileSync('tailwind.config.ts', 'utf8');

/** 선택자 블록 안의 `--name: value;` 선언을 모은다. */
function vars(selector: string): Map<string, string> {
  const start = css.indexOf(selector);
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('\n}', start));
  return new Map([...body.matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)].map((m) => [m[1], m[2].trim()]));
}

const light = vars('[data-theme="light"]'); // :root 와 같은 블록(기본)
const dark = vars('[data-theme="dark"] {');
const used = [...tw.matchAll(/v\('([\w-]+)'\)/g)].map((m) => m[1]);

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(p) ? [p] : []; // .ts 헬퍼에 클래스 문자열이 있을 수 있다(안티 12-07 지적)
  });

describe('design tokens', () => {
  it('라이트가 기본이다 (:root 블록이 라이트)', () => {
    expect(css).toMatch(/:root,\s*\[data-theme="light"\]\s*\{\s*color-scheme: light/);
  });

  it('tailwind 가 참조하는 모든 변수가 기본(라이트) 블록에 있다', () => {
    expect(used.length).toBeGreaterThan(20);
    expect(used.filter((n) => !light.has(n))).toEqual([]);
  });

  it('색 변수는 RGB 세 채널(0~255)이거나 다른 변수 참조다', () => {
    for (const [name, val] of [...light, ...dark]) {
      if (name === 'max-width' || val.startsWith('var(')) continue;
      const ch = val.split(/\s+/).map(Number);
      expect(ch, name).toHaveLength(3);
      expect(ch.every((n) => Number.isInteger(n) && n >= 0 && n <= 255), name).toBe(true);
    }
  });

  it('다크 블록은 기본 블록에 없는 변수를 만들지 않는다', () => {
    expect([...dark.keys()].filter((n) => !light.has(n))).toEqual([]);
  });

  it('본문 대비: 라이트는 fg 가 bg 보다 어둡고 다크는 반대', () => {
    const lum = (v: string) => v.split(/\s+/).map(Number).reduce((a, b) => a + b, 0);
    expect(lum(light.get('fg')!)).toBeLessThan(lum(light.get('bg')!));
    expect(lum(dark.get('fg')!)).toBeGreaterThan(lum(dark.get('bg')!));
  });

  it('화면 코드는 팔레트 색·임의 hex 대신 토큰만 쓴다 (테마가 바뀌어도 글자가 사라지지 않게)', () => {
    const palette =
      /(?:^|[\s"'`:])(?:text|bg|border|ring|from|via|to|shadow|divide|placeholder|decoration|outline)-(?:white|black|slate|gray|zinc|neutral|stone|indigo|purple|violet|emerald|amber|red|green|blue|sky|cyan|teal|yellow|orange|pink|rose|fuchsia|lime)\b|(?:bg|text|border)-\[#/;
    const hits = walk('src').flatMap((f) =>
      readFileSync(f, 'utf8')
        .split('\n')
        .map((line, i) => (palette.test(line) ? `${f}:${i + 1}` : ''))
        .filter(Boolean),
    );
    expect(hits).toEqual([]);
  });

  it('AI 티 나는 장식(그라디언트·유리 효과·이모지 아이콘)을 쓰지 않는다', () => {
    const tells = /bg-gradient-|backdrop-blur|font-black|[\u{1F300}-\u{1FAFF}]/u;
    const hits = walk('src').filter((f) => tells.test(readFileSync(f, 'utf8')));
    expect(hits).toEqual([]);
  });
});
