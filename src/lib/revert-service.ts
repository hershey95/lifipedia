import type { Prisma } from '@prisma/client';
import { httpUrl } from './api';
import { recordEdit, voidRevertedContributions } from './contribution';
import { checkEdit } from './edit-filter';
import { notificationsFor } from './notify';
import { buildDiff, changedFields, diffDelta, snapshotHash, toSnapshot, type ItemSnapshot } from './wiki';

type Rejection = { ok: false; status: 400 | 422; error: string; block?: string[] };
export type RevertResult = { ok: true; revision: number } | Rejection;

/** 되돌릴 수 있는 내용인지 검사한다. 쓰기 없음. */
export function checkRestore(item: Record<string, unknown>, targetSnapshot: unknown) {
  const current = toSnapshot(item);
  const restored = toSnapshot(targetSnapshot as ItemSnapshot);
  const no = (status: 400 | 422, error: string, block?: string[]): Rejection => ({ ok: false, status, error, block });
  // 구 리비전이 느슨한 스키마 시절의 값(javascript: 등)을 담고 있을 수 있어 현재 규칙으로 다시 검증한다.
  const r = restored as unknown as { imageUrl?: string | null; purchaseLinks?: { url: string }[] | null };
  const urls = [r.imageUrl, ...(r.purchaseLinks ?? []).map((l) => l.url)].filter((u): u is string => !!u);
  if (!urls.every((u) => httpUrl.safeParse(u).success)) {
    return no(400, '복원할 스냅샷에 허용되지 않는 링크가 있어 되돌릴 수 없습니다. 직접 편집해 주세요.');
  }
  // 되살아나는 차단 URL 만 막는다. confirm 은 보지 않는다(반달 복구가 막히면 안 된다).
  const { block } = checkEdit(current, restored);
  if (block.length) return no(422, 'blocked', block);
  const fields = changedFields(current, restored);
  if (fields.length === 0) return no(400, '현재 내용과 같아 되돌릴 것이 없습니다.');
  return { ok: true as const, current, restored, fields };
}

/**
 * 문서를 `toRevision` 의 내용으로 되돌리는 새 리비전을 만든다. 되돌리기 라우트와 신고 판정이 같이 쓴다.
 * 권한 검사(로그인·기여·한도·보호·baseRevision)는 호출자 몫이고, 내용 검사는 두 경로가 똑같이 거친다.
 * `editorId` null = 판정이 실행한 되돌리기(기여 적립 없음).
 */
export async function applyRevert(
  tx: Prisma.TransactionClient,
  p: {
    item: Record<string, unknown> & { id: string; revision: number; theme: { id: string } };
    toRevision: number;
    targetSnapshot: unknown;
    editorId: string | null;
    summary: string;
    caseId?: string;
  },
): Promise<RevertResult> {
  const { item, toRevision, editorId } = p;
  const itemId = item.id;
  const checked = checkRestore(item, p.targetSnapshot);
  if (!checked.ok) return checked;
  const { current, restored, fields } = checked;

  const nextRevision = item.revision + 1;
  const diff = buildDiff(current, restored, item.revision, nextRevision);

  const { count } = await tx.item.updateMany({
    where: { id: itemId, revision: item.revision },
    data: { ...(restored as unknown as Record<string, never>), revision: nextRevision },
  });
  if (count === 0) throw Object.assign(new Error('revision race'), { code: 'P2002' });
  const history = await tx.editHistory.create({
    data: {
      itemId,
      editorId,
      revision: nextRevision,
      summary: p.summary,
      diff,
      snapshot: restored as unknown as object,
      contentHash: snapshotHash(restored),
      revertOfRevision: toRevision,
      caseId: p.caseId,
    },
  });
  await tx.theme.update({ where: { id: item.theme.id }, data: { lastActivityAt: new Date() } });
  // 되돌리기 자체는 기여로 적립하지 않는다(REVERT). 되돌려진 편집의 기여는 무효화된다.
  if (editorId) {
    await recordEdit(tx, {
      userId: editorId,
      itemId,
      editId: history.id,
      revertOfRevision: toRevision,
      changedFields: fields,
      deltaChars: diffDelta(diff),
    });
  }
  await voidRevertedContributions(tx, { itemId, toRevision, revertRevision: nextRevision, revertEditId: history.id });
  // 되돌려진 구간(toRevision < r < nextRevision)의 편집자에게 알린다. 되돌린 본인·탈퇴자는 notificationsFor 가 거른다.
  const reverted = await tx.editHistory.findMany({
    where: { itemId, revision: { gt: toRevision, lt: nextRevision } },
    select: { editorId: true },
    distinct: ['editorId'],
  });
  const rows = notificationsFor({
    kind: 'EDIT_REVERTED', actorId: editorId, recipientIds: reverted.map((e) => e.editorId), itemId, refId: history.id,
  });
  if (rows.length) await tx.notification.createMany({ data: rows });
  return { ok: true, revision: nextRevision };
}
