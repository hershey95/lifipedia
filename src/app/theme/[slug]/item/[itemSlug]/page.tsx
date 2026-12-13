import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { computeScore, type ScoredVote } from '@/lib/ranking';
import { TIER_SLUGS, TIER_LABELS } from '@/lib/tier';
import { loadProtection } from '@/lib/protection-service';
import { protectionLabel, reasonText } from '@/lib/protection';
import { TierBadge } from '@/components/TierBadge';
import { VoteButtons } from '@/components/VoteButtons';
import { AdSlot } from '@/components/AdSlot';
import { ReportButton } from '@/components/ReportButton';
import { ViewBeacon } from '@/components/ViewBeacon';
import { WikiMarkdown } from '@/components/WikiMarkdown';
import { extractToc } from '@/lib/markdown';
import { stubReasons } from '@/lib/upkeep';
import { SOURCE_KIND_LABEL, parseSources, showNoSourcesNotice, sourceRefsToMarkdown } from '@/lib/sources';
import { isAllowedUrl, parseRev, safeSnapshotLinks } from '@/lib/revision';
import { safeDecode } from '@/lib/api';
import { personLabel } from '@/lib/people';
import { buildWikiResolver, findBacklinks } from '@/lib/wikilinks';
import { loadDocInfo } from '@/lib/doc-info';
import { pastItemView, toSnapshot, type ItemSnapshot } from '@/lib/wiki';

type Params = {
  params: Promise<{ slug: string; itemSlug: string }>;
  searchParams: Promise<{ rev?: string | string[] }>;
};

async function loadItem(themeSlug: string, itemSlug: string) {
  const slug = safeDecode(itemSlug);
  const theme = safeDecode(themeSlug);
  if (slug === null || theme === null) return null;
  return prisma.item.findFirst({
    where: {
      slug,
      theme: { slug: theme },
      isRemoved: false,
    },
    include: {
      theme: { select: { slug: true, name: true, status: true, category: true } },
      createdBy: { select: { id: true, name: true, badgeLevel: true } },
      votes: { select: { type: true, weight: true, createdAt: true, userId: true } },
      _count: { select: { edits: true, comments: true } },
    },
  });
}

export async function generateMetadata({ params, searchParams }: Params): Promise<Metadata> {
  const { slug, itemSlug } = await params;
  const { rev } = await searchParams;
  const item = await loadItem(slug, itemSlug);
  if (!item) return { title: '문서를 찾을 수 없음' };
  // 고정 링크(?rev=)는 검색엔진에 중복으로 잡히지 않게 한다.
  if (rev !== undefined) return { title: `${item.name} — 지난 리비전`, robots: { index: false } };

  return {
    title: `${item.name} — ${item.theme.name}`,
    description: item.description.slice(0, 160),
    alternates: { canonical: `/theme/${item.theme.slug}/item/${item.slug}` },
    openGraph: { images: item.imageUrl ? [item.imageUrl] : [] },
  };
}

export default async function ItemPage({ params, searchParams }: Params) {
  const { slug, itemSlug } = await params;
  const { rev } = await searchParams;
  const current = await loadItem(slug, itemSlug);
  if (!current) notFound();

  // 지난 리비전: 스냅샷 필드로 덮어써 읽기 전용으로 보여 준다. 스냅샷에 없는 필드는 null(빈 값).
  const revNo = parseRev(rev, current.revision);
  if (rev !== undefined && revNo === null) notFound();
  let pastRevision: number | null = null;
  let item = current;
  if (revNo !== null && revNo !== current.revision) {
    const past = await prisma.editHistory.findUnique({
      where: { itemId_revision: { itemId: current.id, revision: revNo } },
      select: { snapshot: true },
    });
    if (!past) notFound();
    const snap = toSnapshot(past.snapshot as unknown as ItemSnapshot);
    // 옛 스냅샷은 느슨한 검증 시절의 URL(javascript: 등)을 담을 수 있다 → 현재 규칙으로 다시 거른다.
    const safeImage = isAllowedUrl(snap.imageUrl) ? snap.imageUrl : null;
    const safeLinks = safeSnapshotLinks(snap.purchaseLinks);
    // 스냅샷에 없는 필드는 지어내지 않는다: 본문은 빈 값, name·tier 는 현재 값.
    item = { ...current, ...pastItemView(snap, current), imageUrl: safeImage, purchaseLinks: safeLinks } as typeof current;
    pastRevision = revNo;
  }
  const readOnly = pastRevision !== null;
  const stub = stubReasons(current);

  const me = await currentUser();
  const myVote = me ? item.votes.find((vote) => vote.userId === me.id) : undefined;
  const breakdown = computeScore(item.votes as ScoredVote[]);
  const toc = extractToc(item.description);
  const sources = parseSources(item.sources);
  const links = (item.purchaseLinks as { label: string; url: string }[] | null) ?? [];
  const protection = await loadProtection(current);
  const [resolve, backlinks, info] = await Promise.all([
    buildWikiResolver([item.description, item.recommendReason, item.specSummary]),
    readOnly ? Promise.resolve([]) : findBacklinks(current),
    readOnly ? Promise.resolve(null) : loadDocInfo(current),
  ]);

  return (
    <div className="flex flex-col gap-6">
      {readOnly ? (
        <p role="status" className="rounded-xl border border-border bg-warn-bg p-3 text-sm text-warn-fg">
          지난 리비전(r{pastRevision})입니다. 읽기 전용입니다.{' '}
          <Link href={`/theme/${item.theme.slug}/item/${item.slug}`}>현재 문서 보기</Link>
          {' · '}
          <Link href={`/theme/${item.theme.slug}/item/${item.slug}/history`}>편집 이력</Link>
        </p>
      ) : (
        <ViewBeacon targetType="ITEM" targetId={item.id} />
      )}
      {!readOnly && stub.length > 0 ? (
        <p role="note" className="rounded-xl border border-border bg-bg-subtle p-3 text-sm text-fg-muted">
          이 문서는 토막 문서입니다: {stub.join(' · ')}.{' '}
          <Link href={`/theme/${item.theme.slug}/item/${item.slug}/edit`}>편집하기</Link>
          {' · '}
          <Link href="/contribute">기여할 거리</Link>
        </p>
      ) : null}
      <nav aria-label="경로" className="text-sm text-fg-muted">
        {item.theme.category ? (
          <Link href={`/themes?category=${encodeURIComponent(item.theme.category)}`}>{item.theme.category}</Link>
        ) : (
          <Link href="/themes">분류 갤러리</Link>
        )}{' '}
        / <Link href={`/theme/${item.theme.slug}`}>{item.theme.name}</Link> /{' '}
        <Link href={`/theme/${item.theme.slug}/${TIER_SLUGS[item.tier]}`}>{TIER_LABELS[item.tier]}</Link>
      </nav>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold">{item.name}</h1>
            <TierBadge tier={item.tier} />
            {protection.level !== 'NONE' && (
              <span className="chip bg-warn-bg text-warn-fg">{protectionLabel(protection.level)}</span>
            )}
          </div>
          {protection.level !== 'NONE' && (
            <p className="mt-1 text-sm text-fg-muted">
              {protection.reasons.map((r) => reasonText(r, protection.signals)).join(' · ')} ·{' '}
              <Link href="/how-ranking-works#protection">보호 규칙</Link>
            </p>
          )}
          <p className="mt-2 text-sm text-fg-muted">
            {item.priceKrw ? `${item.priceKrw.toLocaleString('ko-KR')}원 · ` : ''}
            리비전 {item.revision} · {item.createdBy ? `작성 ${personLabel(item.createdBy).text} · ` : ''}
            <Link href={`/theme/${item.theme.slug}/item/${item.slug}/history`}>
              편집 이력 {item._count.edits}
            </Link>{' '}
            ·{' '}
            <Link href={`/theme/${item.theme.slug}/item/${item.slug}/talk`}>
              토론 {item._count.comments}
            </Link>
          </p>
        </div>

        {readOnly ? null : (
        <div className="flex flex-col items-end gap-2">
          <VoteButtons
            itemId={item.id}
            initialUp={item.upCount}
            initialDown={item.downCount}
            initialMyVote={myVote?.type ?? null}
            disabled={item.theme.status !== 'ACTIVE'}
          />
          <div className="flex gap-2">
            <Link
              href={`/theme/${item.theme.slug}/item/${item.slug}/edit`}
              className="btn-ghost no-underline"
            >
              편집
            </Link>
            <ReportButton targetType="ITEM" targetId={item.id} />
          </div>
        </div>
        )}
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <article className="flex flex-col gap-6">
          {/* 한눈에 결론: 고르러 온 독자가 먼저 보는 칸(구매 판단형 구조, 2026-12-10) */}
          {item.recommendReason ? (
            <section aria-labelledby="verdict-h" className="rounded-xl border border-accent/30 bg-accent-soft p-5">
              <h2 id="verdict-h" className="mb-2 text-sm font-semibold text-accent-fg">한눈에 결론</h2>
              <div className="text-base text-fg">
                <WikiMarkdown source={item.recommendReason} ids={false} resolve={resolve} />
              </div>
            </section>
          ) : null}

          {toc.length >= 3 ? (
            <nav aria-label="목차" className="rounded-xl border border-border bg-bg-subtle p-4 text-sm">
              <p className="mb-2 font-semibold text-fg">목차</p>
              <ol className="flex flex-col gap-1">
                {toc.map((t) => (
                  <li key={t.id} className={t.depth === 3 ? 'pl-4' : ''}>
                    <a href={`#${t.id}`}>{t.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <Section title="설명">
            <WikiMarkdown source={sourceRefsToMarkdown(item.description, sources.length)} resolve={resolve} />
          </Section>

          {sources.length > 0 ? (
            <section aria-labelledby="sources-h">
              <h2 id="sources-h" className="mb-2 border-b border-border pb-1 text-lg font-bold">출처</h2>
              <ol className="flex list-decimal flex-col gap-1 pl-6 text-sm">
                {sources.map((s, i) => (
                  <li key={i} id={`src-${i + 1}`} className="min-w-0 break-words">
                    <span className="chip mr-2">{SOURCE_KIND_LABEL[s.kind]}</span>
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow ugc">{s.title}</a>
                    {s.accessedAt ? <span className="ml-2 text-xs text-fg-subtle">확인 {s.accessedAt}</span> : null}
                  </li>
                ))}
              </ol>
            </section>
          ) : !readOnly && showNoSourcesNotice(sources, item.description) ? (
            <p className="text-sm text-fg-muted">
              출처가 없습니다. <Link href={`/theme/${item.theme.slug}/item/${item.slug}/edit`}>편집</Link>에서 추가할 수 있습니다.
            </p>
          ) : null}

          {item.specSummary ? (
            <Section title="스펙 요약">
              <WikiMarkdown source={item.specSummary} ids={false} resolve={resolve} />
            </Section>
          ) : null}

          {backlinks.length > 0 ? (
            <Section title="이 문서를 가리키는 문서">
              <ul className="flex flex-col gap-1 text-sm">
                {backlinks.map((b) => (
                  <li key={`${b.theme.slug}/${b.slug}`}>
                    <Link href={`/theme/${b.theme.slug}/item/${b.slug}`}>{b.name}</Link>
                    <span className="ml-2 text-xs text-fg-subtle">{b.theme.name}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-fg-subtle">역링크 수는 점수·인기에 반영되지 않습니다.</p>
            </Section>
          ) : null}

          <AdSlot slot="item-bottom" />
        </article>

        <aside aria-label="문서 정보" className="order-first flex flex-col gap-4 lg:order-none">
          <div className="card flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <TierBadge tier={item.tier} />
              <h2 className="text-sm font-bold">{item.name}</h2>
            </div>
            {item.imageUrl ? (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-bg-subtle">
                <Image src={item.imageUrl} alt={item.name} fill className="object-contain" unoptimized />
              </div>
            ) : null}
            <dl className="flex flex-col gap-1 text-xs text-fg-muted">
              <Row label="가격대" value={TIER_LABELS[item.tier]} />
              <Row label="가격" value={item.priceKrw ? `${item.priceKrw.toLocaleString('ko-KR')}원` : '-'} />
              <Row label="참여자" value={`${breakdown.distinctVoters}명`} />
              <Row label="점수" value={breakdown.score.toFixed(1)} />
            </dl>
            <details className="text-xs text-fg-muted">
              <summary className="cursor-pointer font-semibold">점수 상세</summary>
              <dl className="mt-2 flex flex-col gap-1">
                <Row label="유효 찬성" value={breakdown.effectiveUp.toFixed(2)} />
                <Row label="유효 비추천" value={breakdown.effectiveDown.toFixed(2)} />
                <Row label="찬성 비율" value={`${(breakdown.upRatio * 100).toFixed(0)}%`} />
                <Row label="Wilson 하한" value={breakdown.wilsonLowerBound.toFixed(3)} />
                <Row label="참여 보정" value={breakdown.participationFactor.toFixed(3)} />
              </dl>
            </details>
            {info ? (
              <details className="text-xs text-fg-muted">
                <summary className="cursor-pointer font-semibold">문서 정보</summary>
                <dl className="mt-2 flex flex-col gap-1">
                  <Row label="만든 날" value={item.createdAt.toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' })} />
                  <Row label="만든 사람" value={personLabel(item.createdBy).text} />
                  <Row label="리비전" value={`${item.revision}`} />
                  <Row label="편집자" value={`${info.editorCount.toLocaleString('ko-KR')}명`} />
                  <Row label="역링크" value={`${info.backlinkCount.toLocaleString('ko-KR')}개`} />
                </dl>
                <p className="mt-2">역링크 수는 점수·인기에 반영되지 않습니다.</p>
              </details>
            ) : null}
            {links.length > 0 ? (
              <div>
                <h3 className="mb-1 text-xs font-bold">구매 링크</h3>
                <ul className="flex flex-wrap gap-2">
                  {links.map((link, i) => (
                    <li key={`${i}-${link.url}`}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow sponsored"
                        className="btn-ghost no-underline"
                      >
                        {link.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-fg-muted">
                  구매는 외부 사이트에서 이루어집니다. Lifipedia 는 결제를 취급하지 않습니다.
                </p>
              </div>
            ) : null}
            <p className="text-xs text-fg-muted">
              모든 문서는 공개된 동일한 식으로 계산됩니다. <Link href="/how-ranking-works">산정 방식</Link>
            </p>
          </div>

          <AdSlot slot="item-side" className="min-h-[250px]" />
        </aside>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 border-b border-border pb-1 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2">
      <dt className="shrink-0">{label}</dt>
      <dd className="min-w-0 text-right tabular-nums [overflow-wrap:anywhere]">{value}</dd>
    </div>
  );
}
