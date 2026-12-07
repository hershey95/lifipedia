/**
 * 신고·배심 규칙 순수 함수 (plan-reward-jury.md 6.1~6.4). prisma 를 import 하지 않는다.
 * 1a(운영자 판정)가 부르는 것만 둔다. 자격·추첨·집계는 1b.
 */
export type CaseStatus = 'JURY' | 'OPERATOR' | 'APPEAL_WAITING' | 'RESOLVED';
/** `EXPIRED` 는 cron 만 쓴다(기한 초과 구제). 허위 신고로 세지 않으려고 `RESTORED` 와 나눈다. */
export type Outcome = 'RESTORED' | 'REMOVED' | 'PENALIZED' | 'EXPIRED';

export const JURY_RULES = {
  BLIND_MIN_REPORTERS: 3,
  BLIND_MIN_WEIGHT: 3.0,
  REPORTER_MIN_ACCOUNT_DAYS: 7,
  PENALTY_WINDOW_DAYS: 90,
  FALSE_REPORT_LIMIT: 3,
  FALSE_REPORT_WINDOW_DAYS: 30,
  REPORT_BAN_DAYS: 14,
  CASE_DEADLINE_HOURS: 72,
  /** 사건 개설에 세는 신고의 기간 창(plan 6.1.1 의 기준 미달 30일). */
  REPORT_WINDOW_DAYS: 30,
} as const;

export type ReportSignal = { reporterId: string; weight: number; accountAgeDays: number };

/** 블라인드·사건 개설 기준: 가입 7일 이상, 같은 신고자는 한 번, 3명 이상, 가중치 합 3.0 이상. */
export function shouldOpenCase(reports: ReportSignal[]): boolean {
  const byReporter = new Map<string, number>();
  for (const r of reports) {
    if (r.accountAgeDays < JURY_RULES.REPORTER_MIN_ACCOUNT_DAYS) continue;
    const weight = Number.isFinite(r.weight) && r.weight > 0 ? r.weight : 0;
    if (!byReporter.has(r.reporterId)) byReporter.set(r.reporterId, weight);
  }
  const total = [...byReporter.values()].reduce((a, b) => a + b, 0);
  // 부동소수 오차(0.1 씩 더하기)로 3.0 이 2.9999… 가 되지 않게 반올림한다.
  return byReporter.size >= JURY_RULES.BLIND_MIN_REPORTERS && Math.round(total * 1e6) >= JURY_RULES.BLIND_MIN_WEIGHT * 1e6;
}

/** `prior` = 이번 사건을 뺀 90일 안 확정 페널티 수. */
export function penaltyStep(prior: number): { step: 1 | 2 | 3; suspendDays: 0 | 7 | 30; rewardBan: 'CATEGORY' | 'ALL' } {
  const step = Math.min(Math.max(prior, 0) + 1, 3) as 1 | 2 | 3;
  if (step === 1) return { step, suspendDays: 0, rewardBan: 'CATEGORY' };
  if (step === 2) return { step, suspendDays: 7, rewardBan: 'ALL' };
  return { step, suspendDays: 30, rewardBan: 'ALL' };
}

/** 운영자가 고를 수 있는 결과. 사용자·상황 갤러리에는 지울 내용이 없다(plan 6.1). */
export function allowedOutcomes(targetType: string): Outcome[] {
  return targetType === 'USER' || targetType === 'THEME' ? ['RESTORED', 'PENALIZED'] : ['RESTORED', 'REMOVED', 'PENALIZED'];
}

/** 해제되지 않은 제재 가운데 아직 남은 가장 늦은 정지 만료. */
export function recomputeSuspension(sanctions: { suspendedUntil: Date | null; liftedAt: Date | null }[], now: Date): Date | null {
  const left = sanctions.flatMap((s) => (!s.liftedAt && s.suspendedUntil && s.suspendedUntil > now ? [s.suspendedUntil.getTime()] : []));
  return left.length ? new Date(Math.max(...left)) : null;
}

/** `restored` = 30일 안에 구제로 끝난 신고 수(이번 것 포함). */
export function shouldBanReporter(restored: number): boolean {
  return restored >= JURY_RULES.FALSE_REPORT_LIMIT;
}
