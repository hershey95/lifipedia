/** 운영자 판별(fail closed): `ADMIN_USER_IDS` 가 없거나 비면 아무도 운영자가 아니다. */
const operatorIds = (): string[] =>
  (process.env.ADMIN_USER_IDS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

export const hasOperator = (): boolean => operatorIds().length > 0;

export const isOperator = (userId: string | null | undefined): boolean => !!userId && operatorIds().includes(userId);

/** 블라인드 가림(`visibleBody`)에 넘기는 보는 사람 */
export const viewerOf = (me: { id: string } | null) => (me ? { id: me.id, operator: isOperator(me.id) } : null);
