import type { Prisma, ReportTargetType } from '@prisma/client';
import { JURY_RULES, shouldOpenCase } from './jury-rules';
import { hasOperator } from './operator';
import { voteWeightFor } from './trust';

type Target = { targetType: ReportTargetType; targetId: string };

/** 블라인드 가능한 대상(글·댓글)의 `blindedAt` 을 바꾼다. 문서·사용자·갤러리는 블라인드가 없다(U11). */
export async function setBlinded(tx: Prisma.TransactionClient, { targetType, targetId }: Target, at: Date | null) {
  const args = { where: { id: targetId, blindedAt: at ? null : { not: null } }, data: { blindedAt: at } };
  if (targetType === 'POST') await tx.post.updateMany(args);
  else if (targetType === 'POST_COMMENT') await tx.postComment.updateMany(args);
  else if (targetType === 'COMMENT') await tx.talkComment.updateMany(args);
}

/**
 * 신고가 기준에 도달하면 사건을 연다(plan 6.1.1·6.2). 신고를 만든 트랜잭션 안에서 부른다.
 * ponytail: 열린 사건 유일성은 DB 제약이 아니라 SQLite 의 쓰기 직렬화(신고 insert 가 먼저)에 기댄다. DB 를 바꾸면 부분 유니크 인덱스.
 */
export async function openCaseIfNeeded(tx: Prisma.TransactionClient, target: Target, now = new Date()) {
  const unassigned = { ...target, status: 'OPEN' as const, caseId: null };
  const open = await tx.moderationCase.findFirst({ where: { ...target, status: { not: 'RESOLVED' } }, select: { id: true } });
  if (open) {
    await tx.report.updateMany({ where: unassigned, data: { caseId: open.id } });
    return;
  }

  const since = new Date(now.getTime() - JURY_RULES.REPORT_WINDOW_DAYS * 86_400_000);
  const reports = await tx.report.findMany({
    where: { ...unassigned, createdAt: { gte: since } },
    orderBy: { createdAt: 'desc' },
    select: { id: true, reporterId: true, revisionId: true, reporter: { select: { trustScore: true, createdAt: true } } },
  });
  // 이미 이 대상의 사건에 쓰인 신고자는 다시 세지 않는다. 같은 사람들이 만료·구제 뒤 반복 신고해 계속 가리지 못하게.
  const used = await tx.report.findMany({
    where: { ...target, caseId: { not: null }, createdAt: { gte: since } },
    select: { reporterId: true },
  });
  const spent = new Set(used.map((r) => r.reporterId));
  const signals = reports.flatMap((r) =>
    r.reporterId && r.reporter && !spent.has(r.reporterId)
      ? [{
          reporterId: r.reporterId,
          weight: voteWeightFor({ trustScore: r.reporter.trustScore, accountCreatedAt: r.reporter.createdAt, now }),
          accountAgeDays: (now.getTime() - r.reporter.createdAt.getTime()) / 86_400_000,
        }]
      : [],
  );
  if (!shouldOpenCase(signals)) return;

  const opened = await tx.moderationCase.create({
    data: {
      ...target,
      revisionId: target.targetType === 'ITEM' ? (reports[0]?.revisionId ?? null) : null,
      status: 'OPERATOR',
      deadlineAt: new Date(now.getTime() + JURY_RULES.CASE_DEADLINE_HOURS * 3_600_000),
    },
  });
  await tx.report.updateMany({ where: { id: { in: reports.map((r) => r.id) } }, data: { caseId: opened.id } });
  // 판정할 사람이 없으면 가리지 않는다(가리기만 하고 72시간 뒤 풀리는 남용 창을 만들지 않는다).
  if (hasOperator()) await setBlinded(tx, target, now);
  // 사용자 신고는 판정 전에 공개하지 않는다(낙인 방지).
  if (target.targetType !== 'USER') {
    await tx.auditLog.create({
      data: {
        actor: 'RULE',
        action: 'CASE_OPENED',
        ...target,
        detail: { caseId: opened.id, reporters: new Set(signals.map((s) => s.reporterId)).size },
      },
    });
  }
}
