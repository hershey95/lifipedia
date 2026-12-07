import { describe, expect, it } from 'vitest';
import { allowedOutcomes, JURY_RULES, penaltyStep, recomputeSuspension, shouldBanReporter, shouldOpenCase } from '@/lib/jury-rules';

const rep = (reporterId: string, weight = 1, accountAgeDays = 30) => ({ reporterId, weight, accountAgeDays });

describe('shouldOpenCase', () => {
  it('신고자 3명, 가중치 합 3.0 이면 연다', () => {
    expect(shouldOpenCase([rep('a'), rep('b'), rep('c')])).toBe(true);
  });
  it('신고자 2명이면 닫힘', () => {
    expect(shouldOpenCase([rep('a', 2), rep('b', 2)])).toBe(false);
  });
  it('가중치 합 2.9 이면 닫힘', () => {
    expect(shouldOpenCase([rep('a', 1), rep('b', 1), rep('c', 0.9)])).toBe(false);
  });
  it('같은 신고자는 한 번만 센다', () => {
    expect(shouldOpenCase([rep('a'), rep('a'), rep('b'), rep('b')])).toBe(false);
  });
  it('유한수가 아니거나 0 이하인 가중치는 합에 더하지 않는다', () => {
    for (const bad of [NaN, -1, Infinity]) {
      expect(shouldOpenCase([rep('a', 1.5), rep('b', 1.4), rep('c', bad)])).toBe(false);
      expect(shouldOpenCase([rep('a', 1.5), rep('b', 1.5), rep('c', bad)])).toBe(true);
    }
  });
  it('가입 7일 미만은 제외, 7일은 포함', () => {
    expect(shouldOpenCase([rep('a'), rep('b'), rep('c', 1, 6)])).toBe(false);
    expect(shouldOpenCase([rep('a'), rep('b'), rep('c', 1, JURY_RULES.REPORTER_MIN_ACCOUNT_DAYS)])).toBe(true);
  });
});

describe('penaltyStep', () => {
  it('prior 0..3 → 단계 1,2,3,3', () => {
    expect(penaltyStep(0)).toMatchObject({ step: 1, suspendDays: 0, rewardBan: 'CATEGORY' });
    expect(penaltyStep(1)).toMatchObject({ step: 2, suspendDays: 7, rewardBan: 'ALL' });
    expect(penaltyStep(2)).toMatchObject({ step: 3, suspendDays: 30, rewardBan: 'ALL' });
    expect(penaltyStep(3).step).toBe(3);
  });
});

describe('allowedOutcomes', () => {
  it('사용자·상황 갤러리는 삭제가 없다', () => {
    expect(allowedOutcomes('USER')).toEqual(['RESTORED', 'PENALIZED']);
    expect(allowedOutcomes('THEME')).toEqual(['RESTORED', 'PENALIZED']);
    expect(allowedOutcomes('ITEM')).toEqual(['RESTORED', 'REMOVED', 'PENALIZED']);
  });
});

describe('recomputeSuspension', () => {
  const now = new Date('2026-12-07T00:00:00Z');
  const day = (n: number) => new Date(now.getTime() + n * 86_400_000);
  it('해제된 제재는 빼고 가장 늦은 만료', () => {
    const rows = [
      { suspendedUntil: day(7), liftedAt: null },
      { suspendedUntil: day(30), liftedAt: now },
      { suspendedUntil: null, liftedAt: null },
    ];
    expect(recomputeSuspension(rows, now)).toEqual(day(7));
  });
  it('모두 지났으면 null', () => {
    expect(recomputeSuspension([{ suspendedUntil: day(-1), liftedAt: null }], now)).toBeNull();
  });
});

describe('shouldBanReporter', () => {
  it('구제 2건은 false, 3건은 true', () => {
    expect(shouldBanReporter(2)).toBe(false);
    expect(shouldBanReporter(3)).toBe(true);
  });
});
