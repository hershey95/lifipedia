import { beforeEach, describe, expect, it, vi } from 'vitest';

/** 과거 기간 스냅샷은 이미 있으면 덮어쓰지 않는다(force 로만). ref-backend 병합 후 재생성 가드. */
const { db, rank } = vi.hoisted(() => ({
  db: {
    theme: { findMany: vi.fn() },
    rankingSnapshot: { count: vi.fn(), upsert: vi.fn() },
  },
  rank: { rankTier: vi.fn() },
}));
vi.mock('@/lib/db', () => ({ prisma: db }));
vi.mock('@/lib/scoring-service', () => ({ rankTier: rank.rankTier }));

import { generateSnapshots } from '@/lib/snapshot';

const entry = { rank: 1, item: { id: 'i1' }, breakdown: { effectiveTotal: 5, score: 1, isProvisional: false } };

beforeEach(() => {
  vi.clearAllMocks();
  db.theme.findMany.mockResolvedValue([{ id: 't1' }]);
  rank.rankTier.mockResolvedValue([entry]);
});

describe('generateSnapshots 과거 기간 가드', () => {
  it('끝난 기간에 행이 이미 있으면 건너뛴다', async () => {
    db.rankingSnapshot.count.mockResolvedValue(3);
    const r = await generateSnapshots({ periodType: 'MONTHLY', periodKey: '2020-01' });
    expect(r.skipped).toBe(true);
    expect(r.rowsWritten).toBe(0);
    expect(db.rankingSnapshot.upsert).not.toHaveBeenCalled();
  });
  it('force 면 덮어쓴다', async () => {
    db.rankingSnapshot.count.mockResolvedValue(3);
    const r = await generateSnapshots({ periodType: 'MONTHLY', periodKey: '2020-01', force: true });
    expect(r.skipped).toBe(false);
    expect(db.rankingSnapshot.upsert).toHaveBeenCalled();
  });
  it('끝난 기간을 force 로 덮어쓰면 기존 행 수를 구조화 로그로 남긴다', async () => {
    db.rankingSnapshot.count.mockResolvedValue(3);
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    await generateSnapshots({ periodType: 'MONTHLY', periodKey: '2020-01', force: true });
    expect(info).toHaveBeenCalledWith(expect.stringContaining('"event":"snapshot.force_overwrite"'));
    expect(info.mock.calls[0][0]).toContain('"existing":3');
    info.mockRestore();
  });
  it('끝난 기간이어도 행이 없으면 만든다', async () => {
    db.rankingSnapshot.count.mockResolvedValue(0);
    const r = await generateSnapshots({ periodType: 'YEARLY', periodKey: '2020' });
    expect(r.skipped).toBe(false);
    expect(r.rowsWritten).toBeGreaterThan(0);
  });
  it('아직 안 끝난 기간은 가드 없이 갱신한다', async () => {
    db.rankingSnapshot.count.mockResolvedValue(3);
    const r = await generateSnapshots({ periodType: 'YEARLY', periodKey: '2999' });
    expect(r.skipped).toBe(false);
    expect(db.rankingSnapshot.upsert).toHaveBeenCalled();
  });
});
