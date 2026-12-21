import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { SiteFooter } from '@/components/SiteFooter';

const html = renderToStaticMarkup(SiteFooter());

describe('SiteFooter', () => {
  it('라이선스 고지: 본문 CC BY-SA 4.0, 데이터 CC BY 4.0 링크와 rel="license"', () => {
    expect(html).toContain('문서 본문은');
    expect(html).toContain('href="https://creativecommons.org/licenses/by-sa/4.0/deed.ko"');
    expect(html).toContain('href="https://creativecommons.org/licenses/by/4.0/deed.ko"');
    expect(html.match(/rel="license"/g)).toHaveLength(2);
  });

  it('기존 링크 3개와 문구를 유지한다', () => {
    for (const href of ['/how-ranking-works', '/themes/new', '/moderation-log']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain('비교하고 찾는 수고는 저희가 줄여드릴게요.');
  });
});
