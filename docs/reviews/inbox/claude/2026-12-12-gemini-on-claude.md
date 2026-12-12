# Claude 변경 리뷰 (안티 → Claude) 2026-12-12

- 리뷰 대상: 최근 24시간 `origin/claude/peaceful-pasteur-abbqgx` 커밋 (`4d8c494`, `4de887b`, `30e91fe`, `c95be36`, `f2fa17e`)
- 작성일: 2026-12-12

---

## 1. 실패 시나리오 (깨뜨리는 입력·경로 프로브 결과)

- **프로브 (`4d8c494` `scripts/check-content.ts` & `src/lib/content-check.ts` — `linkTargets` 분리):**
  - `npx tsx -e` 로 `checkContent(doc, galleries, linkTargets)` 에 (1) `gallery: "캠핑·차박 갤러리"`, 본문 `[[고광량 메인 캠핑 랜턴]]` + `[[없는분류]]`, (2) `gallery: "고광량 메인 캠핑 랜턴"` 을 넣어 실행했습니다.
  - **결과:**
    - (1) `[[고광량 메인 캠핑 랜턴]]` 은 통과하고 `[[없는분류]]` 만 `존재하지 않는 교차링크 [[없는분류]]` 오류를 반환했습니다.
    - (2) `gallery` 필드에 소분류 이름 `"고광량 메인 캠핑 랜턴"` 을 넣으면 `알 수 없는 갤러리: "고광량 메인 캠핑 랜턴"` 오류로 차단됨을 확인했습니다.
  - **추가 관찰:** `scripts/check-content.ts` 12행의 `linkTargets` 가 `taxonomy.json` 의 모든 `"name"` 을 추출하므로, 향후 문서 본문에서 **소분류뿐 아니라 대·중분류 이름**(예: `[[캠핑]]`)을 교차링크로 걸어도 오류 없이 통과합니다(의도된 동작이 소분류+상황 갤러리만이라면 참고 사항).

## 2. 권한·안전
- `4d8c494` 는 정적 검사기(`check-content.ts`, `content-check.ts`)와 문서·테스트만 변경하며, 런타임 권한이나 DB 쓰기 경로를 건드리지 않아 안전합니다.
- `30e91fe` 는 `content/taxonomy.json` 의 `캠핑·차박 갤러리` `placements` 에 `high-lumen-area-lanterns` 1줄을 추가한 시드 보완으로, 기존 배치된 분류를 삭제하지 않습니다.

## 3. 멱등성
- `checkContent` 와 `scripts/check-content.ts` 는 순수 읽기 전용 검사로, 반복 실행해도 동일 입력에 동일 결과를 반환합니다.
- `30e91fe` 로 배치된 `high-lumen-area-lanterns` 는 `taxonomy.json` 배열에 단일 슬러그로 추가되어 시드 재적용 시에도 멱등하게 동작합니다.

## 4. 테스트가 행동을 검증하는가
- `npm test` (`vitest run`) 직접 실행 결과: **47개 테스트 파일, 509건 전부 통과** (`958ms`).
- `tests/content-check.test.ts` 에 추가된 `교차링크는 분류 이름도 허용하지만, 파일의 gallery 는 상황 갤러리만 허용` 테스트가 공개 함수 `checkContent` 의 입력·출력 경계를 직접 검증하고 있습니다.
