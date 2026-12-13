import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { WikiMarkdown } from '@/components/WikiMarkdown';
import { extractToc, extractWikiLinks, linkKind } from '@/lib/markdown';

const html = (s: string) => renderToStaticMarkup(WikiMarkdown({ source: s }));

describe('WikiMarkdown', () => {
  it('제목·표·목록을 렌더하고 목차 id 와 일치한다', () => {
    const md = '## 개요\n\n- a\n- b\n\n## 한계\n\n| x | y |\n|---|---|\n| 1 | 2 |\n\n## 한계\n\n끝';
    const out = html(md);
    expect(out).toContain('<h3 id="개요">');
    expect(out).toContain('<table>');
    for (const t of extractToc(md)) expect(out).toContain(`id="${t.id}"`);
  });
  it('raw HTML 은 문자로만 보인다 (XSS)', () => {
    const out = html('<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>');
    expect(out).not.toContain('<script');
    expect(out).not.toContain('<img');
  });
  it('javascript: 링크는 막고, 외부 링크는 nofollow·새 창', () => {
    expect(html('[x](javascript:alert(1))')).not.toContain('javascript:');
    expect(html('[x](https://example.com)')).toContain('rel="noopener noreferrer nofollow ugc"');
  });
  it('[[위키링크]] 는 내부 검색 링크', () => {
    expect(html('[[랜턴]]')).toContain('href="/search?q=%EB%9E%9C%ED%84%B4"');
  });
  it('해석기가 있으면 문서·동명 문서·없음으로 갈린다', () => {
    const resolve = (t: string) =>
      t === 'A' ? { kind: 'one' as const, href: '/theme/x/item/a' }
      : t === 'B' ? { kind: 'many' as const, href: '/search?q=B&same=1' }
      : { kind: 'none' as const };
    const out = renderToStaticMarkup(WikiMarkdown({ source: '[[A]] [[B]] [[C]]', resolve }));
    expect(out).toContain('href="/theme/x/item/a"');
    expect(out).toContain('href="/search?q=B&amp;same=1"');
    expect(out).toContain('missing=1');
    expect(out).toContain('title="문서 없음"');
    expect(out).toContain('wiki-red');
  });
});

describe('linkKind', () => {
  it.each([
    ['/a', 'internal'],
    ['//evil.com', 'external'],
    ['/\\evil', 'unsafe'],
    ['#fn-1', 'anchor'],
    ['https://x', 'external'],
    ['javascript:alert(1)', 'unsafe'],
    ['', 'unsafe'],
    [undefined, 'unsafe'],
  ])('%s → %s', (href, kind) => {
    expect(linkKind(href)).toBe(kind);
  });

  // 브라우저는 URL 의 raw 탭·개행을 지우지만, 마크다운이 먼저 % 인코딩하므로 같은 사이트 경로로 남아야 한다.
  it.each(['[x](/&#9;/evil.com)', '[x](/&#10;/evil.com)', '[x](/&#13;/evil.com)', '[x](</\t/evil.com>)'])(
    '%j 의 같은 창 링크는 사이트를 벗어나지 않는다',
    (md) => {
      const [, href] = html(md).match(/<a href="([^"]*)"/)!;
      expect(new URL(href, 'https://site.test').host).toBe('site.test');
    },
  );

  it('//host 는 외부 링크(https, 새 창)로 렌더한다', () => {
    const out = html('[x](//evil.com/p)');
    expect(out).toContain('href="https://evil.com/p"');
    expect(out).toContain('rel="noopener noreferrer nofollow ugc"');
  });
  it('각주는 같은 창에서 열고 ↗ 를 붙이지 않으며 되돌아올 id 를 지킨다', () => {
    const out = html('본문[^1]\n\n[^1]: 근거');
    expect(out).toContain('href="#user-content-fn-1"');
    expect(out).toContain('id="user-content-fnref-1"');
    expect(out).not.toContain('target="_blank"');
    expect(out).not.toContain('↗');
  });
  it.each(['[글](https:\\/\\/bit.ly/x)', '[글](https&#58;//bit.ly/x)', '[글](//bit.ly/x)'])(
    '저장 차단을 피해 간 단축 URL %s 도 링크로 만들지 않는다',
    (md) => {
      expect(html(md)).not.toContain('<a');
    },
  );
  it('위험한 링크는 글자만 남긴다', () => {
    expect(html('[글자](javascript:alert(1))')).not.toContain('<a');
    expect(html('[글자](javascript:alert(1))')).toContain('글자');
  });
});

describe('extractWikiLinks', () => {
  it('코드 블록 제외·중복 제거·공백 정리', () => {
    const md = '[[ A ]] [[A]] `[[B]]`\n```\n[[C]]\n```\n[[D]]';
    expect(extractWikiLinks(md)).toEqual(['A', 'D']);
  });
  it('80자 넘는 제목은 링크가 아니다', () => {
    expect(extractWikiLinks(`[[${'가'.repeat(81)}]]`)).toEqual([]);
  });
});

describe('출처 각주 (W52 S-2a)', () => {
  it('#src-n 링크는 <sup> 와 aria-label="출처 n"', () => {
    const out = html('본문 [1](#src-1)');
    expect(out).toContain('<sup>');
    expect(out).toContain('aria-label="출처 1"');
    expect(out).toContain('href="#src-1"');
  });
  it('일반 앵커는 sup 없이 그대로', () => {
    const out = html('[위로](#top)');
    expect(out).not.toContain('<sup>');
    expect(out).toContain('href="#top"');
  });
});
