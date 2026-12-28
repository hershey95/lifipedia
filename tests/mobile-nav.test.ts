import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
const { MobileNav } = await import('@/components/MobileNav');
const html = renderToStaticMarkup(createElement(MobileNav));

describe('MobileNav', () => {
  it('lg 미만에서만 보이는 details 메뉴다', () => {
    expect(html).toContain('<details');
    expect(html).toContain('lg:hidden');
    expect(html).toContain('aria-label="메뉴 열기"');
  });
  it('JS 없이 동작하는 검색 폼(action=/search, name=q)이 있고 sm 이상에서는 숨긴다', () => {
    expect(html).toContain('action="/search"');
    expect(html).toContain('name="q"');
    expect(html).toContain('sm:hidden');
  });
  it('헤더에 이미 보이는 md 구간에서는 앞 3개 링크를 숨겨 중복을 피한다', () => {
    for (const href of ['/recent', '/contribute', '/how-ranking-works']) expect(html).toMatch(new RegExp(`href="${href}"[^>]*md:hidden|md:hidden[^>]*href="${href}"`));
    expect(html).not.toMatch(/href="\/themes\/new"[^>]*md:hidden|md:hidden[^>]*href="\/themes\/new"/);
  });
  it('링크 4개', () => {
    for (const href of ['/recent', '/contribute', '/how-ranking-works', '/themes/new']) expect(html).toContain(`href="${href}"`);
  });
});
