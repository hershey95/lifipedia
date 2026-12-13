import Link from 'next/link';
import { prisma } from '@/lib/db';
import { computeMomentum } from '@/lib/ranking';
import { TierBadge } from '@/components/TierBadge';
import { WikiMarkdown } from '@/components/WikiMarkdown';
import { AdSlot } from '@/components/AdSlot';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [rootGalleries, recentItems, categoryRoots] = await Promise.all([
    // 허브 상황 갤러리와 하위 상황 갤러리
    prisma.theme.findMany({
      where: { parentId: null, kind: 'SITUATION' },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        subThemes: {
          where: { kind: 'SITUATION' },
          select: { name: true, slug: true },
          orderBy: { name: 'asc' },
        },
      },
    }),
    // 최근 문서와 추천
    prisma.item.findMany({
      where: { isRemoved: false, theme: { status: 'ACTIVE' } },
      orderBy: { createdAt: 'desc' },
      take: 60,
      select: {
        slug: true,
        name: true,
        tier: true,
        description: true,
        theme: { select: { slug: true, name: true } },
        votes: { select: { type: true, weight: true, createdAt: true, userId: true } },
      },
    }),
    // 제품 분류(대분류 → 중분류). 소분류는 각 분류 페이지에서
    prisma.theme.findMany({
      where: { kind: 'CATEGORY', parentId: null, status: 'ACTIVE' },
      orderBy: { name: 'asc' },
      select: { id: true, name: true, slug: true, subThemes: { select: { name: true, slug: true }, orderBy: { name: 'asc' } } },
    }),
  ]);

  const rising = recentItems
    .map((item) => ({ item, momentum: computeMomentum(item.votes) }))
    .filter((entry) => entry.momentum > 0)
    .sort((a, b) => b.momentum - a.momentum)
    .slice(0, 6);

  return (
    <div className="space-y-10">
      <section className="border-b border-border pb-8 space-y-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-fg tracking-tight leading-snug">
          실사용자들이 픽한 아이템 정리, <br className="hidden sm:inline" />
          저희가 대신 해드립니다.
        </h1>
        <p className="text-base text-fg-muted">
          내 상황에 맞는 저가·중가·고가 중 하나만 골라 보세요. 순위는 사용자 추천으로 정해집니다.
        </p>
        <div className="pt-2 flex flex-wrap gap-2">
          <Link href="#situations" className="btn-primary no-underline">
            상황 갤러리 둘러보기
          </Link>
          <Link href="/how-ranking-works" className="btn-ghost no-underline">
            순위 산정 방식
          </Link>
        </div>
      </section>

      <section id="situations" className="space-y-4">
        <h2 className="text-lg font-semibold text-fg">상황 갤러리</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rootGalleries.map((root) => (
            <div key={root.id} className="card space-y-3">
              <h3 className="text-base font-semibold">
                <Link href={`/theme/${root.slug}`} className="text-fg no-underline hover:underline">{root.name}</Link>
              </h3>
              {root.description && <p className="text-sm text-fg-muted line-clamp-2">{root.description}</p>}
              {root.subThemes.length > 0 ? (
                <ul className="flex flex-wrap gap-1.5 border-t border-border pt-3">
                  {root.subThemes.map((sub) => (
                    <li key={sub.slug}>
                      <Link href={`/theme/${sub.slug}`} className="chip no-underline text-xs">
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {categoryRoots.length > 0 ? (
        <section id="categories" className="space-y-4">
          <h2 className="text-lg font-semibold text-fg">제품 분류</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categoryRoots.map((c) => (
              <div key={c.id} className="card space-y-2">
                <h3 className="text-base font-semibold">
                  <Link href={`/theme/${c.slug}`} className="text-fg no-underline hover:underline">{c.name}</Link>
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {c.subThemes.map((sub) => (
                    <li key={sub.slug}>
                      <Link href={`/theme/${sub.slug}`} className="chip no-underline text-xs">
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <AdSlot slot="theme-top" />

      {rising.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-fg">최근 추천이 늘어난 문서</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rising.map(({ item }) => (
              <div key={`${item.theme.slug}/${item.slug}`} className="card space-y-2">
                <TierBadge tier={item.tier} />
                <Link
                  href={`/theme/${item.theme.slug}/item/${item.slug}`}
                  className="block font-semibold text-fg no-underline hover:underline truncate"
                >
                  {item.name}
                </Link>
                <div className="text-sm text-fg-muted line-clamp-3">
                  <WikiMarkdown source={item.description} ids={false} />
                </div>
                <Link href={`/theme/${item.theme.slug}`} className="block text-xs text-fg-subtle no-underline hover:text-fg truncate">
                  {item.theme.name}
                </Link>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
