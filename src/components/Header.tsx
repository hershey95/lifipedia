'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthButton } from './AuthButton';
import { MobileNav } from './MobileNav';

export function Header({ unreadCount = 0 }: { unreadCount?: number }) {
  const router = useRouter();
  const [searchVal, setSearchVal] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchVal.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-bg">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-fg font-bold text-xl tracking-tight no-underline hover:opacity-80">
          Lifipedia
        </Link>

        {/* 전체 검색 */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <input
              type="search"
              placeholder="상황 갤러리, 분류, 문서 검색"
              aria-label="검색"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="field text-sm py-2"
            />
          </div>
        </form>

        {/* 우측 액션 & 소셜 로그인 Auth */}
        <div className="flex items-center gap-1">
          <Link href="/themes/new" className="nav-link hidden lg:inline-flex no-underline">
            상황 갤러리 만들기
          </Link>
          <Link href="/recent" className="nav-link hidden md:inline-flex no-underline">
            최근 변경
          </Link>
          <Link
            href="/notifications"
            className="nav-link no-underline"
            aria-label={unreadCount > 0 ? `알림 ${unreadCount}건 안 읽음` : '알림'}
          >
            알림
            {unreadCount > 0 ? (
              <span className="ml-1 rounded-full bg-accent px-1.5 text-xs font-semibold text-on-accent tabular-nums">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            ) : null}
          </Link>
          <Link href="/contribute" className="nav-link hidden md:inline-flex no-underline">
            기여할 거리
          </Link>
          <Link href="/how-ranking-works" className="nav-link hidden md:inline-flex no-underline">
            순위 산정 방식
          </Link>
          <MobileNav />
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
