import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import { promotionProgress } from '@/lib/theme-lifecycle';

export const metadata: Metadata = {
  title: '분류·상황 갤러리 전체',
  description: '생애주기·상황·취향 등 어떤 기준으로도 만들어지는 Lifipedia 분류·상황 갤러리 목록.',
};

// DB 조회 페이지라 빌드 타임에 DB 없이도 빌드가 되도록 요청마다 렌더링한다.
export const dynamic = 'force-dynamic';

const SECTIONS = [
  { status: 'ACTIVE' as const, title: '정식 분류·상황 갤러리', hint: '분류 갤러리는 위키 작성·투표·순위 산정이, 상황 갤러리는 여기에 게시판 글쓰기도 열려 있습니다.' },
  { status: 'PROPOSED' as const, title: '제안된 상황 갤러리', hint: '팔로워가 임계치를 넘으면 자동으로 정식 승격됩니다.' },
  { status: 'DORMANT' as const, title: '휴면 분류·상황 갤러리', hint: '오랫동안 활동이 없어 읽기 전용입니다.' },
];

export default async function ThemesPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const raw = (await searchParams).category;
  const category = typeof raw === 'string' && raw ? raw : null;
  const cats = await prisma.theme.findMany({
    where: { category: { not: null } },
    distinct: ['category'],
    select: { category: true },
    orderBy: { category: 'asc' },
  });
  const themes = await prisma.theme.findMany({
    where: category ? { category, kind: 'SITUATION' } : { kind: 'SITUATION' }, // 분류 갤러리(169개)는 홈 '제품 분류'에서 대→중→소로 찾는다
    orderBy: [{ followerCount: 'desc' }, { createdAt: 'desc' }],
    select: {
      slug: true, name: true, description: true, status: true,
      followerCount: true, _count: { select: { items: true } },
    },
  });

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">분류·상황 갤러리</h1>
          <p className="mt-1 text-sm text-fg-muted">상황 갤러리는 수요가 모이면 유기적으로 생겨나고 승격됩니다.</p>
        </div>
        <Link href="/themes/new" className="btn-primary no-underline">상황 갤러리 제안</Link>
      </header>

      <nav aria-label="분류" className="flex flex-wrap gap-2 text-sm">
        {[{ label: '전체', value: null as string | null }, ...cats.map((c) => ({ label: c.category!, value: c.category }))].map(
          (c) => (
            <Link
              key={c.label}
              href={c.value ? `/themes?category=${encodeURIComponent(c.value)}` : '/themes'}
              aria-current={c.value === category ? 'page' : undefined}
              className={`chip no-underline ${c.value === category ? 'font-bold' : ''}`}
            >
              {c.label}
            </Link>
          ),
        )}
      </nav>

      {category && themes.length === 0 ? <p className="card text-sm text-fg-muted">이 분류에 해당하는 분류·상황 갤러리가 없습니다.</p> : null}

      {SECTIONS.map((section) => {
        const list = themes.filter((theme) => theme.status === section.status);
        return (
          <section key={section.status}>
            <h2 className="text-lg font-bold">
              {section.title} <span className="text-sm font-normal text-fg-subtle">{list.length}</span>
            </h2>
            <p className="mb-3 text-sm text-fg-muted">{section.hint}</p>
            {list.length === 0 ? (
              <p className="card text-sm text-fg-muted">아직 없습니다.</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {list.map((theme) => {
                  const progress = promotionProgress(theme.followerCount);
                  return (
                    <li key={theme.slug} className="card">
                      <Link href={`/theme/${theme.slug}`} className="font-semibold no-underline">{theme.name}</Link>
                      {theme.description ? (
                        <p className="mt-1 line-clamp-2 text-sm text-fg-muted">{theme.description}</p>
                      ) : null}
                      <p className="mt-2 text-xs text-fg-subtle">
                        팔로워 {theme.followerCount.toLocaleString('ko-KR')} · 항목 {theme._count.items.toLocaleString('ko-KR')}
                      </p>
                      {theme.status === 'PROPOSED' ? (
                        <div className="mt-2">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-raised">
                            <div className="h-full bg-accent" style={{ width: `${progress.ratio * 100}%` }} />
                          </div>
                          <p className="mt-1 text-xs text-fg-subtle">승격까지 {progress.remaining}명</p>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
