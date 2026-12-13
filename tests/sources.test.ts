import { describe, expect, it } from 'vitest';
import { parseSources, showNoSourcesNotice, sourceRefsToMarkdown, SOURCE_RULES } from '@/lib/sources';

const src = (n: number, extra: Record<string, unknown> = {}) => ({
  title: `출처 ${n}`, url: `https://example.com/${n}`, kind: 'OFFICIAL', accessedAt: '2026-12-10', ...extra,
});

describe('parseSources', () => {
  it('정상 2개는 2개', () => {
    expect(parseSources([src(1), src(2, { accessedAt: null })])).toHaveLength(2);
  });
  it('javascript: URL·종류 오타·빈 제목 항목은 빠진다', () => {
    const out = parseSources([src(1), src(2, { url: 'javascript:alert(1)' }), src(3, { kind: 'OFFICAL' }), src(4, { title: '' })]);
    expect(out.map((s) => s.title)).toEqual(['출처 1']);
  });
  it('accessedAt 이 없으면 null', () => {
    const { accessedAt: _, ...noDate } = src(1);
    expect(parseSources([noDate])[0].accessedAt).toBeNull();
  });
  it.each([null, {}, 'x', undefined])('배열이 아니면 [] (%s)', (v) => {
    expect(parseSources(v)).toEqual([]);
  });
  it('13개면 앞 12개', () => {
    const out = parseSources(Array.from({ length: 13 }, (_, i) => src(i + 1)));
    expect(out).toHaveLength(SOURCE_RULES.MAX_SOURCES);
    expect(out[11].title).toBe('출처 12');
  });
});

describe('sourceRefsToMarkdown', () => {
  it('범위 안 번호는 #src-n 링크, 같은 번호 두 번도 둘 다', () => {
    expect(sourceRefsToMarkdown('a[^1] b[^2] c[^1]', 2)).toBe('a[1](#src-1) b[2](#src-2) c[1](#src-1)');
  });
  it('범위 밖 번호([^0]·[^3])는 그대로', () => {
    expect(sourceRefsToMarkdown('x[^3] y[^0]', 2)).toBe('x[^3] y[^0]');
  });
  it('펜스 코드와 인라인 코드 안은 그대로', () => {
    const md = '```\n[^1]\n```\n`[^1]` 밖[^1]';
    expect(sourceRefsToMarkdown(md, 1)).toBe('```\n[^1]\n```\n`[^1]` 밖[1](#src-1)');
  });
});

describe('showNoSourcesNotice (W52 S-2a)', () => {
  const s = { title: 't', url: 'https://a.b', kind: 'OFFICIAL' as const, accessedAt: null };
  it('출처 0개이고 본문 출처 절도 없을 때만 참', () => {
    expect(showNoSourcesNotice([], '본문')).toBe(true);
    expect(showNoSourcesNotice([], '본문\n## 출처\n- [1] x')).toBe(false);
    expect(showNoSourcesNotice([s], '본문')).toBe(false);
  });
});
