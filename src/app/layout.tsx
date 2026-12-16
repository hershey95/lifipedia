import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { Header } from '@/components/Header';
import { Sidebar, SidebarCategoryGroup } from '@/components/Sidebar';
import { Providers } from '@/components/Providers';
import { prisma } from '@/lib/db';
import { currentUser } from '@/lib/auth';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Lifipedia — 실사용자들이 픽한 아이템 정리',
    template: '%s | Lifipedia',
  },
  description:
    '실사용자들이 픽한 아이템 정리, 저희가 대신 해드립니다. 상황별로 저가·중가·고가 문서를 사용자 추천 순으로 보여 줍니다.',
  openGraph: { type: 'website', siteName: 'Lifipedia', locale: 'ko_KR' },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // 사이드바: 허브별 하위 상황 갤러리
  const subGalleries = await prisma.theme.findMany({
    where: { status: 'ACTIVE', parentId: { not: null }, kind: 'SITUATION' },
    select: {
      name: true,
      slug: true,
      followerCount: true,
      category: true,
    },
    orderBy: { followerCount: 'desc' },
  });

  // 카테고리별 그룹화
  const groupMap = new Map<string, SidebarCategoryGroup>();
  subGalleries.forEach((gal) => {
    const cat = gal.category || '기타 갤러리';
    if (!groupMap.has(cat)) {
      groupMap.set(cat, {
        hubName: cat,
        galleries: [],
      });
    }
    groupMap.get(cat)!.galleries.push(gal);
  });

  const sidebarGroups = Array.from(groupMap.values());

  // 안 읽은 알림 수(로그인 시에만). 인덱스 [userId, readAt, createdAt] 1회.
  // ponytail: 느려지면 unstable_cache 30초
  const me = await currentUser();
  const unreadCount = me ? await prisma.notification.count({ where: { userId: me.id, readAt: null } }) : 0;

  return (
    <html lang="ko">
      <body>
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
          >
            본문 바로가기
          </a>
          <Header unreadCount={unreadCount} />

          {/* 본문 + 사이드바. DOM 은 본문 먼저(좁은 화면의 첫 화면·초점), 넓은 화면에서만 사이드바가 왼쪽 */}
          <div className="wrap py-6">
            <div className="flex flex-col lg:flex-row items-start gap-6">
              <main id="main" tabIndex={-1} className="flex-1 w-full min-w-0 focus:outline-none">{children}</main>
              <Sidebar groups={sidebarGroups} />
            </div>
          </div>

          <footer className="mt-16 border-t border-border py-8 text-xs text-fg-subtle">
            <div className="wrap flex flex-col gap-2 sm:flex-row sm:justify-between">
              <p>Lifipedia — 비교하고 찾는 수고는 저희가 줄여드릴게요.</p>
              <nav className="flex flex-wrap gap-4">
                <Link href="/how-ranking-works">순위 산정 방식</Link>
                <Link href="/themes/new">상황 갤러리 만들기</Link>
                <Link href="/moderation-log">공개 기록</Link>
              </nav>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
