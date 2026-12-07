import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { currentUser } from '@/lib/auth';
import { allowedOutcomes } from '@/lib/jury-rules';
import { outcomeLabel, TARGET_LABEL } from '@/lib/moderation-labels';
import { listOpenCases } from '@/lib/moderation-service';
import { isOperator } from '@/lib/operator';
import { CaseResolveForm } from '@/components/CaseResolveForm';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: '판정 대기', robots: { index: false } };

const fmt = (d: Date) => d.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'short', timeStyle: 'short' });

export default async function AdminCasesPage() {
  const me = await currentUser();
  if (!isOperator(me?.id)) notFound();
  const cases = await listOpenCases(prisma);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-fg">판정 대기</h1>
      <p className="text-sm text-fg-muted">기한 안에 판정하지 않으면 구제됩니다. 규칙 위반 여부만 판단합니다.</p>
      {cases.length === 0 ? <p className="text-sm text-fg-muted">대기 중인 사건이 없습니다.</p> : null}
      <ul className="flex flex-col gap-4">
        {cases.map((c) => (
          <li key={c.id} className="card flex min-w-0 flex-col gap-2 break-words">
            <h2 className="text-base font-semibold">
              {TARGET_LABEL[c.targetType]}
              {c.revisionId ? ` r${c.revisionId}` : ''} · 신고 {c.reportCount}건
            </h2>
            <p className="text-xs text-fg-muted">
              사유 {c.reasons.join(', ')} · 기한 {fmt(c.deadlineAt)} · 사건 {c.id}
            </p>
            <p className="whitespace-pre-wrap rounded-lg border border-border p-3 text-sm">{c.excerpt}</p>
            {c.details.length ? (
              <ul className="list-disc pl-5 text-sm text-fg-muted">
                {c.details.slice(0, 5).map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            ) : null}
            <CaseResolveForm
              caseId={c.id}
              choices={allowedOutcomes(c.targetType).map((o) => ({ value: o, label: outcomeLabel(c.targetType, o) }))}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
