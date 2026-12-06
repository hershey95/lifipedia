# Stage 9 — 구현 준비도 (W51 설계서, 29~318행)

범위: DetailedRange = 2절~8절(29~318행). 검토자: egm-implementation-readiness(IR), egm-codebase-details(CB), egm-style(ST). 설계서에 표준 "Implementation Plan" 헤더가 없어 이 범위는 무인 기본값으로 정했다.

**판정: 현재 형태로는 무인 구현 불가.** IR 은 Blocker 6, Major 12 를 냈고 CB 는 코드로 사실 확인을 했다. 4개 Blocker 이상은 구현자가 설계를 정해야 하는 곳이다.

## A. IR — 구현 준비도

### 🔴 Blocker
- **IR-1 `applyRevert` 계약이 모순이고 비어 있다 (63~68행).** 64행은 라우트에 "URL 재검사, `checkEdit` 422"가 남는다고 하고 66행은 둘 다 `applyRevert` 안으로 옮긴다고 한다. 성공 반환값이 없고 `item`·`toRevision` 타입이 없다. 80행 `r<N>` 의 N 이 되돌린 리비전인지 돌아간 리비전인지 없다. `blocked` 일 때 신고 `ACTIONED` 여부, `PENALIZED` 제재 생성 여부, 운영자 `note` 덮어쓰기 여부가 없다. 필요: 전체 시그니처(성공 포함)와 라우트/함수 검사의 단일 목록.
- **IR-2 판정 효과를 공유 함수로 정의하지 않았다 (75~92행).** 수동 판정과 cron 이 같은 효과를 내야 한다. cron 이 `blindedAt=null`·신고 `DISMISSED`·`CASE_RESOLVED` 알림·`AuditLog`(actor `RULE`?)를 하는지, `REPORT_BAN` 집계를 건너뛰는지 불명. 필요: `resolveCase(tx, caseRow, { outcome, note, actor })` 같은 함수 하나의 이름·시그니처·actor 별 차이.
- **IR-3 `CaseStatus`·`Outcome` 유니온 멤버가 적혀 있지 않다 (35행).** 이번 주 값이 `OPERATOR`·`RESOLVED` 와 `RESTORED`·`REMOVED`·`PENALIZED` 뿐인지, 1b 상태를 넣는지 명시 필요.
- **IR-4 `Sanction` 행의 값이 정해져 있지 않다 (37, 77, 85행).** `step Int` 필수인데 `REPORT_BAN` 의 `step`·`suspendedUntil` 이 없다. `penaltyStep(prior)` 는 `...` 전개로만 쓰이고 반환 필드가 없다. 87행 "분배 자격 필드"의 값, `rewardBanCategoryId` 를 게시글에서 분류로 거슬러 얻는 방법·실패 시 null 여부. `shouldBanReporter` 인자와 `REPORT_BAN_DAYS` 존재 여부.
- **IR-5 E1-3 마스킹 지점과 파일 목록이 열려 있다 (113~120, 280행).** `visibleBody` 는 본문만 다루고 제목 처리 함수가 없다. 서버/클라이언트 마스킹 지점이 없어 클라이언트 컴포넌트에 원문을 넘기면 RSC 페이로드로 샌다(목록 함수에서 값을 비운 뒤 넘긴다고 못 박아야). 파일 목록은 "구현 때 확인". 409 가드를 라우트 8곳이 각자 쓰는지 공유 헬퍼인지 없음. `viewer.operator` 를 채우는 방법 없음.
- **IR-6 H4 `personLabel` 이 링크를 표현할 수 없다 (151~155, 162행).** 반환이 `string` 인데 "판정(공개 기록)"은 링크여야 한다(`{label, href}` 필요). 162행은 "E1-2 의 요약 상수"를 import 한다는데 80행에는 리터럴뿐이다.

### 🟡 Major
- IR-7 E1-1 필드 타입 불완전(`deadlineAt`·`resolvedAt?`·`createdAt`·`@default(now())`, `Report.caseId`/`JurySeat` FK·`onDelete`).
- IR-8 `openCaseIfNeeded` 입력·매핑 암묵적(`shouldOpenCase` 입력 형태, `COMMENT`=`TalkComment`·`POST_COMMENT`=`PostComment` 매핑, 3명·3.0·72시간이 `JURY_RULES` 어느 키인지, 신고 생성이 `$transaction` 안인지, 33행 "이미 고쳤으면 건너뛴다"의 판별 기준).
- IR-9 E1-2 API 응답·화면 계약 없음(`GET /api/admin/cases` JSON 모양, `takedown` 응답·404·이미 블라인드·reason 길이, `/moderation-log` 대상 링크 조회 방식·커서 형식·outcome 표시 문구).
- IR-10 알림 문구가 비어 있다(91행; `notificationText` 에 더할 실제 문구).
- IR-11 `ITEM` `REMOVED` 의 기여 무효화 호출 모호(어떤 `ContributionEvent`, 기존 `voidRevertedContributions` 인지 직접 `updateMany` 인지, 비최신 리비전의 `editId` 출처).
- IR-12 G1 `categoryPath` 입력(`cats` 를 요청마다 읽는지), `dev.db` 읽기 전용 집계 방법, 라우트 테스트가 분류 169개 조회를 흉내 내야 하므로 가드를 순수 함수(`isLeafCategory`)로 빼는 것 권고.
- IR-13 `normalizeTaxonomySeed` 입출력·`parent` 값(slug/id)·"원래 평평한 모양" 판별 기준·깊이 4/없는 분류 배치 오류가 기존에 있는지·`content:check` 가 경로 인자를 받는지.
- IR-14 H 문구 치환표에 빠진 단어(`레딧`·`운영자 추천`·`투명 랭킹 공식`·`r/Lifipedia` 의 바꿀 문구, 파일·줄별 대응, 139행 히어로 원문, 145행 판별 기준 없는 금지, 파일 순회 헬퍼 존재 여부).
- IR-15 H8 범위가 열려 있다(`subtree` "있으면", "기존 로더" 이름, 토론·최근 변경 탭이 같은 `itemWhere` 인지, 소분류 이름 표시 위치).
- IR-16 S-1 위임과 조건부 이동(`SOURCE_KINDS` 값·`sourceSchema` 필드·`parseSources` 반환·`httpUrl` 이동 위치). 4절 S-1 수정 파일의 `revert/route.ts` 는 E1-2 이후 `revert-service.ts`.
- IR-17 무인 세션의 빌드 확인 방법(컬럼 `generate` 뒤 `dev.db` 미반영 시 런타임 실패, 임시 DB 명령·경로 없음).
- IR-18 테스트 공백: `GET /api/admin/cases`·`takedown`·`isOperator`·`notificationText`·두 페이지, `generateMetadata` 마스킹, body 직접 select 0건 grep 테스트, 가중치 `0`·정상값 경계, H3·H4 호출부 렌더.

### 🟢 Nit
- IR-19 4절 파일 표가 "예정, grep 으로 확인"이라 E1-3·H 문구·K③④ 가 경로 없이 위임됨. 누락: E1-2 `GLOSSARY.md`, H2 `layout.tsx`, G1 `taxonomy.ts`(가드 함수).
- IR-20 ADR 0006 원문이 컨텍스트에 없어 정합을 대조하지 못했다. ADR 0001 정합 이상 없음.
- 순서: H4 는 E1-2 요약 상수가 먼저 export 되어야 한다.

## B. CB — 코드 사실 확인 (경로: 저장소 루트 기준)

### 🔴 Blocker
- **CB-1 "탈퇴한 사용자 11곳"은 10곳이다 (156행).** `recent/page.tsx:137`, `history/page.tsx:150`, `item/[itemSlug]/page.tsx:152·265`, `talk/page.tsx:89`, `theme/[slug]/page.tsx:365·687`, `post/[postId]/page.tsx:93·121`, `Board.tsx:93`. 11번째가 없다.
- **CB-2 H1 가드가 약속대로 0건이 되지 않는다 (135·146행).** 가드 대상 단어가 주석에 남는다: `Header.tsx:34`, `MarkdownEditor.tsx:140`, `Sidebar.tsx:38·70`, `layout.tsx:30·67·70`, `page.tsx:28·131`. `Sidebar.tsx:42`·`page.tsx:80` 의 "r/Lifipedia" 는 화면 문구인데 목록에 빠졌다(가드 5단어에는 없으나 135행 grep 에는 걸림). 첫 실행에서 `copy-guard.test.ts` 가 실패한다.
- **CB-3 `design-tokens.test.ts` 에 "파일 순회"가 없다 (146행).** `tests/design-tokens.test.ts:4-5` 는 두 파일을 `readFileSync` 로 읽을 뿐, `readdirSync`·glob 이 `tests/`·`src/` 에 없다(`scripts/check-content.ts:13` 만 있음). `src/**/*.{ts,tsx}` 재귀 순회를 새로 만들어야 한다(제외 경로 포함).

### 🟡 Major
- **CB-4** `applyRevert` 의 `{ blocked: string[] }` 로는 현재 응답을 재현 못 한다. 현재 URL 재검사 실패는 `fail(400, …)`(`revert/route.ts:72-74`), `checkEdit` block 은 `fail(422,'blocked',{block})`(77행)이다. 종류 필드가 필요. 트랜잭션 본문은 `84-123` 이고 81-83행의 `nextRevision`·`diff` 계산은 밖이라 함수가 받을지 계산할지 정해야 하며, `target.snapshot` 조회·`toSnapshot`·`changedFields`·`buildDiff`·"현재 내용과 같아 되돌릴 것이 없습니다"(79행) 처리가 63행 "하는 일" 목록에 없다.
- **CB-5** `notify.ts` 변경이 큼: TS `NotificationKind` 유니온(`notify.ts:7`), `NotifyEvent`(9-12), exhaustive `notificationText`(29-38) 도 수정 필요. `NotificationRow.itemId: string`(18행)이 필수인데 스키마는 `String?`(`schema.prisma:344`) — 글·댓글·USER·THEME 알림은 `string|null` 로 풀어야 한다. `EDIT_REVERTED` 의 `actorId: string`(11행)이 `null` 을 허용하지 않는다. 알림 목록 화면의 링크 생성 변경이 4절 표에 없다. `JURY_ASSIGNED` 는 1b 전용.
- **CB-6** `descendantIds` 재사용이 순환 import 를 만든다. `situation.ts:6` 이 이미 `taxonomy.ts` 에서 `categoryPath` 를 import 한다. 방향은 `subtree`(22행)를 `taxonomy.ts` 로 옮기고 `situation.ts` 가 가져다 쓰는 것. `Set<string>` vs `string[]` 변환 필요.
- **CB-7** "`situation.ts` 의 기존 로더"는 없다. `situation.ts` 는 prisma 를 import 하지 않는 순수 파일이고, 배치 조회는 `theme/[slug]/page.tsx:58·267` 의 인라인 `prisma.situationCategory.findMany`. `loadSituationCards`(57-122)는 카드·베스트·unanswered 를 한꺼번에 가져와 용도에 안 맞는다.
- **CB-8** H5 의 가짜 팔로우 행 생성은 "있으면"이 아니라 실제로 있다: `prisma/seed.ts:226` 은 `followerCount`, `230-231` 은 `ThemeFollow` 행 생성. 226행만 빼면 설명한 문제가 그대로 남는다. 확정 지시로, `seed.ts` 상단 `followers:` 값(17-155행)을 지울지도 정해야.
- **CB-9** 신고 라우트에 트랜잭션·테스트 harness 변경 언급이 없다. `api/reports/route.ts:34` 는 `prisma.report.create` 한 번(`$transaction` 없음). `tests/reports-route.test.ts:3-9` mock 은 `report.findFirst/create` 와 `@/lib/auth` 의 `currentUser` 뿐이라 `$transaction`·`sanction`·`moderationCase`·`user`·`post`·`isOperator` mock 확장이 필요. `Report.reporterId` 는 `String?`(`schema.prisma:529-530`)인데 `shouldOpenCase`(`jury-rules.ts:22-26`)가 reporterId 로 묶으므로 null 신고자 처리를 한 곳에서 정해야. 중복 신고 검사(`reports/route.ts:28-31`)는 `targetType` 을 보지 않는다.
- **CB-10** `REMOVED` 의 `voidedAt` 만 채우면 `recomputeTrust`(`contribution.ts:10-13`)가 불리지 않아 신뢰도·배지가 그대로다. `voidRevertedContributions`(47-81)는 구간 모델이라 리비전 1·비최신 무효화에는 새 함수가 필요.
- **CB-11** cron 이 `RESTORED` 효과 전체(`blindedAt` 해제·신고 `DISMISSED`·알림·`AuditLog`)를 하는지 불명. `api/cron/lifecycle/route.ts:15-46` 에는 사건 처리용 코드가 없고 7개 연산이 한 `run` 에 있어 트랜잭션 경계·한 건 실패 시 진행 여부가 필요. `casesExpired` 는 `route.ts:42` 의 `ok({...})` 에 추가하면 된다.
- **CB-12** S-1 `canonicalJson`(`wiki.ts:115-117`)은 `EDITABLE_FIELDS.map` 으로 모든 필드를 쌍으로 만든다. `'sources'` 를 더하면 모든 해시에 `["sources", null]` 이 붙어 `contentHash` 가 전부 바뀐다. "빈 출처"의 정의(`null`/`undefined`/`[]`)가 없고, `toSnapshot`(22-26)은 전 필드에 `?? null` 인데 `sources` 만 `[]` 이면 `changedFields`(72-74, `JSON.stringify(x ?? null)`)가 옛 스냅샷(null)과 새 스냅샷(`[]`)을 변경으로 잡는다. `buildDiff` 의 `render`(51-57)도 모든 기존 diff 에 빈 `## sources` 구역을 더한다. 해시 고정 기준 입력(실제 스냅샷 또는 고정 벡터)이 없다.

### 🟠 Minor / 확인
- CB-13 확인한 것: `ink` 7파일 32건과 ③25·④7 분포 일치, `situationSlug` 14개. 문서 "분류 169개"는 `taxonomy.json` 의 `"slug"` 170회와 어긋남(DB 수치 142·169 는 검증 못 함).
- CB-14 `board.ts` 에는 `unanswered` 가 없다. 쿼리는 `theme/[slug]/page.tsx:116` 의 `prisma.post.findMany` (2.10 W3 행 오류가 W52 로 이월됨).
- CB-15 줄 번호: 맞는 것 — `layout.tsx:72-74`, `theme/[slug]/page.tsx:190`, `api/items/route.ts:47`(select 47-50)·53행 "위키", `schema.prisma:234`, `situation.ts:199`, `follow/route.ts:36`, `lifecycle/route.ts:23`, `seed.ts:226`, `item/[itemSlug]/page.tsx:152·265`, `revert/route.ts:70-71`. 틀린 것 — 63행 "`revert/route.ts:81~123`".
- CB-16 스키마 호환 OK: Prisma `^6.19.3`, sqlite, `Json @default("[]")` 는 `purchaseLinks`(220행) 선례, enum 값 추가는 TEXT 컬럼이라 열 변경 없음. `ReportTargetType` 에는 이미 `USER` 가 있다(`schema.prisma:514`) — 44행은 zod 쪽만 해당. "30일 안 구제 수"(77행)는 `Report.caseId` → `ModerationCase` 수동 조인이고 `Report` 에 `@@index([caseId])` 가 없다.
- CB-17 일치 확인: `jury-rules.ts` 의 `CaseStatus`(5)·`Outcome`(6)·`JURY_RULES`(8-16)·`REPORT_BAN_DAYS: 14`(15)·`shouldOpenCase`(21)·`penaltyStep`(33)·`shouldBanReporter`(41), `trust.ts:61` `voteWeightFor`, `taxonomy.ts` 의 `isLeaf`(25)·`categoryPath`(12)·`MAX_CATEGORY_DEPTH=3`(7), `edit-filter.ts` 의 `checkEdit`(69-74)·`Snap`(31), `api.ts:49` `httpUrl`(prisma 없음, 지금은 "딸려오면 옮긴다" 해당 없음). `shouldOpenCase` 의 가중치 가드는 아직 없다(`jury-rules.ts:25`). `isRemoved` grep 33파일 일치. 문서가 새로 만든다는 함수들은 코드에 없고 의도대로다.
- CB-18 `scripts/import-taxonomy.ts:12-27` 에 이미 같은 변환이 있다("있으면" → "있다"). `JURY_RULES` 에 `CASE_DEADLINE_HOURS: 72` 가 없어 72시간이 숫자로 박힌다. `tierTopsByLeaf`(`taxonomy.ts:47`)·`loadSituationCards` 는 재사용 후보.

## C. ST — 문체(새 지적만, 이전 패스 제외)

### 🔴 Blocker
- ST-1 64·66행 모순(IR-1 과 동일), 64·65행 두 목록이 서로의 여집합이 아니며 `로그인`·`제재`·`리비전 범위` 가 판정 경로에서 적용되는지 없음.
- ST-2 67행 "판정은 되돌리지 않고"가 롤백/미적용 둘로 읽힌다. `blocked` 때 사건 상태·`outcome` 없음. "되돌리다"가 revert/롤백/109행 "판정 되돌리기" 세 뜻.
- ST-3 92행 기한 처리가 `RESTORED` 효과(`blindedAt=null`)를 하는지 불명, 105행 테스트에 `blindedAt` 해제 검증 없음.
- ST-4 S-1 수정 대상은 `revert-service.ts`(220·285행).

### 🟡 Major (요약)
- 34행 "아래만 뺀다"(추린다)와 147·206·208·219행 "뺀다"(제거) 반대 뜻. 147행(H3)과 156행(H4)이 문서 페이지 같은 지점을 겹쳐 가리킴. 149~150행 "하나뿐이다"·"모두 틀린 말"·"세 번째 경우" 근거 부족, 37행(계정이 지워져도 남는다)과 157행(익명화) 전제 충돌. `personLabel` 반환형과 "링크" 불일치, 테스트 3건 vs 분기 4개. 80행과 162행 요약 문자열/상수 불일치. 81행 `revisionId===1` 분기가 80행과 겹침(우선순위 명시 필요). 87행 "분배 자격 필드"는 GLOSSARY 에 없는 말(`rewardBanPeriod`·`rewardBanCategoryId` 로 쓸 것), 85행 "(USER·THEME 은 없음)"의 뜻.
- 94행 비운영자 `notFound()`(404) vs 62·296행 403. 94행 라디오 3개 라벨과 GLOSSARY 용어 대응 없음. 95행 "가중치 3.0"은 합계.
- 62행 "운영자 판정"(=`isOperator` 확인)은 GLOSSARY 판정과 충돌 → "운영자 확인". "정지"가 `REPORT_BAN`·`suspendedUntil` 두 뜻(64행 "제재" 검사가 어느 쪽인지).
- 288행 화면 문구 규칙과 114행 "신고로 가려진 글(판정 중)"·118행 "판정 중인 글입니다." 불일치(정본 결정 필요).
- 139행 메타 제목 "아이템"은 GLOSSARY `_Avoid_`(12-06 브랜드 확정 예외면 명시), 138행 해요체 vs 94·118행 합쇼체, 138행 홍보 톤 vs 145행 금지.
- 173행 "자기 소분류만 본다"는 상황 갤러리에서 성립 안 함. GLOSSARY 38행도 "같은 소분류(또는 같은 상황 갤러리)" 로 남아 있음.
- 176행 "목록"이 `in` 배열과 결과 행 두 대상, `LIST_MAX` 는 `in` 길이를 줄이지 않음, `// ponytail:` 접두어 미정의.
- 181행 422 문구와 186행 기존 문구 "정식 승격"(GLOSSARY 에 없음) 두 개.
- 183행 "그 지적은 수용됐다"는 이력(DROP). 196·207~209행 확신도 불일치, 221행 "세 필드"는 둘만 나열, 223행 "해시 호환 테스트가 이를 보장한다" 과함, 217·218·232·240행 W47 위임(12개 상한은 본문에 정의 없음).
- 249행 V "남은 선행은 없다" vs 260행 G1→V, `[~]` 의미 정의 없음. 257행 그림(K③ 링크) vs 96·261행. 106행 vs 307행 보안 검토 범위. 283행 표에 `layout.tsx`·`situation.ts` 누락. 300행 결정 5 가 질문·기본값 없이 6개 항목(처리방침·약관 사실 4가지, 11-23 EGM 결정 등은 이 문서만으로 알 수 없음). 305행 "초기 예외" vs 306행 "임시조치만 예외"(예외 목록 한 곳에). 123행 조치(`generateMetadata`)는 위험 절이 아닌 적용 절로(RELOCATE).

### 🟢 Nit
- 114~116행 제목 처리 방식 없음, 121행 "자연히 막힌다" 군더더기, 115행 "grep 33개" 기준일·명령 없음, 54행 "7일 이상 신고자" 모호(가입 7일?), 51행 `reporters: n` 의 n, 169행 "클래스 한 줄" 과소 서술(Sidebar DOM 이동), 171·172행 "있으면"·"기존 로더", 184행 "올린다" 이후 진행/중단 불명, 246행 표 셀 하나에 문장 8개·"이때"·"토막 목록"·주어 없음, 273행 "하루씩"→칸 단위, 312행 주어 없음, 317행 "확인을 강제한다" 과함, 43행 데이터 줄 형식, 35~38행 타입 표기 불일치, 35행 vs 40행 enum 설명 불일치, 91행 "받는 사람 1명 규칙" 정의 없음.

## D. 단계 사이 중복
IR-1 = ST-1 = CB-4 (같은 모순을 세 방향에서 확인). IR-2 = ST-3 = CB-11 (cron 효과). IR-6 = ST(personLabel) 반환형. IR-14·CB-1·CB-2 는 H 문구 목록의 서로 다른 오류(빠진 단어, 개수, 주석 잔존).
