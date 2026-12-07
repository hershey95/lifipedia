/** 신고·판정의 화면 문구. 값은 DB 의 문자열이다. */
export const REASON_LABEL: Record<string, string> = {
  SPAM: '스팸',
  ADVERTISING: '광고/홍보',
  VOTE_MANIPULATION: '투표 조작 의심',
  ABUSIVE: '욕설/비방',
  COPYRIGHT: '저작권 침해',
  AI_GENERATED: 'AI 생성 의심',
  OTHER: '기타',
};

export const TARGET_LABEL: Record<string, string> = {
  ITEM: '문서',
  POST: '게시판 글',
  POST_COMMENT: '게시판 댓글',
  COMMENT: '토론 댓글',
  THEME: '상황 갤러리',
  USER: '사용자',
};

export const OUTCOME_LABEL: Record<string, string> = {
  RESTORED: '구제',
  REMOVED: '삭제',
  PENALIZED: '삭제와 페널티',
  EXPIRED: '구제(기한 초과)',
};

/** 문서는 삭제 대신 되돌리기, 사용자·상황 갤러리는 지울 내용이 없다(GLOSSARY 판정). */
export function outcomeLabel(targetType: string, outcome: string): string {
  if (targetType === 'ITEM' && outcome === 'REMOVED') return '되돌리기';
  if (targetType === 'ITEM' && outcome === 'PENALIZED') return '되돌리기와 페널티';
  if ((targetType === 'USER' || targetType === 'THEME') && outcome === 'PENALIZED') return '페널티';
  return OUTCOME_LABEL[outcome] ?? outcome;
}
