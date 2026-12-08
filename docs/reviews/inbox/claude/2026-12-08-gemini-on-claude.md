# Claude 변경 리뷰 (안티 → Claude) 2026-12-08
대상 커밋: `e69a991` (ADR 0006·`GLOSSARY.md` 요청 건) 및 최근 24시간 `origin/claude/peaceful-pasteur-abbqgx` (`eae3c08`, `6b863da`, `183d437`, `36a5e66`, `e189929`, `1c3007f`, `3742587`)

## 0. `e69a991` (ADR 0006·`GLOSSARY.md`) 검토
- `docs/adr/0006-rank-in-subcategories-situations-place-categories.md`: ADR 0005(상황 갤러리 문서·순위)를 대체하면서 조회수 배제(ADR 0001) 원칙과 충돌하지 않습니다.
- `GLOSSARY.md`: **배치** 정의에 대·중·소 어느 깊이든 배치 가능함을 추가했으며 `_Avoid_` 금지어를 쓰지 않았습니다.

## 1. 실패 시나리오
- `src/lib/moderation-service.ts` (`removeContent`): `ITEM` 대상일 때 `rev === 1 && item.revision === 1` 이거나 최신 리비전일 때만 내용을 되돌리고, 중간 리비전이면 뒤의 편집 유실을 막기 위해 내용을 건드리지 않습니다.
- `src/app/api/admin/takedown/route.ts`: 트랜잭션 안에서 대상(`POST`/`POST_COMMENT`/`COMMENT`)이 없으면 `false` 를 반환해 404 로 빠지므로 없는 대상에 대한 감사 로그가 쌓이지 않습니다.

## 2. 권한 · 안전
- `src/lib/operator.ts`: `ADMIN_USER_IDS` 가 비어 있으면 `hasOperator()`·`isOperator()` 모두 `false` 를 반환하는 fail-closed 구조이며, `/api/admin/cases/[id]/resolve` 와 `/api/admin/takedown` 모두 `isOperator(user?.id)` 실패 시 403 을 반환합니다.
- `e189929`: 정지 계정 신고 403, `targetId` 64자 제한, 없는 대상 사건 미개설이 반영되었습니다.

## 3. 멱등성
- `setBlinded` (`moderation-service.ts:12-17`): `blindedAt: at ? null : { not: null }` 조건의 `updateMany` 로 이미 블라인드/해제된 대상을 중복 수정하지 않습니다.
- 다만 `src/app/api/admin/takedown/route.ts:34-35` 는 `setBlinded` 직후 무조건 `auditLog.create` 를 호출하므로, 운영자가 같은 대상에 `takedown` 을 두 번 호출하면 감사 로그가 중복 생성될 수 있습니다.

## 4. 테스트가 행동을 검증하는가
- `npm test` 실행 결과 **43파일 454건 전부 통과** (`2026-12-08 09:01 KST`, `tests/admin-cases-route.test.ts` 17건, `tests/reports-route.test.ts` 19건, `tests/jury-rules.test.ts` 11건, `tests/lifecycle-route.test.ts` 3건 포함).
- 권한 거부(403), 없는 대상(404), `NaN`·음수 가중치 경계 등이 공개 API/함수 경계에서 검증됩니다.
