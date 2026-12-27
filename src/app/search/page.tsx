import Link from 'next/link';
import { headers } from 'next/headers';
import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import { allowSearch } from '@/lib/search-limit';
import { itemNameExists } from '@/lib/wikilinks';
import { TierBadge } from '@/components/TierBadge';
import type { Tier } from '@/lib/tier';

export const metadata: Metadata = { title: '검색', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; missing?: string; same?: string }>;
}) {
  const { q, missing, same } = await searchParams;
  const query = q?.trim() ?? '';

  if (!query) {
    return <p className="card text-sm text-fg-muted">검색어를 입력해 주세요.</p>;
  }

  if (!allowSearch(await headers())) {
    return <p role="status" className="card text-sm">검색 요청이 너무 잦습니다. 잠시 뒤 다시 시도해 주세요.</p>;
  }

  const contains = { contains: query };
  const [themes, items] = await Promise.all([
    prisma.theme.findMany({
      where: { OR: [{ name: contains }, { description: contains }] },
      orderBy: { followerCount: 'desc' },
      take: 20,
      select: { slug: true, name: true, status: true, followerCount: true },
    }),
    prisma.item.findMany({
      where: {
        isRemoved: false,
        theme: { status: 'ACTIVE' },
        // same=1: 동명 문서 목록 — 이름이 정확히 같은 문서만
        ...(same === '1' ? { name: query } : { OR: [{ name: contains }, { description: contains }] }),
      },
      orderBy: { score: 'desc' },
      take: 30,
      select: {
        slug: true, name: true, tier: true, score: true,
        theme: { select: { slug: true, name: true, category: true } },
      },
    }),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-bold">
        &lsquo;{query}&rsquo; 검색 결과
      </h1>

      {missing === '1' && !(await itemNameExists(query)) ? (
        <p role="status" className="card text-sm">
          &lsquo;{query}&rsquo; 문서는 아직 없습니다. 알맞은 <Link href="/themes">분류 갤러리</Link>를 골라 문서를
          만들어 주세요.
        </p>
      ) : null}
      {same === '1' ? (
        <p role="status" className="card text-sm">
          이름이 같은 문서가 여러 분류에 있습니다. 분류를 보고 고르세요.
        </p>
      ) : null}

      <section>
        <h2 className="mb-2 text-lg font-bold">분류·상황 갤러리 {themes.length}</h2>
        {themes.length === 0 ? (
          <p className="card text-sm text-fg-muted">
            일치하는 분류·상황 갤러리가 없습니다. <Link href="/themes/new">이 주제로 상황 갤러리를 제안해 보세요.</Link>
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {themes.map((theme) => (
              <li key={theme.slug}>
                <Link href={`/theme/${theme.slug}`} className="btn-ghost no-underline">
                  {theme.name}
                  <span className="ml-2 text-xs text-fg-subtle">{theme.followerCount}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-lg font-bold">제품 {items.length}</h2>
        {items.length === 0 ? (
          <p className="card text-sm text-fg-muted">일치하는 제품 문서가 없습니다.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={`${item.theme.slug}/${item.slug}`} className="card flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <Link href={`/theme/${item.theme.slug}/item/${item.slug}`} className="font-semibold no-underline">
                    {item.name}
                  </Link>
                  <p className="mt-1 flex items-center gap-2 text-xs text-fg-subtle">
                    <TierBadge tier={item.tier as Tier} />
                    <Link href={`/theme/${item.theme.slug}`} className="text-inherit no-underline">
                      {item.theme.category ? `${item.theme.category} / ` : ''}
                      {item.theme.name}
                    </Link>
                  </p>
                </div>
                <span className="text-sm font-bold tabular-nums text-fg-muted">{item.score.toFixed(1)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
