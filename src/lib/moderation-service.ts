import type { Prisma, ReportTargetType } from '@prisma/client';
import { recomputeTrust } from './contribution';
import { allowedOutcomes, JURY_RULES, penaltyStep, recomputeSuspension, shouldBanReporter, shouldOpenCase, type Outcome } from './jury-rules';
import { notificationsFor } from './notify';
import { hasOperator } from './operator';
import { applyRevert } from './revert-service';
import { voteWeightFor } from './trust';

type Target = { targetType: ReportTargetType; targetId: string };

/** 블라인드 가능한 대상(글·댓글)의 `blindedAt` 을 바꾼다. 문서·사용자·갤러리는 블라인드가 없다(U11). */
export async function setBlinded(tx: Prisma.TransactionClient, { targetType, targetId }: Target, at: Date | null) {
  const args = { where: { id: targetId, blindedAt: at ? null : { not: null } }, data: { blindedAt: at } };
  if (targetType === 'POST') await tx.post.updateMany(args);
  else if (targetType === 'POST_COMMENT') await tx.postComment.updateMany(args);
  else if (targetType === 'COMMENT') await tx.talkComment.updateMany(args);
}

const DAY = 86_400_000;

/** 대상의 작성자·분류와, 문서면 신고된 리비전까지 읽는다. 대상이 사라졌으면 null 필드. */
async function loadTarget(tx: Prisma.TransactionClient, c: Target & { revisionId: number | null }) {
  const id = c.targetId;
  const none = { authorId: null, categoryId: null, item: null, edit: null };
  switch (c.targetType) {
    case 'POST': {
      const p = await tx.post.findUnique({ where: { id }, select: { authorId: true, themeId: true } });
      return { ...none, authorId: p?.authorId ?? null, categoryId: p?.themeId ?? null };
    }
    case 'POST_COMMENT': {
      const p = await tx.postComment.findUnique({ where: { id }, select: { authorId: true, post: { select: { themeId: true } } } });
      return { ...none, authorId: p?.authorId ?? null, categoryId: p?.post.themeId ?? null };
    }
    case 'COMMENT': {
      const p = await tx.talkComment.findUnique({ where: { id }, select: { authorId: true, item: { select: { themeId: true } } } });
      return { ...none, authorId: p?.authorId ?? null, categoryId: p?.item.themeId ?? null };
    }
    case 'THEME': {
      const t = await tx.theme.findUnique({ where: { id }, select: { proposerId: true } });
      return { ...none, authorId: t?.proposerId ?? null };
    }
    case 'USER': {
      const u = await tx.user.findUnique({ where: { id }, select: { id: true } });
      return { ...none, authorId: u?.id ?? null };
    }
    case 'ITEM': {
      const item = await tx.item.findUnique({ where: { id }, include: { theme: { select: { id: true } } } });
      if (!item || c.revisionId === null) return { ...none, item };
      const edit = await tx.editHistory.findUnique({
        where: { itemId_revision: { itemId: id, revision: c.revisionId } },
        select: { id: true, editorId: true },
      });
      const authorId = c.revisionId === 1 ? item.createdById : (edit?.editorId ?? null);
      return { authorId, categoryId: item.themeId, item, edit };
    }
  }
}

type Loaded = Awaited<ReturnType<typeof loadTarget>>;

/** 판정으로 그 편집의 기여만 무효화한다(내용은 그대로). `voidedByEditId` 가 없어 이후 되돌리기가 되살리지 않는다. */
async function voidEdit(tx: Prisma.TransactionClient, editId: string) {
  const events = await tx.contributionEvent.findMany({ where: { editId, voidedAt: null }, select: { id: true, userId: true } });
  if (!events.length) return;
  await tx.contributionEvent.updateMany({ where: { id: { in: events.map((e) => e.id) } }, data: { voidedAt: new Date() } });
  for (const userId of new Set(events.map((e) => e.userId))) await recomputeTrust(tx, userId);
}

/** 삭제·페널티의 내용 효과. 반환은 공개 기록에 싣는 적용 여부. */
async function removeContent(
  tx: Prisma.TransactionClient,
  c: Target & { id: string; revisionId: number | null },
  t: Loaded,
): Promise<{ applied?: boolean; reason?: string }> {
  const args = { where: { id: c.targetId }, data: { isRemoved: true } };
  if (c.targetType === 'POST') await tx.post.updateMany(args);
  else if (c.targetType === 'POST_COMMENT') await tx.postComment.updateMany(args);
  else if (c.targetType === 'COMMENT') await tx.talkComment.updateMany(args);
  else if (c.targetType !== 'ITEM') return {};
  if (c.targetType !== 'ITEM') return { applied: true };

  const { item, edit } = t;
  const rev = c.revisionId;
  if (!item || rev === null) return { applied: false, reason: '대상 리비전 없음' };
  if (rev === 1 && item.revision === 1) {
    await tx.item.update({ where: { id: item.id }, data: { isRemoved: true } });
    if (edit) await voidEdit(tx, edit.id);
    return { applied: true };
  }
  // 최신 리비전일 때만 내용을 되돌린다. 중간 리비전을 되돌리면 뒤의 편집까지 지워진다(plan 14절).
  let reason = '신고 뒤에 편집이 있어 내용은 그대로';
  if (rev === item.revision) {
    const prev = await tx.editHistory.findUnique({
      where: { itemId_revision: { itemId: item.id, revision: rev - 1 } },
      select: { snapshot: true },
    });
    const result = prev
      ? await applyRevert(tx, {
          item,
          toRevision: rev - 1,
          targetSnapshot: prev.snapshot,
          editorId: null,
          summary: `판정 #${c.id}: r${rev - 1}로 되돌림`,
          caseId: c.id,
        })
      : null;
    if (result?.ok) return { applied: true };
    reason = result ? result.error : '직전 리비전 없음';
  }
  if (edit) await voidEdit(tx, edit.id);
  return { applied: false, reason };
}

async function penalize(tx: Prisma.TransactionClient, caseId: string, userId: string, categoryId: string | null, now: Date) {
  const prior = await tx.sanction.count({
    where: { userId, kind: 'PENALTY', liftedAt: null, createdAt: { gte: new Date(now.getTime() - JURY_RULES.PENALTY_WINDOW_DAYS * DAY) } },
  });
  const p = penaltyStep(prior);
  await tx.sanction.create({
    data: {
      userId,
      caseId,
      kind: 'PENALTY',
      step: p.step,
      suspendedUntil: p.suspendDays ? new Date(now.getTime() + p.suspendDays * DAY) : null,
      rewardBanPeriod: new Date(now.getTime() + 9 * 3_600_000).toISOString().slice(0, 7), // KST
      rewardBanCategoryId: p.rewardBan === 'CATEGORY' ? categoryId : null,
    },
  });
  const all = await tx.sanction.findMany({ where: { userId, liftedAt: null }, select: { suspendedUntil: true, liftedAt: true } });
  const until = recomputeSuspension(all, now);
  // 이미 더 긴 정지가 있으면 줄이지 않는다.
  if (until) {
    await tx.user.updateMany({
      where: { id: userId, OR: [{ suspendedUntil: null }, { suspendedUntil: { lt: until } }] },
      data: { suspendedUntil: until, suspensionReason: '신고 판정 페널티' },
    });
  }
}

/** 구제로 확정된 사건의 신고자들: 30일 안 3번째면 신고 권한 정지. 기한 초과(EXPIRED)는 세지 않는다. */
async function banFalseReporters(tx: Prisma.TransactionClient, caseId: string, reporterIds: string[], now: Date) {
  for (const reporterId of reporterIds) {
    const mine = await tx.report.findMany({ where: { reporterId, caseId: { not: null } }, select: { caseId: true } });
    const restored = await tx.moderationCase.count({
      where: {
        id: { in: mine.map((r) => r.caseId!) },
        outcome: 'RESTORED',
        resolvedAt: { gte: new Date(now.getTime() - JURY_RULES.FALSE_REPORT_WINDOW_DAYS * DAY) },
      },
    });
    if (!shouldBanReporter(restored)) continue;
    const active = await tx.sanction.findFirst({
      where: { userId: reporterId, kind: 'REPORT_BAN', liftedAt: null, createdAt: { gte: new Date(now.getTime() - JURY_RULES.REPORT_BAN_DAYS * DAY) } },
      select: { id: true },
    });
    if (!active) await tx.sanction.create({ data: { userId: reporterId, caseId, kind: 'REPORT_BAN', step: 1 } });
  }
}

export type ResolveResult = { ok: true } | { ok: false; status: 400 | 403 | 404 | 409; error: string };

/**
 * 사건을 닫고 효과를 적용한다. 운영자 판정과 기한 처리(cron)가 같이 쓴다. 트랜잭션 안에서 부른다.
 * 운영자 판별은 호출자 몫이다.
 */
export async function resolveCase(
  tx: Prisma.TransactionClient,
  caseId: string,
  d: { outcome: 'EXPIRED' } | { outcome: Exclude<Outcome, 'EXPIRED'>; note: string; operatorId: string },
  now = new Date(),
): Promise<ResolveResult> {
  const c = await tx.moderationCase.findUnique({ where: { id: caseId } });
  if (!c) return { ok: false, status: 404, error: '사건을 찾을 수 없습니다.' };
  const attached = await tx.report.findMany({ where: { caseId }, select: { reporterId: true } });
  const reporterIds = [...new Set(attached.flatMap((r) => (r.reporterId ? [r.reporterId] : [])))];
  const t = await loadTarget(tx, c);
  if (d.outcome !== 'EXPIRED') {
    if (!allowedOutcomes(c.targetType).includes(d.outcome)) return { ok: false, status: 400, error: '이 대상에 쓸 수 없는 결과입니다.' };
    if (t.authorId === d.operatorId || reporterIds.includes(d.operatorId)) {
      return { ok: false, status: 403, error: '본인이 작성했거나 신고한 사건은 판정할 수 없습니다.' };
    }
  }
  const note = d.outcome === 'EXPIRED' ? null : d.note;
  // 상태가 OPERATOR 인 것을 한 번만 닫는다. 첫 쓰기라 이후의 제재 계산도 직렬화된다.
  const { count } = await tx.moderationCase.updateMany({
    where: { id: caseId, status: 'OPERATOR' },
    data: { status: 'RESOLVED', outcome: d.outcome, operatorNote: note, resolvedAt: now },
  });
  if (count !== 1) return { ok: false, status: 409, error: '이미 판정이 끝난 사건입니다.' };

  const restored = d.outcome === 'RESTORED' || d.outcome === 'EXPIRED';
  await tx.report.updateMany({ where: { caseId }, data: { status: restored ? 'DISMISSED' : 'ACTIONED' } });
  // 법적 임시조치된 대상은 판정이 풀지 않는다.
  const takenDown = await tx.auditLog.findFirst({
    where: { targetType: c.targetType, targetId: c.targetId, action: 'TAKEDOWN' },
    select: { id: true },
  });
  if (!takenDown) await setBlinded(tx, c, null);

  const effect = restored ? {} : await removeContent(tx, c, t);
  if (d.outcome === 'PENALIZED' && t.authorId) await penalize(tx, caseId, t.authorId, t.categoryId, now);
  if (d.outcome === 'RESTORED') await banFalseReporters(tx, caseId, reporterIds, now);

  await tx.auditLog.create({
    data: {
      actor: d.outcome === 'EXPIRED' ? 'RULE' : 'OPERATOR',
      action: 'CASE_RESOLVED',
      targetType: c.targetType,
      targetId: c.targetId,
      detail: { caseId, outcome: d.outcome, ...(note ? { note } : {}), ...effect },
    },
  });
  if (d.outcome !== 'EXPIRED') {
    const rows = notificationsFor({ kind: 'CASE_RESOLVED', recipientId: t.authorId, itemId: t.item?.id ?? null, refId: caseId });
    if (rows.length) await tx.notification.createMany({ data: rows });
  }
  return { ok: true };
}

/** 운영자 화면·API 의 대기 사건. 블라인드된 글도 운영자에게는 원문을 보여 준다. */
export async function listOpenCases(db: Prisma.TransactionClient) {
  const cases = await db.moderationCase.findMany({
    where: { status: 'OPERATOR' },
    orderBy: { deadlineAt: 'asc' },
    take: 100,
    select: { id: true, targetType: true, targetId: true, revisionId: true, openedAt: true, deadlineAt: true },
  });
  return Promise.all(
    cases.map(async (c) => {
      const reports = await db.report.findMany({ where: { caseId: c.id }, select: { reason: true, detail: true } });
      return {
        ...c,
        reportCount: reports.length,
        reasons: [...new Set(reports.map((r) => r.reason))],
        details: reports.flatMap((r) => (r.detail ? [r.detail] : [])),
        excerpt: ((await targetText(db, c)) ?? '(대상 없음)').slice(0, 200),
      };
    }),
  );
}

/** 대상의 원문 요약. 대상이 없으면 null. */
async function targetText(db: Prisma.TransactionClient, { targetType, targetId: id }: Target): Promise<string | null> {
  if (targetType === 'POST') {
    const p = await db.post.findUnique({ where: { id }, select: { title: true, body: true } });
    return p ? `${p.title}\n${p.body}` : null;
  }
  if (targetType === 'POST_COMMENT') return (await db.postComment.findUnique({ where: { id }, select: { body: true } }))?.body ?? null;
  if (targetType === 'COMMENT') return (await db.talkComment.findUnique({ where: { id }, select: { body: true } }))?.body ?? null;
  if (targetType === 'ITEM') {
    const i = await db.item.findUnique({ where: { id }, select: { name: true, description: true } });
    return i ? `${i.name}\n${i.description}` : null;
  }
  if (targetType === 'THEME') return (await db.theme.findUnique({ where: { id }, select: { name: true } }))?.name ?? null;
  const u = await db.user.findUnique({ where: { id }, select: { name: true } });
  return u ? (u.name ?? '(이름 없음)') : null;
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
  // 지어낸 targetId 가 운영자 대기열·공개 기록에 실리지 않게.
  if ((await targetText(tx, target)) === null) return;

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
