'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

// 헤더에 이미 보이는 구간에서는 숨겨 중복을 피한다: 앞 3개는 md 이상, 상황 갤러리 만들기는 lg 이상에서 헤더에 있다
const LINKS = [
  { href: '/recent', label: '최근 변경', hide: 'md:hidden' },
  { href: '/contribute', label: '기여할 거리', hide: 'md:hidden' },
  { href: '/how-ranking-works', label: '순위 산정 방식', hide: 'md:hidden' },
  { href: '/themes/new', label: '상황 갤러리 만들기', hide: '' },
];

/** 1024px 미만 헤더 메뉴. 네이티브 details 라 JS 없이도 열리고, 이동하면 닫는다. */
export function MobileNav() {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);
  // 바깥 클릭·Esc 로 닫는다
  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (e.type === 'keydown' && (e as KeyboardEvent).key !== 'Escape') return;
      if (e.type === 'pointerdown' && el.contains(e.target as Node)) return;
      el.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <details ref={ref} className="relative lg:hidden">
      <summary aria-label="메뉴 열기" className="nav-link cursor-pointer list-none">
        메뉴
      </summary>
      <div className="absolute right-0 top-full z-50 mt-2 flex w-72 max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-lg border border-border bg-bg p-3 shadow-lg">
        <form action="/search" method="get" role="search" className="sm:hidden">
          <input
            type="search"
            name="q"
            aria-label="검색"
            placeholder="상황 갤러리, 분류, 문서 검색"
            className="field text-sm py-2"
          />
        </form>
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            // 같은 경로를 다시 누르면 pathname 이 안 변해 효과가 안 돈다. 클릭에서도 닫는다(안티 12-29 리뷰 3번)
            onClick={() => ref.current && (ref.current.open = false)}
            className={`nav-link no-underline ${l.hide}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
