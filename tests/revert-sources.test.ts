import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/contribution', () => ({ recordEdit: vi.fn(), voidRevertedContributions: vi.fn() }));

import { applyRevert } from '@/lib/revert-service';

// W52 EGM M-1: 되돌리기가 Item.sources 도 리비전 값으로 복원하는지, 차단 URL 출처는 되살리지 않는지 고정한다.
const src = (url: string) => ({ title: '공식', url, kind: 'OFFICIAL', accessedAt: '2026-12-01' });
const base = { name: 'n', tier: 'MID', description: '본문입니다 0123456789', purchaseLinks: [] };

function run(current: unknown[], target: Record<string, unknown>) {
  const tx = {
    item: { updateMany: vi.fn().mockResolvedValue({ count: 1 }) },
    editHistory: { create: vi.fn().mockResolvedValue({ id: 'h3' }), findMany: vi.fn().mockResolvedValue([]) },
    theme: { update: vi.fn() },
    notification: { createMany: vi.fn() },
  };
  const item = { id: 'i1', revision: 2, theme: { id: 't1' }, ...base, sources: current };
  const result = applyRevert(tx as never, { item, toRevision: 1, targetSnapshot: target, editorId: 'u1', summary: 's' });
  return { tx, result };
}

describe('applyRevert 와 Item.sources', () => {
  it('리비전의 출처로 복원하고 변경 필드에 sources 가 든다', async () => {
    const old = [src('https://example.com/a')];
    const { tx, result } = run([], { ...base, sources: old });
    expect(await result).toEqual({ ok: true, revision: 3 });
    expect(tx.item.updateMany.mock.calls[0][0].data.sources).toEqual(old);
    expect(tx.editHistory.create.mock.calls[0][0].data.snapshot.sources).toEqual(old);
  });

  it('출처 키가 없던 옛 리비전으로 되돌리면 현재 출처는 [] 가 된다', async () => {
    const { tx, result } = run([src('https://example.com/a')], { ...base });
    expect(await result).toEqual({ ok: true, revision: 3 });
    expect(tx.item.updateMany.mock.calls[0][0].data.sources).toEqual([]);
  });

  it('출처만 다른 되돌리기도 "같아서 되돌릴 것 없음"이 아니다', async () => {
    const { result } = run([], { ...base, sources: [src('https://example.com/a')] });
    expect((await result).ok).toBe(true);
  });

  it('차단 도메인 출처가 든 리비전은 되살리지 않는다(422)', async () => {
    const { tx, result } = run([], { ...base, sources: [src('https://bit.ly/x')] });
    expect(await result).toMatchObject({ ok: false, status: 422 });
    expect(tx.item.updateMany).not.toHaveBeenCalled();
  });

  it('javascript: 출처가 든 리비전은 400', async () => {
    const { result } = run([], { ...base, sources: [src('javascript:alert(1)')] });
    expect(await result).toMatchObject({ ok: false, status: 400 });
  });
});
