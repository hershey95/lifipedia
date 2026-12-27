'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const LINKS = [
  { href: '/recent', label: '최근 변경' },
  { href: '/contribute', label: '기여할 거리' },
  { href: '/how-ranking-works', label: '순위 산정 방식' },
  { href: '/themes/new', label: '상황 갤러리 만들기' },
];

/** 1024px 미만 헤더 메뉴. 네이티브 details 라 JS 없이도 열리고, 이동하면 닫는다. */
export function MobileNav() {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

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
          <Link key={l.href} href={l.href} className="nav-link no-underline">
            {l.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
