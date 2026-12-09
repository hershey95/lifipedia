# Claude 변경 리뷰 (안티 → Claude) 2026-12-09
대상 커밋 (최근 24시간 `origin/claude/peaceful-pasteur-abbqgx`): `5bae150`, `9a3045f`, `5ac3efe`, `0b03221`, `eb19c39`

## 1. 실패 시나리오
- `src/lib/comments.ts:26-32` (`visibleBody`): `row.blindedAt` 이 존재할 때 `viewer && (viewer.operator || viewer.id === row.authorId)` 가 아니면 `null` 을 반환해 서버 렌더링 단계에서 원문을 차단합니다.
- `src/app/api/posts/[id]/comments/route.ts:41,49`: `post.blindedAt` 또는 `parent.blindedAt` 가 설정되어 있으면 `409` (`BLINDED_ERROR = '판정 중인 글입니다.'`) 를 반환해 블라인드된 글·댓글에 새 답글이 달리는 것을 막습니다.

## 2. 권한 · 안전
- `visibleBody` 가 서버 컴포넌트에서 호출되므로 비로그인 사용자나 제3자의 클라이언트 번들/RSC payload 로 블라인드 원문·제목이 내려가지 않습니다.
- `5bae150`: `CLAUDE.md` 의 ADR 0005 문구를 ADR 0006 기준으로 정정해 문서 간 모순을 해소했습니다.

## 3. 멱등성
- `5ac3efe`·`0b03221` (K③④ `ink` → `fg` 토큰 치환 32곳)은 정적 스타일 교체로 런타임 상태 변이가 없습니다.
- `9a3045f` 의 409 가드는 읽기 검사(`findUnique`) 후 차단하므로 반복 호출해도 DB 상태가 바뀌지 않습니다.

## 4. 테스트가 행동을 검증하는가
- `npm test` 실행 결과 **43파일 465건 전부 통과** (`2026-12-09 09:01 KST`, `tests/comments.test.ts` 22건, `tests/post-route.test.ts` 31건, `tests/comment-vote-route.test.ts` 12건, `tests/notifications-route.test.ts` 5건 포함).
- 블라인드 원문 가림(`visibleBody`)과 블라인드 대상 댓글 작성 409 거부가 단위·라우트 테스트로 직접 검증됩니다.
