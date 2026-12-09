'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type SidebarCategoryGroup = {
  hubName: string;
  galleries: {
    name: string;
    slug: string;
    followerCount: number;
    category: string | null;
  }[];
};

type SidebarProps = {
  groups: SidebarCategoryGroup[];
};

export function Sidebar({ groups }: SidebarProps) {
  const pathname = usePathname();
  const [openHubs, setOpenHubs] = useState<Record<string, boolean>>({
    '연령/생애주기': true,
    '주거/공간': true,
    '취미/아웃도어': true,
    '상황/선물': true,
    '테크/가전': true,
  });

  const toggleHub = (name: string) => {
    setOpenHubs((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <aside className="w-full lg:order-first lg:w-64 shrink-0 space-y-6 select-none">
      <div className="card p-4 space-y-4">
        <h2 className="border-b border-border pb-3 text-sm font-semibold text-fg">상황 갤러리</h2>

        {/* 허브 그룹 아코디언 */}
        <div className="space-y-3">
          {groups.map((group) => {
            const isOpen = openHubs[group.hubName] ?? true;

            return (
              <div key={group.hubName} className="space-y-1">
                {/* 허브 헤더 (클릭 접기/펼치기) */}
                <button
                  onClick={() => toggleHub(group.hubName)}
                  aria-expanded={isOpen}
                  className="w-full min-h-9 flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-bg-subtle text-fg-muted font-semibold text-xs transition-colors"
                >
                  <span>{group.hubName}</span>
                  <span className="text-[10px] text-fg-subtle font-normal">{isOpen ? '▼' : '▶'}</span>
                </button>
                <Link
                  href={`/themes?category=${encodeURIComponent(group.hubName)}`}
                  className="block px-2 text-[10px] text-fg-subtle no-underline hover:text-fg-muted"
                >
                  {group.hubName} 전체 보기
                </Link>

                {/* 하위 상황 갤러리 */}
                {isOpen && (
                  <ul className="pl-3 space-y-0.5 border-l border-border ml-2">
                    {group.galleries.map((gal) => {
                      const isActive = pathname === `/theme/${gal.slug}`;
                      return (
                        <li key={gal.slug}>
                          <Link
                            href={`/theme/${gal.slug}`}
                            aria-current={isActive ? 'page' : undefined}
                            className={`block px-2.5 py-1.5 rounded-lg text-xs no-underline transition-colors ${
                              isActive
                                ? 'bg-accent-soft text-accent-fg font-semibold'
                                : 'text-fg-muted hover:text-fg hover:bg-bg-subtle'
                            }`}
                          >
                            <span className="truncate">{gal.name}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="card p-4 space-y-3">
        <h2 className="text-sm font-semibold text-fg">찾는 상황이 없나요?</h2>
        <p className="text-xs text-fg-muted leading-relaxed">
          새 상황 갤러리를 제안하면 검토 후 열립니다.
        </p>
        <Link href="/themes/new" className="btn-ghost w-full text-xs py-2 no-underline">
          상황 갤러리 제안하기
        </Link>
      </div>
    </aside>
  );
}
