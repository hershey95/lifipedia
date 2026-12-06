# Stage 5 — Zoom Out + Inventive Catalyst (W51 설계서)

대상: `docs/design/2026-W51-moderation-sources-screens.md` (1~318행, 전체)
범위 결정(무인 기본값): FeatureRange = 1~318 전체. 설계서에 표준 "Implementation Plan" 헤더가 없어 DetailedRange 는 2절 이후(29~318행)로 잡았다.
컨텍스트: GLOSSARY.md, ADR 0001, ADR 0005, ROADMAP.md. 설계서 안에 마크다운 링크·URL 은 없어 범위 밖으로 뺀 것도 없다.

## A. Zoom-Out 검토자 (egm-zoom-out)

전체: 목적·배경은 충분하고 ADR 0001 과 충돌하지 않는다. Blocker 없음. 문제는 (1) 한 주 범위, (2) 구현 세부 과다, (3) 1a 에서 안 쓰는 구조의 선반영.

### 🟡 Major
1. **1a 에서 쓰이지 않는 스키마를 미리 만든다** (2.1, 1절 #2·#3, 6절 결정 3). `JurySeat`, `ModerationCase.seed/candidateIds/excludedIds/appealOfId`, `Sanction.rewardBanPeriod/rewardBanCategoryId` 는 1b·보상 2단계에서만 읽힌다. 1b 는 "1a 운영 뒤"라 모델이 바뀔 수 있다. 추가 전용 컬럼이라 두 번째 `db:push` 위험은 작다. 제안: 1b 전용 필드를 빼거나, 표로 "1b 전용·현재 미사용"을 분리해 6절 결정 3 에서 승인받는다. `Item.sources` 도 S-2 가 남는 칸이라 근거가 약하니 "컬럼만 빼기" 대안을 기본값으로 올리는 것을 검토.
2. **한 주 범위가 크다** (3절, 1절 #11, 2.10). E1-2 는 스스로 "M~L, 가장 큰 칸"이고 8절은 "넘치면 밀린다"를 전제한다. 제안: E1-2 를 (a) `applyRevert` 리팩터 + 판정 API, (b) 제재·`Sanction`·기한 처리·`/moderation-log` 로 나눈다. `PENALIZED` 와 `recomputeSuspension` 은 1a 최소 범위에 필요한지 재판단(`RESTORED`/`REMOVED` 먼저).
3. **검사가 두 곳으로 갈린다** (2.2, 63~68행). URL 재검사·`checkEdit` 은 `applyRevert` 안, 기여·한도·보호·`baseRevision` 은 라우트에 있어 경계가 읽기 어렵다. 제안: "정책 검사는 라우트, 무결성 검사는 `applyRevert`" 원칙 한 줄 + 표. `{ blocked: string[] }` 계약을 한 번만 정의하고, URL 때문에 판정이 실패하면 사건이 `OPERATOR` 로 남아 72시간 뒤 자동 구제되는 경로가 의도인지 명시.
4. **기한 만료를 `RESTORED` 로 닫는 것은 우회 경로다** (2.2 92행, 2.1 위험). 신고 3건으로 가렸다가 운영자 부재 시 자동 복원된다. `operatorNote='EXPIRED'` 문자열에 `shouldBanReporter` 집계가 의존하는 것도 약한 계약. 제안: 별도 상태/`outcome` 값(`EXPIRED`)으로 올리고, 최소한 `/moderation-log` 에 만료 표시를 완료 조건에 넣는다.

### 🟢 Nit
5. **구현 세부(weeds)**: 2.1 의 3단계 알고리즘·인덱스, 2.3 시그니처, 2.5 줄 번호·정규식·문구 치환표. 줄 번호는 문서 스스로 "grep 으로 다시 확인"이라 했으니 이중 관리 불필요. 구현 체크리스트로 옮길 것.
6. **`src/lib/people.ts` 단일 함수 파일**: 기존 유틸에 둘 수 있는지 확인. H4 "판정" 분기가 요약 접두어(`판정 #`)에 기댄다 — 문자열 의미 구분 대신 구조적 신호를 검토.
7. **재사용 확인**: `situation.ts:22` 의 비공개 `subtree` 가 이미 있다. `descendantIds` 를 새로 만들지 말고 `taxonomy.ts` 로 옮겨 공유(순환 import 주의). `isOperator` 는 `auth.ts` 에 없어 새로 만드는 것이 맞다. `isLeaf`·`categoryPath`·`MAX_CATEGORY_DEPTH`·`shouldOpenCase`·`penaltyStep`·`shouldBanReporter` 재사용은 적절.
8. **일관성**: `/moderation-log` 머리의 `JURY_RULES` 상수가 `jury-rules.ts` 에 실제 있는지 확인(없으면 4절 파일 표에 추가). H1~H8 이 PROGRESS 를 열어야 알 수 있으니 2.5 앞에 한 줄 요약표. GLOSSARY 에 `토막 문서`·`기여할 거리` 중복 정의(83~89행, 111~117행) — 5절 등록 때 같이 정리 제안.
9. **GLOSSARY 정합**: G1 가드를 넣으면 GLOSSARY 의 "문서는 소분류 또는 상황 갤러리에 속하고"(33~35행), "상황 갤러리 … 문서를 가지며 티어마다 순위를 매긴다"(8행), "티어 … 같은 소분류(또는 같은 상황 갤러리)"(38행)가 틀려진다. G1 커밋에 GLOSSARY 수정을 넣어야 하는데 설계서에 이 작업이 없다.

## B. Inventive Catalyst 검토자 (egm-inventive-catalyst)

구조 전반(스키마 선반영, 순수 함수 분리, fail closed 운영자 판별, 순위와 조회수 분리)은 지적하지 않음. 전략 수준의 "어쩔 수 없다"는 절충만 골랐다.

### 🟡 Major
1. **현재 리비전이 아닌 위반 리비전은 내용이 남는다** (2.2 `REMOVED`·`PENALIZED` ITEM 분기, 2.1 `revisionId`). 신고에서 판정까지 시간이 걸려 위반 리비전 뒤에 정상 편집이 붙는 일이 흔하다. 그러면 `voidedAt` 만 채워지고 위반 문구는 문서에 남아, 공개 기록은 "삭제됨"인데 실제는 아닌 불일치가 생긴다. 제안: `applyRevert` 를 "전체 복원"과 "그 리비전이 바꾼 필드만 역적용"(`buildDiff` 재사용)으로 나눈다. 충돌 필드는 `operatorNote` 로 수동 처리. 부담: 필드 단위 3-way 병합 규칙, 본문 충돌 빈도, 테스트 조합 증가.
2. **블라인드 원문 보호를 호출 지점 15곳이 기억해야 한다** (2.3, 8절). `visibleBody` 호출 누락을 리뷰어 주의력에 맡긴 구조이고, 12-06 점검이 같은 종류의 누출을 이미 한 번 찾았다. 제안: 본문 읽기를 한 지점으로 모은다(`board.ts`·`comments.ts` 로더만 `body` 반환, 또는 Prisma `$extends` 로 `blindedAt` 있으면 `body=null`, 작성자·운영자용만 `bodyRaw`). "Post 계열 `body` 직접 select 0건" grep 테스트를 `copy-guard` 처럼 추가. 부담: 암묵 동작, 로더 수 증가, 이번 주 E1-3 칸이 빠듯.
3. **운영자 판별은 fail closed 인데 사건 만료는 fail open 이다** (2.2 기한 처리, 6절 결정 1, 8절). `ADMIN_USER_IDS` 기본값이 비어 있어 배포 직후 모든 사건이 72시간 뒤 풀린다. 악성 글 작성자는 72시간만 버티면 된다. 제안: 만료를 종결이 아닌 `STALE` 상태로 두고 블라인드를 유지, 운영자 화면 상단에 노출, 1b 가 생기면 배심 후보로 넘김. `ADMIN_USER_IDS` 가 비면 `/moderation-log` 에 "판정 담당자 미지정" 한 줄. 부담: 영영 안 풀리는 글 → 블라인드 총 한도(예: 30일) 필요, 상태 값 증가.
4. **공개 기록에 운영자 자유 서술 사유가 그대로 실린다** (2.2 `/moderation-log`, `AuditLog.detail`, `takedown.reason`). 명예훼손·개인정보·저작권 글의 사유가 추가 전용 장부에 영구 공개된다. 위험 항목의 대응은 "경고 + 500자"뿐. 제안: 공개용은 고정 코드(`REASON_CODES`)와 짧은 요약, 자유 서술은 `operatorNote` 에만 두고 `AuditLog.detail` 에는 넣지 않는다. 부담: 코드표 관리, 이중 기록, 투명성 약화.

### 🟢 Nit
5. **H4 "판정" 표시가 요약 접두어에 기대고 스키마 변경은 한 번뿐이라고 못 박았다** (2.5 H4). 제안: E1-1 에 `EditHistory.caseId String?` 추가, `personLabel` 이 `caseId` 유무로 분기, 링크 id 도 얻는다. 부담: 열 1개, `applyRevert` 가 `caseId` 를 받아야 함, 약한 결합.
6. **`db:push` 를 사람이 해서 모든 선반영이 생긴다** (0절 규칙 4, 1절 #2·#3). 제안: 추가 전용 변경을 백업 → 임시 DB `prisma migrate diff` 검증 → 적용하는 스크립트 하나로 만들고 사람은 승인만. `scripts/` 는 무인 금지라 대화형 세션 몫. 이번 주는 현 계획대로 진행해도 됨.

참고(지적 아님): 가짜 계정 3개로 경쟁자 글을 잠깐 가릴 수 있다는 점은 설계서 위험 항목이 인정하며, 위 3번의 총 한도가 정리되면 영향이 작다. W3 세 번째 이월은 일정 문제이고 2.10 의 "W52 첫 칸 고정"이 적절.

## C. 두 검토자가 겹친 지적 (통합 때 하나로 묶음)
- 기한 만료 = 자동 구제 (A4 ≈ B3)
- 선반영 스키마 (A1 ≈ B6)
- H4 요약 접두어 의존 (A6 ≈ B5)
