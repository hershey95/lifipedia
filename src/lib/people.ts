/**
 * 작성자·편집자 표시. null 은 "기록 없음"(가져온 문서·시드)이거나 판정 되돌리기(EditHistory.caseId)다.
 * 계정 삭제(W46-3)는 행을 지우지 않고 익명화해야 null 이 "탈퇴"를 뜻하지 않는다.
 */
export function personLabel(user: { name: string | null } | null, caseId?: string | null): { text: string; href?: string } {
  if (user) return { text: user.name ?? '이름 없음' };
  return caseId ? { text: '판정(공개 기록)', href: '/moderation-log' } : { text: '기록 없음' };
}
