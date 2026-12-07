import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma } from '@/lib/db';
import { JURY_RULES, penaltyStep } from '@/lib/jury-rules';
import { outcomeLabel, TARGET_LABEL } from '@/lib/moderation-labels';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: '공개 기록' };

const PAGE = 50;
const ACTION: Record<string, string> = { CASE_OPENED: '사건 접수', CASE_RESOLVED: '판정', TAKEDOWN: '법적 임시조치' };
const fmt = (d: Date) => d.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'short', timeStyle: 'short' });

type Detail = { outcome?: string; note?: string; reporters?: number; applied?: boolean };
type Row = { targetType: string; targetId: string };

/** 아직 보이는 대상만 링크한다. 지워진 대상과 사용자는 id 만 보인다. */
async function targetLinks(rows: Row[]) {
  const ids = (type: string) => rows.filter((r) => r.targetType === type).map((r) => r.targetId);
  const live = (type: string) => ({ id: { in: ids(type) }, isRemoved: false });
  const theme = { select: { slug: true } };
  const [items, posts, replies, talks, themes] = await Promise.all([
    prisma.item.findMany({ where: live('ITEM'), select: { id: true, slug: true, theme } }),
    prisma.post.findMany({ where: live('POST'), select: { id: true, theme } }),
    prisma.postComment.findMany({ where: live('POST_COMMENT'), select: { id: true, post: { select: { id: true, theme } } } }),
    prisma.talkComment.findMany({ where: live('COMMENT'), select: { id: true, item: { select: { slug: true, theme } } } }),
    prisma.theme.findMany({ where: { id: { in: ids('THEME') } }, select: { id: true, slug: true } }),
  ]);
  return new Map<string, string>([
    ...items.map((i) => [i.id, `/theme/${i.theme.slug}/item/${i.slug}`] as const),
    ...posts.map((p) => [p.id, `/theme/${p.theme.slug}/post/${p.id}`] as const),
    ...replies.map((c) => [c.id, `/theme/${c.post.theme.slug}/post/${c.post.id}`] as const),
    ...talks.map((c) => [c.id, `/theme/${c.item.theme.slug}/item/${c.item.slug}/talk#c-${c.id}`] as const),
    ...themes.map((t) => [t.id, `/theme/${t.slug}`] as const),
  ]);
}

export default async function ModerationLogPage({ searchParams }: { searchParams: Promise<{ cursor?: string }> }) {
  const { cursor } = await searchParams;
  const found = await prisma.auditLog.findMany({
    orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    take: PAGE + 1,
    ...(typeof cursor === 'string' && cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
  });
  const rows = found.slice(0, PAGE);
  const links = await targetLinks(rows);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-fg">공개 기록</h1>
      <p className="text-sm text-fg-muted">
        가입 {JURY_RULES.REPORTER_MIN_ACCOUNT_DAYS}일 이상인 서로 다른 신고자 {JURY_RULES.BLIND_MIN_REPORTERS}명 이상, 가중치 합{' '}
        {JURY_RULES.BLIND_MIN_WEIGHT.toFixed(1)} 이상이면 사건이 접수됩니다. 지금은 배심원이 모이기 전이라 운영자가 판정하며,{' '}
        {JURY_RULES.CASE_DEADLINE_HOURS}시간 안에 판정하지 못하면 구제합니다. 페널티는 {JURY_RULES.PENALTY_WINDOW_DAYS}일 안 횟수에 따라 계정 정지
        없음, {penaltyStep(1).suspendDays}일, {penaltyStep(2).suspendDays}일입니다. {JURY_RULES.FALSE_REPORT_WINDOW_DAYS}일 안에 신고가{' '}
        {JURY_RULES.FALSE_REPORT_LIMIT}번 구제로 끝나면 {JURY_RULES.REPORT_BAN_DAYS}일 동안 신고할 수 없습니다. 신고자는 공개하지 않습니다.
      </p>
      {rows.length === 0 ? (
        <p className="text-sm text-fg-muted">아직 기록이 없습니다.</p>
      ) : (
        <ul aria-label="공개 기록 목록" className="flex flex-col divide-y divide-border rounded-xl border border-border">
          {rows.map((r) => {
            const d = (r.detail ?? {}) as Detail;
            const href = links.get(r.targetId);
            const target = `${TARGET_LABEL[r.targetType] ?? r.targetType} ${r.targetId}`;
            return (
              <li key={r.id} className="flex min-w-0 flex-col gap-1 break-words px-4 py-3 text-sm">
                <p className="flex flex-wrap gap-x-3 gap-y-1">
                  <strong>{ACTION[r.action] ?? r.action}</strong>
                  <span>{r.actor === 'OPERATOR' ? '운영자' : '규칙'}</span>
                  <span className="min-w-0 break-all">{href ? <Link href={href}>{target}</Link> : target}</span>
                </p>
                {d.outcome ? (
                  <p>
                    결과: {outcomeLabel(r.targetType, d.outcome)}
                    {d.applied === false ? ' (내용은 바꾸지 못함)' : ''}
                  </p>
                ) : null}
                {d.reporters ? <p>신고자 {d.reporters}명</p> : null}
                {d.note ? <p className="break-words">사유: {d.note}</p> : null}
                <time className="text-xs text-fg-muted" dateTime={r.createdAt.toISOString()}>{fmt(r.createdAt)}</time>
              </li>
            );
          })}
        </ul>
      )}
      {found.length > PAGE ? (
        <Link href={`/moderation-log?cursor=${encodeURIComponent(rows[rows.length - 1].id)}`} className="text-sm">
          이전 기록 더 보기
        </Link>
      ) : null}
    </div>
  );
}
