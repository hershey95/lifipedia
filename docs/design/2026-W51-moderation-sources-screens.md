# W51 설계서: 신고 1a · 출처 기반 · 화면 정리 (12/7~12/13)

작성: 2026-12-06 일요일 무인 설계 세션 (Claude). 코드는 수정하지 않았다.
**2026-12-07 EGM 검토 반영: 9절이 2절보다 우선한다**(`reviews/egm/2026-W51-moderation-sources-screens/response.md`).
기준: ROADMAP 에는 W51 표가 없었다(작성 시점). 그래서 아래 셋을 기준으로 삼는다. ① ROADMAP "W50 11-29 조정" 줄(E1·S·K 나머지·W3 목록 3종·W5-6 은 W51) ② W50 회고 4절(`reviews/retro/2026-W50-retro.md`) ③ 12-06 사용자 지시(H1~H8 을 W51 에 넣는다, PROGRESS W50 절).
근거: `plan-reward-jury.md` 6·8·9·10·12·14절, `2026-W47-community-sources.md` 5·6절, `2026-W50-fixes-popular-jury.md` 2.8·2.9·6절, ADR 0001·0004·0006, `reviews/2026-12-06-user-view-review.md`, `reviews/daily/2026-12-06-daily-report.md`.
줄 번호는 2026-12-06 HEAD(`f073f5e`) 기준이다. 구현할 때 `grep` 으로 다시 확인한다.

## 0. 이번 주 규칙 (W50 과 같음)
1. 하루 2작업이다. 요일표(3절) 순서대로 하고, 넘치면 다음 날 첫 칸으로 민다.
2. 테스트를 먼저 쓴다(`tdd`). 테스트는 공개 경계(순수 함수, 라우트 응답)에서만 한다. 커밋마다 `npx tsc --noEmit`·`npx vitest run` 을 돌리고, 작업이 끝나면 `npm run build` 를 돌린다.
3. 무인 세션은 `[~]` 줄과 "사람만"·"대화형만" 줄을 집지 않는다.
4. 스키마 변경은 **E1-1 커밋 하나에 모두** 넣는다(1.1 #2). 사람은 그 커밋 뒤에 `dev.db` 를 백업하고 `db:push` 를 한 번 한다(사용자 결정 1, 2026-12-06 확정). 그 전에는 무인 세션이 임시 DB 로 테스트하고, dev 보고에 "임시 DB 기준, dev.db 미반영"을 적는다.

## 1. 기준 대비 바뀐 것과 이유
| # | 변경 | 이유 |
|---|---|---|
| 1 | E1 을 세 줄(E1-1 스키마·사건 개설, E1-2 운영자 판정, E1-3 블라인드 적용)로 나눈다 | plan 12절 1a 는 M~L 이다. 한 칸에 들어가지 않는다. 블라인드 적용은 15개 파일을 건드려서(2.3) 따로 뗀다 |
| 2 | **`Item.sources` 컬럼을 E1-1 스키마 커밋에 같이 넣는다** | 사람이 `db:push` 를 한 주에 한 번만 하게 하려는 것이다. G 가 몇 주씩 막혔던 일(W47~W49)을 되풀이하지 않는다. 컬럼은 `@default("[]")` 추가라 S 코드가 들어오기 전에는 아무 영향이 없다 |
| 3 | 1b 의 `JurySeat` 테이블도 E1-1 에 넣는다 | 같은 이유(1b 때 `db:push` 를 또 하지 않게)다. 쓰는 코드는 1b 에서 만든다. 테이블 하나라 비용이 작다 |
| 4 | 1a 사건은 늘 `OPERATOR` 로 연다 | plan 6.3 U15 는 "적격자 3명 이상이면 배심원에게 자동 전환"이다. 그런데 추첨·자격 함수가 1b 라서 지금은 갈 곳이 없다. 자동 전환은 1b 에서 켠다 |
| 5 | 새 `api/cron/moderation` 을 만들지 않고 기존 `api/cron/lifecycle` 에 기한 처리를 붙인다 | 일정 등록을 하나 더 할 필요가 없다. `// ponytail: 호출 주기만큼 구제가 늦는다(하루 1회면 최대 24시간). 늦음이 문제면 매시간 cron 으로 분리` |
| 6 | S 를 S-1(순수 함수·리비전·필터)과 S-2(API·폼·각주 화면)로 나누고, **S-2 는 남는 칸**에 둔다 | 12-06 사용자 지시(H 항목을 W51 에)가 칸을 먼저 쓴다. S-1 만 들어가도 안전하다. 쓰는 API 가 없어 `sources` 는 늘 `[]` 이기 때문이다. W47 5.4 의 "편집 API 필수 필드는 폼과 같은 커밋" 규칙 때문에 API 는 S-2 로 간다 |
| 7 | K③④ 를 S 와 E1 보다 먼저 끝낸다(화요일) | `ItemForm.tsx` 는 K④ 와 S-2 가 둘 다 고친다. `how-ranking-works` 는 K③ 만 고친다(E1 의 규칙 공개는 새 페이지 `/moderation-log` 에 둬서 겹치지 않게 했다) |
| 8 | 가드 1번과 K-삭제는 `[~]` 로 둔다. 사람이 육안 확인을 한 뒤에 `[ ]` 로 바꾼다 | W50 회고 4.3 의 결정이다. `tailwind.config.ts` 의 `ink` 를 지우면 회귀를 되돌리기 어렵다 |
| 9 | 새 작업 **G1** 을 넣는다. 내용은 `api/items` 소분류 가드, 분류 시드 모양 정규화(중첩 `children`·`situationSlug`·`placements`), H5 시드다 | ADR 0006 은 문서를 소분류에만 둔다. 그런데 `api/items/route.ts:47~54` 는 `kind` 도 하위 분류 유무도 보지 않는다(버튼만 숨겼다). `content:check` 의 taxonomy 오류 14 는 V(첫 화면 점검)를 막고 있다. 둘 다 `src/` 안이라 무인 세션이 할 수 있다 |
| 10 | H6·H7 은 큐에 넣지 않는다 | 12-06 대화형 세션이 끝냈다(PROGRESS W50 마지막 줄). H7 의 "이 갤러리 문서 전체 목록"만 H8 의 목록 범위 작업(2.7)에 합친다 |
| 11 | W3 목록 3종과 W5-6 은 남는 칸으로, 못 하면 **W52 첫 칸 고정**이다 | 8칸이 E1×3·K·H×2·G1·S-1 로 찬다. W3 은 세 번째 이월이다. 다시 밀리지 않게 W52 첫 칸에 고정해 둔다 |

## 2. 작업별 설계

### 2.1 E1-1 스키마 + 사건 개설 (M, 월 칸 1)
근거: plan 6.1·6.1.1·6.2·8절. ADR 0004.
- **첫 커밋 (W50 회고 4.4)**: `jury-rules.ts` 의 `shouldOpenCase` 에 가드를 단다. `weight` 가 유한수가 아니거나 0 이하이면 0 으로 센다. 테스트 먼저 쓴다: `NaN`·`-1`·`Infinity` 가중치 신고자는 합에 더하지 않는다. 대화형 세션이 이미 고쳤으면 건너뛴다.
- **스키마 (추가만, 한 커밋)**: plan 8절 1단계에서 아래만 뺀다.
  - `ModerationCase { id, targetType ReportTargetType, targetId, revisionId Int?, status String, outcome String?, seed String?, candidateIds Json @default("[]"), excludedIds Json @default("[]"), operatorNote String?, openedAt DateTime @default(now()), deadlineAt, resolvedAt?, appealOfId String? }`. 인덱스는 `@@index([status, deadlineAt])` 와 `@@index([targetType, targetId, status])` 다. `status`·`outcome` 은 문자열이다. 값은 `jury-rules.ts` 의 `CaseStatus`·`Outcome` 유니온으로 검증한다(enum 을 늘릴 때마다 `db:push` 가 필요해지지 않게).
  - `JurySeat { caseId, userId, vote String?, votedAt DateTime? }`, `@@id([caseId, userId])`. 1b 에서 쓴다(1.1 #3).
  - `Sanction { id, userId, caseId String?, kind String, step Int, suspendedUntil DateTime?, rewardBanPeriod String?, rewardBanCategoryId String?, liftedAt DateTime?, liftedByCaseId String?, createdAt }`. `userId` 는 FK 없는 문자열이다(plan 8절, 계정이 지워져도 남는다). 인덱스는 `@@index([userId, kind, createdAt])` 다.
  - `AuditLog { id, actor String, action String, targetType String, targetId String, detail Json, createdAt }`, `@@index([createdAt, id])`.
  - `Report.caseId String?`, `Report.revisionId Int?`. `Post`·`PostComment`·`TalkComment` 에는 `blindedAt DateTime?` 를 더한다.
  - `NotificationKind` 에 `CASE_RESOLVED`·`JURY_ASSIGNED` 를 더한다(SQLite 에서 enum 은 문자열이라 열 변경이 없다).
  - **`Item.sources Json @default("[]")`** 도 더한다(1.1 #2).
  - 확인: `npx prisma validate`·`npx prisma generate`. `db:push` 는 사람이 한다.
- **`api/reports` 변경**:
  - zod `targetType` 에 `'USER'` 를 더한다(plan 8절 1).
  - `ITEM` 신고에 `revisionId` 가 없으면 서버가 그 문서의 현재 `revision` 을 넣는다. 화면의 리비전 선택은 1b 로 미룬다.
  - 신고 정지 확인: `Sanction` 에 `kind='REPORT_BAN'`, `liftedAt=null`, `createdAt` 이 `REPORT_BAN_DAYS` 안인 행이 있으면 403 "신고 권한이 정지된 계정입니다." 를 돌려준다.
  - 신고를 만든 뒤 `openCaseIfNeeded(tx, target)` 를 부른다.
- **`src/lib/moderation-service.ts` (새 파일, plan 9절)**: `openCaseIfNeeded(tx, { targetType, targetId })`.
  1. 그 대상에 열린 사건(`status != 'RESOLVED'`)이 있으면 `caseId` 가 없는 `OPEN` 신고를 그 사건에 붙이고 끝낸다.
  2. 없으면 `caseId=null` 인 `OPEN` 신고와 신고자 정보를 읽는다. 신고자마다 `weight = voteWeightFor({ trustScore, accountCreatedAt })`(trust.ts), `accountAgeDays` 를 만들어 `shouldOpenCase` 에 넣는다.
  3. 참이면 같은 트랜잭션에서 아래를 한다. `ModerationCase` 를 만든다(`status='OPERATOR'`, `deadlineAt = now + 72h`, `ITEM` 이면 `revisionId` 는 가장 최근 신고의 값). 신고들의 `caseId` 를 채운다. 대상이 `POST`·`POST_COMMENT`·`COMMENT` 이면 `blindedAt = now` 다. `AuditLog { actor:'RULE', action:'CASE_OPENED', detail:{ reporters: n } }` 를 남긴다. 신고자 id 는 남기지 않는다.
- **테스트(먼저)**:
  - `tests/jury-rules.test.ts` 에 가드 3건을 더한다.
  - `tests/reports-route.test.ts` 에 더할 것: 서로 다른 7일 이상 신고자 3명(가중치 1.0)이면 세 번째 신고에서 사건이 1건 생기고 게시판 글에 `blindedAt` 이 찬다. 같은 신고자 두 번이나 7일 미만 신고자는 세지 않는다. `ITEM` 신고는 `blindedAt` 을 건드리지 않는다. 열린 사건이 있으면 새 사건 없이 `caseId` 만 붙는다. `REPORT_BAN` 중이면 403, `USER` 대상은 201 이다.
  - 하네스는 기존 `vi.mock('@/lib/db')` 방식을 쓴다.
- **위험**:
  - 신고 3건으로 글이 가려진다. 경쟁자가 무더기로 신고할 수 있지만, 가중치 기준·7일 기준·허위 신고 정지(E1-2)가 막는다(plan 11절).
  - 운영자가 72시간 안에 판정하지 않으면 구제된다(2.2).

### 2.2 E1-2 운영자 판정·제재·공개 기록 (M~L, 월 칸 2)
근거: plan 6.1.1·6.3 U15·6.4·6.5·14절.
- **운영자 판정 (fail closed)**: `auth.ts` 에 `isOperator(userId: string | null): boolean` 를 더한다. `process.env.ADMIN_USER_IDS` 를 쉼표로 나눠 trim 한 목록에 있는지만 본다. **변수가 없거나 비어 있으면 모두 false** 이고, 그러면 운영자 라우트는 403 이다. 값은 사람이 `.env` 에 넣는다(무인 세션은 `.env` 를 못 고친다).
- **`src/lib/revert-service.ts` (plan 9절)**: `revert/route.ts:81~123` 의 트랜잭션 본문을 `applyRevert(tx, { item, toRevision, editorId: string | null, summary })` 로 뺀다. 이 함수가 하는 일은 updateMany 경쟁 확인, EditHistory 생성, `lastActivityAt`, `recordEdit`, `voidRevertedContributions`, 알림이다. `editorId=null` 이면 `recordEdit` 를 부르지 않는다. 알림은 `actorId=null` 로 보낸다.
  - **라우트에 남는 검사**: 로그인, 제재, `contributionCount`(되돌리기 최소 기여), 시간당 한도, 보호 수준, `baseRevision` 409, 리비전 범위, URL 재검사, `checkEdit` 422.
  - **판정 경로가 건너뛰는 검사**: 기여·한도·보호·`baseRevision` 이다(plan 6.1.1 "최소 기여 조건은 적용하지 않는다").
  - **URL 재검사와 `checkEdit` block 은 `applyRevert` 안으로 옮긴다.** 그러면 라우트와 판정이 같은 검사를 거친다. S-1 의 `snapshotUrls` 교체도 한 곳만 고치면 된다.
    - 실패하면 `applyRevert` 가 `{ blocked: string[] }` 를 돌려준다. 라우트는 이것을 지금처럼 400/422 로 바꾼다. 판정은 되돌리지 않고 `operatorNote` 에 이유를 적는다.
  - 리팩터 커밋은 따로 낸다. 기존 `tests/protection.test.ts`·되돌리기 라우트 테스트가 그대로 통과해야 한다.
- **API**:
  - `GET /api/admin/cases`: `status='OPERATOR'` 인 사건을 `deadlineAt` 오름차순으로 돌려준다. 붙은 신고 수와 대상 요약(본문 앞 200자, 블라인드여도 운영자에게는 원문)을 같이 준다.
  - `POST /api/admin/cases/[id]/resolve` 의 요청은 `{ outcome: 'RESTORED' | 'REMOVED' | 'PENALIZED', note: string(1..500) }` 다. 사건이 이미 `RESOLVED` 면 409 다.
  - 판정 허용표는 순수 함수 `allowedOutcomes(targetType)`(jury-rules.ts)로 만든다. `USER`·`THEME` 은 `RESTORED`·`PENALIZED` 만 받고, 그 밖의 값은 400 이다.
  - `POST /api/admin/takedown` 는 법적 임시조치다(plan 6.5). 요청은 `{ targetType: 'POST' | 'POST_COMMENT' | 'COMMENT', targetId, reason }` 이고, `blindedAt` 과 `AuditLog { actor:'OPERATOR', action:'TAKEDOWN' }` 만 한다. 문서(`ITEM`) 임시조치는 W50 6절 1번 수동 절차(`isRemoved` + `takedown.md`)로 남는다(6절 결정 2).
- **판정 효과 (한 트랜잭션)**:
  - `RESTORED`:
    - `blindedAt = null` 로 되돌리고, 붙은 신고는 `DISMISSED` 로 바꾼다.
    - 그 신고자들마다 30일 안에 구제(`outcome='RESTORED'`, 운영자·배심 판정만 센다. 기한 초과 구제는 `operatorNote='EXPIRED'` 로 구분해 빼고 센다)로 끝난 사건 수를 센다. `shouldBanReporter` 가 참이면 `Sanction{kind:'REPORT_BAN'}` 를 만든다.
  - `REMOVED`:
    - 글·댓글은 `isRemoved=true` 로 바꾼다.
    - `ITEM` 이고 `revisionId` 가 현재 리비전이면 `applyRevert(tx, { toRevision: revisionId - 1, editorId: null, summary: '판정 #<caseId>: r<N>로 되돌림' })` 를 부른다.
    - `revisionId === 1`(문서 생성 자체가 위반)이면 되돌릴 리비전이 없다. 이때는 `Item.isRemoved=true` 다. 이 열은 "규칙 위반 제재 결과만" 담는다(`schema.prisma:234`). 만든 사람의 생성 기여는 `voidedAt` 으로 무효화한다.
    - 현재 리비전이 아니면 내용은 두고, 그 리비전 `editId` 의 `ContributionEvent.voidedAt` 만 채운다(plan 14절).
    - 붙은 신고는 `ACTIONED` 로 바꾼다.
  - `PENALIZED`:
    - `REMOVED` 와 같은 효과(USER·THEME 은 없음)에 더해, 대상 작성자에게 `Sanction{kind:'PENALTY', ...penaltyStep(prior)}` 를 만든다. `prior` 는 90일 안 `liftedAt=null` 인 PENALTY 수다.
    - `User.suspendedUntil` 은 `liftedAt=null` 인 제재 가운데 가장 늦은 `suspendedUntil` 로 다시 계산한다. 순수 함수 `recomputeSuspension(sanctions, now): Date | null` 로 만든다.
    - 분배 자격 필드는 저장만 한다(2단계 전에는 쓰지 않는다).
  - 공통:
    - 사건에 `status='RESOLVED'`, `outcome`, `operatorNote`, `resolvedAt` 를 채운다.
    - `AuditLog { actor:'OPERATOR', action:'CASE_RESOLVED', detail:{ outcome, note } }` 를 남긴다.
    - 대상 작성자에게 `CASE_RESOLVED` 알림 1건을 보낸다(`notificationsFor`, 받는 사람 1명 규칙). `notificationText` 에 문구를 더한다.
- **기한 처리**: `api/cron/lifecycle` 에 한 단계를 더한다. `status='OPERATOR'` 이고 `deadlineAt < now` 인 사건은 `RESTORED`(구제)로 닫고 `operatorNote='EXPIRED'` 를 적는다. 허위 신고로는 세지 않는다. 응답에 `casesExpired` 를 넣는다.
- **화면**:
  - `/admin/cases`: 운영자가 아니면 `notFound()` 를 부른다. 목록이 있고, 사건마다 결과 3개 라디오와 사유 입력이 있다. 사유는 "공개 기록에 그대로 실립니다"라고 안내한다.
  - `/moderation-log`: 공개 페이지다. `AuditLog` 를 최근순 50건씩 커서로 보여 준다. 표시하는 것은 시각, 주체(규칙/운영자), 동작, 대상 종류, 대상 링크(삭제된 대상은 id 만), 결과·사유다. 신고자·배심원 id 는 싣지 않는다. 머리에 규칙 한 문단을 둔다(`JURY_RULES` 상수를 import 해서 보여 준다. 신고자 3명·가중치 3.0·72시간·페널티 단계·허위 신고 정지).
  - 이 페이지로 가는 링크는 수요일 **H 문구** 작업(2.5)이 `layout.tsx` 푸터에 "공개 기록"으로 단다. H1 이 같은 푸터를 고치기 때문이다. E1-2 는 링크를 달지 않는다.
- **테스트(먼저)**:
  - `tests/jury-rules.test.ts` 에 `allowedOutcomes`·`recomputeSuspension` 을 더한다. 해제된 제재는 빼고 가장 늦은 만료를 고르며, 모두 지났으면 null 이다.
  - 새 `tests/admin-cases-route.test.ts`:
    - `ADMIN_USER_IDS` 가 없으면 403, 운영자가 아니면 403 이다.
    - `RESTORED` 는 `blindedAt` 을 풀고 신고를 `DISMISSED` 로 만든다. 30일 안 세 번째 구제면 `REPORT_BAN` 이 생긴다.
    - `PENALIZED` 는 prior 1 이면 step 2 이고 `suspendedUntil` 이 7일 뒤가 된다.
    - `ITEM` 의 `REMOVED` 는 최신 리비전이면 `editorId=null` 인 EditHistory 를 만든다. 중간 리비전이면 `voidedAt` 만 채운다.
    - `USER` 의 `REMOVED` 는 400, 이미 `RESOLVED` 면 409 다.
  - `tests/lifecycle-route.test.ts` 에 더할 것: 기한이 지난 `OPERATOR` 사건은 `RESTORED`·`EXPIRED` 로 닫히고, 그 사건은 허위 신고 집계에 들어가지 않는다.
- **검토**: E1-2 커밋 뒤 `docs/agents/security-reviewer.md` 관점으로 한 번 본다(운영자 판별, 블라인드 원문 노출, 공개 기록의 개인정보).
- **위험**:
  - 운영자 사유가 그대로 공개된다. 화면에서 경고하고 500자로 제한한다.
  - 판정 되돌리기가 이후 편집과 겹친다(최신이 아니면 내용을 두는 규칙으로 피한다).
  - `ADMIN_USER_IDS` 가 없으면 판정할 수 없고, 사건은 72시간 뒤 구제된다. dev 보고 "사용자 결정 필요"에 적는다.

### 2.3 E1-3 블라인드 적용 (M, 화 칸 1)
근거: plan 6.2 마지막 줄, 9절 "블라인드 적용 지점". 문서(`Item`)는 블라인드하지 않는다.
- **순수 함수** (`src/lib/comments.ts`): `visibleBody(row: { body: string; blindedAt: Date | null; authorId: string | null }, viewer: { id: string; operator: boolean } | null): string | null`. 블라인드가 아니면 `body` 를 준다. 블라인드면 작성자 본인과 운영자에게만 `body` 를 주고, 나머지에게는 `null` 이다. 화면은 `null` 이면 "신고로 가려진 글(판정 중)"을 보인다.
- **적용 파일**: `isRemoved` grep 33개 가운데 Post·PostComment·TalkComment 를 읽는 것만 고친다.
  - 화면: `components/{Board,PostThread,TalkThread}.tsx`, `theme/[slug]/post/[postId]/page.tsx`, `theme/[slug]/item/[itemSlug]/talk/page.tsx`, `theme/[slug]/page.tsx`(토론 탭 미리보기·답변 없는 추천 요청), `u/[id]/page.tsx`, `me/page.tsx`. 목록은 행을 남기고 본문·제목만 가린다(스레드 모양이 깨지지 않게). 게시판 글 제목도 가린다.
  - lib: `board.ts`·`comments.ts` 의 목록 함수에 `blindedAt` select 를 더한다.
  - API: `api/posts/[id]/{vote,comments}`, `api/post-comments/[id]/{vote,helpful}`, `api/talk/[commentId]/vote`, `api/items/[id]/talk`(답글 대상). 대상이 블라인드면 409 "판정 중인 글입니다." 를 돌려준다.
  - 검색: `search/page.tsx`·`api/search/route.ts` 가 글을 찾는다면 `blindedAt: null` 을 조건에 더한다(구현 때 확인).
  - 확인만 하는 파일: `recent.ts`·`upkeep-service.ts`·`sitemap.ts`. 글 본문을 내보내지 않으면 손대지 않는다.
- **개념글**: 블라인드된 글은 판정이 끝날 때까지 새로 개념글이 되지 않는다(투표 409 로 자연히 막힌다). 이미 `conceptAt` 이 있으면 그대로 둔다.
- **테스트(먼저)**: `visibleBody` 4건(블라인드 아님, 블라인드+타인, 블라인드+작성자, 블라인드+운영자). 라우트 테스트는 `post-route`·`comment-vote-route` 에 블라인드 대상 409 를 각 1건 더한다.
- **위험**: 원문이 다른 경로(검색 스니펫, OG 메타데이터, `generateMetadata`)로 샐 수 있다. `post/[postId]/page.tsx` 의 `generateMetadata` 도 `visibleBody` 를 거치게 한다. 12-06 점검이 지적한 "숨긴 문서가 다른 경로로 노출" 문제와 같은 종류다.

### 2.4 K ③④ `ink` 치환 (S, 화 칸 2)
근거: W50 2.8, W47 6절. 남은 것은 7파일 32건이다(12-06 grep).
- ③ `app/{search,rankings,how-ranking-works}/page.tsx` (25건), ④ `app/signin/page.tsx`·`app/themes/new/page.tsx`·`components/{ItemForm,ProposeThemeForm}.tsx` (7건)
- 치환 규칙은 `ref-design-system.md` 2.6 표다. `/25`·`/35` 는 W50 처럼 `fg-subtle` 로 한다(회고 2절 #5).
- **테스트**: 커밋마다 정규식 `-ink(/[0-9]+)?\b` 를 `src` 전체에 돌려 0건인지 dev 보고에 적는다. 가드 1번은 이번에 달지 않는다(2.10).
- 커밋은 ③·④ 두 개다.
- **데이터·API**: 없다.
- **위험**: 다크·라이트 대비를 무인 세션이 볼 수 없다. dev 보고에 "육안 미확인"을 적고, 사람 육안 확인(PROGRESS `[~]` 줄)을 거친 뒤에만 가드 1번·K-삭제로 간다.

### 2.5 H 문구 (H1 나머지·H3·H4) (S×3, 수 칸 1)
- **H1 범위는 grep 으로 정한다**: `rg -n "서브 갤러리|실시간 핫|레딧|위키피디아|운영자 추천|투명 랭킹 공식|r/Lifipedia|항목 \{" src`. 12-06 기준 결과는 `layout.tsx`(메타데이터 13·17, 푸터 80·82·83, 주석), `page.tsx`(115·133·179, 주석), `Header.tsx:39`, `Sidebar.tsx:104·107·110`(주석 포함), `MarkdownEditor.tsx:196·217`, `WikiLink.tsx:60`, `themes/page.tsx:86` 이다. 주석도 같이 바꾼다. 그래야 가드가 주석을 예외로 두지 않는다.
- **바꿀 문구** (12-06 확정 브랜드 컨셉, PROGRESS H1):
  - 검색창: "상황 갤러리, 문서, [[링크]] 검색"
  - 푸터 한 줄: "비교하고 찾는 수고는 저희가 줄여드릴게요." 링크는 "순위 산정 방식"·"+ 상황 갤러리 만들기"·"공개 기록"(`/moderation-log`, E1-2)
  - 메타데이터: 제목 "Lifipedia — 실사용자들이 픽한 아이템 정리", 설명은 히어로 한 줄과 같게
  - 섹션 머리: "실시간 핫 서브 갤러리" → "인기 상황 갤러리", "주요 서브 갤러리" → "주요 상황 갤러리"
  - 사이드바: "나만의 서브 갤러리" → "상황 갤러리 만들기"
  - 편집기: "위키피디아 렌더링 미리보기" → "미리보기", "연결하고 싶은 서브 갤러리나 제품명" → "연결할 문서 이름"
  - `WikiLink`: "위키피디아 연관 가이드" → "연결된 문서"
  - 목록 단위: "항목 N개" → "문서 N개"
  - 홍보 문구·구매 재촉 표현은 쓰지 않는다.
- **가드**: 새 `tests/copy-guard.test.ts` 를 만든다. `src/**/*.{ts,tsx}` 에서 GLOSSARY `_Avoid_` 가운데 오탐이 없는 다섯 개(`서브 갤러리`, `레딧`, `위키피디아`, `실시간 핫`, `운영자 추천`)가 0건이어야 한다. 실패 메시지에는 `파일:줄` 을 넣는다. `design-tokens.test.ts` 의 파일 순회를 재사용한다.
- **H3**: `item/[itemSlug]/page.tsx:152` 는 작성자가 없으면 "작성 …" 부분을 통째로 뺀다. 265행 "만든 사람"은 아래 H4 규칙을 따른다.
- **H4 표시 규칙 (E1 과 같이 정한다)**:
  - 지금 `editorId`·`createdById`·`authorId` 가 null 인 경우는 하나뿐이다. 기록이 없는 경우다(가져온 문서·시드). 계정 삭제 기능(W46-3)이 아직 없어서, 지금 화면의 "탈퇴한 사용자"는 모두 틀린 말이다.
  - E1-2 가 세 번째 경우를 만든다. 판정 되돌리기는 `editorId=null` 이고 요약이 `판정 #` 으로 시작한다.
  - 순수 함수 `personLabel(user: { name: string | null } | null, summary?: string | null): string` 를 둔다.
    - 사용자가 있으면 `name ?? '이름 없음'` 이다.
    - null 이고 요약이 `판정 #` 으로 시작하면 "판정(공개 기록)"이고, `/moderation-log` 로 링크한다.
    - 그 밖의 null 은 "기록 없음"이다.
  - 위치는 `src/lib/people.ts`(새 파일, 함수 하나)이고, 테스트는 `tests/people.test.ts` 3건이다.
  - 적용 대상은 grep `탈퇴한 사용자|작성자 정보 없음` 의 10곳이다(`recent`, `history`, `talk`, `theme/[slug]` 2곳, `post/[postId]` 2곳, `Board.tsx`, 문서 페이지 2곳).
  - **W46-3 에 남기는 제약**: 계정 삭제는 행을 지우지 않고 익명화한다(`name='탈퇴한 사용자'`, 연락처 비움). 그래야 null 이 "탈퇴"를 뜻하게 되지 않는다. W46-3 설계 때 이 줄을 옮긴다.
- **커밋**: H1+가드 / H3·H4.
- **데이터**: 없다.
- **위험**:
  - 문구 가드가 앞으로 정당한 문구(예: 외부 서비스 이름을 인용해야 하는 약관)를 막을 수 있다. 그때는 단어를 빼지 말고 해당 파일만 예외 목록에 넣고 이유를 주석으로 단다.
  - H4 의 "판정" 분기는 요약 문자열 접두어에 기댄다. E1-2 가 요약 형식을 바꾸면 깨진다. `people.test.ts` 가 E1-2 의 요약 상수를 import 해서 고정한다.

### 2.6 H2 좁은 화면 사이드바 + H8 목록 범위 (S+M, 수 칸 2)
- **H2**: `layout.tsx:72~74` 에서 `<Sidebar>` 를 `<main>` **뒤로** 옮기고, 넓은 화면에서만 `Sidebar` 루트에 `lg:order-first` 를 준다. DOM 순서가 본문 먼저이므로, 좁은 화면에서 키보드·스크린 리더 초점도 본문부터 간다(CSS `order` 만 쓰면 시각 순서와 초점 순서가 어긋난다). JS 는 필요 없다.
  - `details` 로 접는 것은 하지 않는다. 순서만 바꿔도 첫 화면을 본문이 차지하기 때문이다.
  - 모바일 검색 진입(BACKLOG P1)은 범위 밖이다.
  - **데이터**: 없다. **위험**: 넓은 화면에서 탭 순서가 본문 → 사이드바로 바뀐다. 의도한 변경이다(본문이 주 내용).
  - 테스트: 없다(클래스 한 줄). 화면 확인은 V 에서 사람이 375px·820px 로 본다. UX 검토(`ux-reviewer.md`)는 H 작업 뒤에 한 번 한다.
- **H8 남음 + H7 "문서 전체"**: `theme/[slug]/page.tsx:190` 의 `itemWhere` 는 자기 `themeId` 만 본다. 그래서 비리프 분류와 상황 갤러리의 목록·토론·최근 변경 탭이 비어 있다. 범위를 `scopeIds` 로 넓힌다.
  - 분류 갤러리: 자기 id + 모든 하위 분류 id 다. `taxonomy.ts` 에 `descendantIds(rootId, cats): string[]` 를 둔다. 비슷한 비공개 함수 `situation.ts` 의 `subtree` 가 있으면 그것을 내보내 재사용한다.
  - 상황 갤러리: 자기 id + 배치된 분류마다 그 분류와 하위 분류 id 다(ADR 0006, 배치는 어느 깊이든). 배치 조회는 `situation.ts` 의 기존 로더를 재사용한다.
  - `itemWhere = { themeId: { in: scopeIds }, isRemoved: false }`. 순위 탭(`rankTier`)은 그대로 자기 소분류만 본다. 순위의 단위는 소분류다.
  - 목록 행에 소분류 이름을 같이 보인다(다른 소분류 문서가 섞이기 때문).
  - **테스트(먼저)** `tests/taxonomy.test.ts`: `descendantIds` 가 손자까지 포함하고, 다른 대분류를 섞지 않고, 리프면 자기만 돌려준다.
- **위험**: 상황 갤러리에 배치가 많으면 `in` 목록이 길어진다(현재 배치는 142건). 목록은 이미 `LIST_MAX` 로 자른다. `// ponytail: in 목록, 수천 개가 되면 배치 조인 쿼리`.

### 2.7 G1 문서 생성 소분류 가드 + 분류 시드 키 + H5 (S×3, 목 칸 1)
- **데이터**: 스키마 변경은 없다. `seed.ts` 만 바뀐다.
- **소분류 가드 (ADR 0006 후속)**: `api/items/route.ts:47` 의 `theme` 조회에 `kind`·`parentId` 를 더한다.
  - `kind !== 'CATEGORY'` 이면 422 "문서는 소분류에서만 만들 수 있습니다." 를 돌려준다.
  - 소분류 판정은 두 조건을 모두 본다. 하위 분류가 없고(`isLeaf`), **깊이가 `MAX_CATEGORY_DEPTH`(3)** 여야 한다(`categoryPath(id, cats)?.length === MAX_CATEGORY_DEPTH`). 하나라도 어기면 같은 422 다.
    - 깊이까지 보는 이유: `isLeaf` 만 보면 하위 분류가 아직 없는 빈 중분류도 통과한다. 12-06 점검이 `taxonomy.ts` 이동 목적지에서 같은 결함을 지적했고, 그 지적은 수용됐다.
    - 구현 전에 `dev.db` 분류 169개 가운데 깊이 2 인데 자식이 없는 분류가 있는지 읽기 전용으로 센다. 그런 분류가 실제 소분류로 쓰이고 있으면 깊이 조건을 빼지 말고 dev 보고 "사용자 결정 필요"에 올린다.
  - 이것으로 ADR 0006 이 남긴 "상황 갤러리 문서 생성 경로를 막을지"를 **막는다**로 정한다. 버튼만 숨기면 API 로 우회된다. 기존 문서는 옮기지 않는다.
  - 문구 "정식 승격된 분류 갤러리에서만 위키를 작성할 수 있습니다"의 "위키"도 "문서"로 고친다.
  - 테스트(먼저) `tests/items-route.test.ts`(없으면 새로): 상황 갤러리 422, 중분류 422, **자식 없는 빈 중분류(깊이 2) 422**, 소분류 201.
- **분류 시드 모양**: `content/taxonomy.json` 은 `parseTaxonomySeed`(`situation.ts:199`)가 기대하는 모양과 다르다.

  | 구분 | 파일의 모양 | 함수가 기대하는 모양 |
  |---|---|---|
  | 분류 | 중첩 `children` | 평평한 목록 + `parent` |
  | 상황 이름 | `situationSlug` | `slug` |
  | 배치 | `placements` | `categories` |

  - `content:check` taxonomy 오류 14 는 상황 14개마다 "slug·name 이 없습니다"가 하나씩 나온 것으로 본다. 배치와 하위 분류는 지금 아예 검사되지 않는다.
  - 고칠 곳: `situation.ts` 에 순수 함수 `normalizeTaxonomySeed(raw)` 를 둔다. 하는 일은 셋이다. 중첩 `children` 을 평평하게 펴고 `parent` 를 채운다. `situationSlug` 는 `slug` 로 받는다. `placements` 는 `categories` 로 받는다.
  - `parseTaxonomySeed` 는 이 함수를 먼저 거친다. 원래 평평한 모양도 그대로 받는다.
  - 파일은 바꾸지 않는다. 안티의 파일이고, `scripts/import-taxonomy.ts` 가 이미 이 모양으로 돈다. 그 스크립트에 같은 변환이 있으면 대화형 세션이 이 함수를 쓰게 바꾼다(`scripts/` 는 무인 금지).
  - 테스트(먼저):
    - 중첩 3단 + `situationSlug` + `placements` 시드는 오류 0 이다.
    - 손자 분류를 가리키는 배치도 통과한다.
    - 없는 분류를 가리키는 배치는 오류다.
    - 깊이 4 는 오류다.
  - 고친 뒤 `npm run content:check -- content/taxonomy.json` 결과를 dev 보고에 붙인다. 0 이 아니면 남은 오류를 그대로 적는다(파일의 실제 결함일 수 있다).
- **H5**: `prisma/seed.ts:226` 의 `followerCount: spec.followers` 를 뺀다(기본값 0).
  - 이유: `follow/route.ts:36` 은 팔로우할 때마다 `ThemeFollow` 행 수로 `followerCount` 를 다시 센다. 그래서 컬럼만 0 으로 두면 다음 팔로우 때 시드 행이 다시 숫자로 나온다. 표시를 실제 행 수로 바꾸는 쪽도 같은 시드 행을 센다.
  - 시드가 가짜 팔로우 행을 만들면 그 생성도 뺀다. 시드 사용자의 투표·문서는 그대로 둔다(다른 테스트 데이터).
  - `dev.db` 에 남은 시드 팔로우 행을 지우는 일은 **사람**이 한다(DB 수정).
  - `followerCount` 컬럼은 지우지 않는다.
  - 승격 cron(`lifecycle/route.ts:23`)도 이 수를 읽는다. 시드 갤러리는 이미 `ACTIVE` 라 영향이 없다.
- **위험**:
  - 기존 라우트 테스트나 시드가 상황 갤러리·중분류에 문서를 만들고 있으면 깨진다. 깨진 테스트는 소분류 픽스처로 바꾼다. 가드를 느슨하게 만들지 않는다.
  - 정규화가 파일의 진짜 결함(없는 분류 배치)을 새로 드러낼 수 있다. 그러면 안티에게 피드백으로 넘긴다.

### 2.8 S-1 출처 순수 함수·리비전·필터 (M, 목 칸 2)
근거: W47 5.1~5.3·5.6·5.7. **아래는 W47 이후 바뀐 것만 적는다.** 나머지는 W47 5절 그대로다.
- `src/lib/sources.ts`: W47 5.2 그대로(`SOURCE_KINDS`, `sourceSchema`, `parseSources`, `sourceRefsToMarkdown`). `httpUrl` 은 `api.ts` 에서 가져온다. prisma 가 딸려오면 W47 5.2 대로 옮긴다.
- `wiki.ts`: `EDITABLE_FIELDS` 끝에 `'sources'` 를 더하고, 빈 출처는 `canonicalJson` 에서 뺀다(해시 호환). `toSnapshot` 은 `sources ?? []` 다(W47 5.3).
- **`snapshotUrls(snapshot)`**: E1-2 가 `revert-service.ts` 의 `applyRevert` 로 옮긴 인라인 URL 추출을 이 함수로 바꾼다. imageUrl + purchaseLinks + sources 다. 라우트와 판정이 같이 쓴다.
- **편집 필터 (L 이후 새로 생긴 것)**: `edit-filter.ts` 의 `checkEdit` block 은 지금 구매 링크·본문 세 필드의 **새로 추가된** URL 만 본다. 여기에 `sources[].url` 을 더한다. 새로 넣은 출처의 단축 URL 도 block 이다. `Snap` 타입에 `sources` 를 더한다.
- **각주 링크**: `sourceRefsToMarkdown` 이 만드는 `#src-n` 은 L 의 `linkKind` 에서 `anchor` 로 분류된다. 같은 창 링크이고 ↗ 가 없다. S-2 의 `<sup>` 처리는 `WikiMarkdown` 의 anchor 분기 안에 둔다.
- **API·폼·화면은 S-2 다.** 이번 커밋 뒤에도 `sources` 를 쓰는 경로가 없어 모든 문서가 `[]` 다. 해시 호환 테스트가 이를 보장한다.
- **테스트(먼저)**: W47 5.6 의 `sources.test.ts`·`wiki.test.ts`·`contribution.test.ts` 항목에 더해 `edit-filter.test.ts` 를 쓴다. 새 출처의 `bit.ly` 는 block 이고, 원래 있던 출처는 통과한다.
- **사람·대화형 몫**: 콘텐츠 JSON 의 `sources` 를 `Item.sources` 로 옮기는 일은 `content:import`(`scripts/`)라 W46-2 에서 대화형 세션이 한다.
- **데이터**: 컬럼은 E1-1 이 이미 만든다. S-1 은 스키마를 바꾸지 않는다.
- **위험**:
  - 해시 호환 예외가 하나 늘어난다(W47 5.7). 옛 식 해시와 같은지를 테스트로 고정한다.
  - `EDITABLE_FIELDS` 가 늘면 `buildDiff`·`changeTags` 에 새 필드가 나타난다. 빈 출처끼리는 변경으로 잡히지 않는지 `changedFields` 테스트로 확인한다.

### 2.9 S-2 출처 API·폼·각주 화면 (M, 남는 칸 ①)
W47 5.4·5.5 그대로다. 바뀐 점:
- 편집 폼은 K④ 뒤의 `ItemForm.tsx` 를 고친다(이미 토큰 클래스).
- 출처 링크의 `rel` 은 L 의 외부 링크와 같게 `noopener noreferrer nofollow ugc` 로 한다.
- 출처 0개 안내 문구는 "출처가 없습니다. 편집에서 추가할 수 있습니다." 그대로다.
- 테스트: `edit` 라우트가 `sources` 를 빠뜨리면 400 이다(필수). `items` 생성은 기본값 `[]` 다.
- **데이터**: 없다(E1-1 컬럼).
- **위험**:
  - 편집 API 의 `sources` 를 필수로 바꾸면 열려 있던 옛 편집 화면이 400 을 받는다. 폼과 API 를 같은 커밋에 넣는다. 오류 문구는 "새로고침 후 다시 편집해 주세요"다.
  - 출처 링크 스팸은 `nofollow`·편집 한도·12개 상한·`checkEdit` 차단 도메인(S-1)으로 막는다.

### 2.10 W52 로 넘기거나 막힌 것
| 항목 | 상태 | 이유 |
|---|---|---|
| 가드 1번 + K-삭제 | `[~]` 사람 육안 확인 뒤 | W50 회고 4.3. 사람이 다크·라이트·375px 를 보고 PROGRESS 에 한 줄 적으면 `[ ]` 로 바꾼다 |
| W3 목록 3종(90일 미편집·답변 없는 추천 요청·나가는 링크 없음) | 남는 칸 ②, 못 하면 **W52 첫 칸 고정** | 세 번째 이월이다. `upkeep.ts`·`upkeep-service.ts` 에 함수 셋을 더한다. 기준 상수는 `UPKEEP_RULES.STALE_DAYS = 90` 이다. "나가는 링크 없음"은 본문에 `[[` 가 없는 문서다. "답변 없는 추천 요청"은 `board.ts` 의 기존 `unanswered` 쿼리를 재사용한다. 토막 목록 정렬은 `updatedAt` 오름차순이다(오래 방치된 것 먼저, 11-25 답신 2). `contribute/page.tsx:76` 의 "다음 주에 추가합니다"는 이때 지운다 |
| W5-6 보호 중 문서 목록 | 남는 칸 ③ / W52 | `loadProtection` 이 문서마다 `rankTier` 를 부른다. 일괄 쿼리 설계가 먼저다(W49 7절). P2 |
| E1 1b(추첨·투표·집계·이의·자동 전환) | W52 이후 | 1a 를 운영해 본 뒤에 한다(plan 12절). 테이블은 이번에 만든다 |
| V 첫 화면 점검 | `[~]` 대화형·사람 | G-대화형 ② 는 12-06 에 끝났다(`scripts/import-taxonomy.ts`). ③ 은 G1 의 시드 정규화로 `content:check` 쪽이 풀린다. 남은 선행은 없다. 이번 주 대화형 세션이 한다 |
| W49 7절 표(문서 이동·문서 단위 주시·감사 표시·편집 요청·문서 비교·위키링크 테이블) | 이번 주 고르지 않음 | 8칸이 찼다. 이번 주 스키마 커밋에 넣지 않았으므로 다음 `db:push` 묶음 때 고른다 |

## 3. 순서·의존성·요일표
```
E0 가드 ──> E1-1(스키마, sources 컬럼 포함) ──> [사람 db:push] 
E1-1 ──> E1-2(revert-service, 판정) ──> E1-3(블라인드 적용)
E1-2 ──> H4(personLabel 의 "판정" 분기)        ※ H4 는 E1-2 요약 형식만 쓴다
K③④ ──> S-2(ItemForm)
S-1 ──> S-2
K③④ ──> [사람 육안 확인] ──> 가드 1번 ──> K-삭제
G1(시드 정규화) ──> V(대화형·사람)
E1-2(/moderation-log) ──> H 문구(푸터 링크)
```

| 요일 | 칸 1 | 칸 2 |
|---|---|---|
| 월 12-7 | E1-1 | E1-2 |
| 화 12-8 | E1-3 | K ③④ |
| 수 12-9 | H 문구(H1·H3·H4) | H2 + H8 목록 범위 |
| 목 12-10 | G1(+H5) | S-1 |
| 금 12-11 | 회고 | — |
| 남는 칸 | S-2 → W3 목록 3종 → W5-6 | |

E1-2 가 넘치면(가장 큰 칸) E1-3 이 화요일 칸 2 로 밀리고, K③④ 부터 뒤가 하루씩 밀린다. 목요일에 못 한 것은 W52 로 간다.

## 4. 변경 파일 표 (예정, 구현 때 `grep` 으로 확인)
| 작업 | 신규 | 수정 | 테스트 |
|---|---|---|---|
| E1-1 | `src/lib/moderation-service.ts` | `prisma/schema.prisma`, `jury-rules.ts`, `api/reports/route.ts` | `jury-rules.test.ts`, `reports-route.test.ts` |
| E1-2 | `src/lib/revert-service.ts`, `api/admin/cases/route.ts`, `api/admin/cases/[id]/resolve/route.ts`, `api/admin/takedown/route.ts`, `app/admin/cases/page.tsx`, `app/moderation-log/page.tsx` | `auth.ts`, `jury-rules.ts`, `revert/route.ts`, `cron/lifecycle/route.ts`, `notify.ts` | `admin-cases-route.test.ts`(새), `lifecycle-route.test.ts`, 되돌리기 테스트 |
| E1-3 | — | 2.3 목록 | `comments.test.ts`, `post-route`, `comment-vote-route` |
| K③④ | — | 2.4 의 7파일 | grep 0건 |
| H 문구 | `src/lib/people.ts`, `tests/copy-guard.test.ts` | 2.5 grep 결과 파일 | `people.test.ts`, `copy-guard.test.ts` |
| H2+H8 | — | `Sidebar.tsx`, `theme/[slug]/page.tsx`, `taxonomy.ts` | `taxonomy.test.ts` |
| G1 | — | `api/items/route.ts`, `situation.ts`, `prisma/seed.ts` | `items-route.test.ts`, `situation.test.ts` |
| S-1 | `src/lib/sources.ts` | `wiki.ts`, `edit-filter.ts`, `revert/route.ts` | `sources.test.ts`, `wiki.test.ts`, `edit-filter.test.ts`, `contribution.test.ts` |

## 5. 용어 (GLOSSARY)
- "블라인드"·"판정"·"배심원"은 이미 있다. 화면 문구는 이 말만 쓴다("숨김"·"처분" 금지).
- E1-2 커밋에서 "보상과 신고" 절에 셋을 등록한다.
  - **사건**: 신고가 기준에 도달하면 열리는 판정 단위. 대상 하나에 열린 사건은 하나다. _Avoid_: 티켓, 케이스.
  - **제재**: 판정으로 확정된 페널티와 신고 정지. _Avoid_: 징계, 벌점.
  - **공개 기록**: 규칙·운영자의 모든 조치를 남기는 공개 목록(`/moderation-log`). _Avoid_: 감사 로그(화면 문구에서).
- S-2 커밋에서 "편집과 신뢰" 절에 **출처**를 등록한다. 정의: 문서의 사실 근거 링크(종류·확인일). 본문 `[^n]` 각주로 이어진다. _Avoid_: 레퍼런스, 소스.

## 6. 사용자 결정 필요 (기본값으로 진행한다)
1. **`ADMIN_USER_IDS` 값.** 운영자 계정 id 를 `.env` 에 넣는 일은 사람이 한다. 기본값은 비어 있음이다. 그러면 판정 화면은 403 이고, 열린 사건은 72시간 뒤 구제된다(fail closed).
2. **문서(`ITEM`) 임시조치.** 1a 의 임시조치 라우트는 글·댓글만 가린다(문서에는 블라인드가 없다, U11). 기본값은 문서 권리침해를 W50 6절 1번 수동 절차(`isRemoved` + `takedown.md`)로 처리하고, E1-2 뒤에는 그 기록을 `AuditLog` 에 사람이 한 줄 옮기는 것이다. 문서용 임시조치 라우트가 필요하면 말해 달라.
3. **`db:push` 한 번에 E1·S·JurySeat 를 묶는 것**(1.1 #2·#3). 반대하면 S 컬럼만 빼서 S-2 직전에 두 번째 `db:push` 를 한다.
4. **상황 갤러리·중분류에서 문서 생성을 API 로도 막는 것**(G1, ADR 0006 이 후속으로 남긴 질문). 기본값은 막는 것이다. 소분류가 아니면 422 다. 기존 문서는 옮기지 않는다.
5. W50 에서 넘어온 것(변화 없음): L 의 `aff8c28`(저장된 단축 URL 링크를 글자로 보임) 유지 여부와 `mailto:`, OAuth 토큰 컬럼, 처리방침·약관 사실 4가지, 11-23 EGM 결정 1·3·4·5·6, `imageUrl` 방침.

## 7. 원칙 점검
- **ADR 0006**: H8 목록 범위와 G1 은 "문서는 소분류에만, 상황 갤러리는 배치로 보여 준다"를 따른다. 순위 탭은 넓히지 않는다(순위의 단위는 소분류). W50 설계서 5절이 인용한 ADR 0002 는 0005 와 0006 으로 두 번 대체됐다. 이 문서는 0006 만 인용한다.
- **ADR 0001**: 이번 주 작업 가운데 순위 점수를 바꾸는 것은 없다. 조회수를 넣는 곳도 없다.
- **ADR 0004·U15**: 운영자 판정은 초기 예외이고, 모든 조치를 `/moderation-log` 에 공개한다. 운영자는 점수·순위·배심원 배정에 접근하는 경로가 없다. 판정 효과는 규칙 함수(`penaltyStep`·`shouldBanReporter`·`allowedOutcomes`)가 정한다.
- **운영자 큐레이션 금지**: 블라인드는 신고 기준(상수)이 정하고, 운영자는 판정만 한다. 임시조치만 예외이고 공개 기록이 남는다.
- **보안**: 운영자 판별은 fail closed 다. 블라인드 원문은 작성자·운영자에게만 간다. 공개 기록에는 신고자 id 를 남기지 않는다. 검토는 E1-2·E1-3 뒤 `security-reviewer.md` 관점, H 뒤 `ux-reviewer.md` 관점으로 한다.

## 8. 위험 요약
| 위험 | 대응 |
|---|---|
| E1-2 가 한 칸을 넘는다 | `revert-service` 리팩터를 첫 커밋으로 떼어 낸다. 넘치면 화요일 칸 1 로 민다 |
| `db:push` 전 `dev.db` 와 코드 불일치 | 무인 세션은 임시 DB 로 build 를 확인한다. 배포는 `db:push` 뒤에만 한다. dev 보고에 "dev.db 미반영"을 적는다 |
| 운영자 미지정으로 사건이 모두 구제 | 6절 결정 1. 공개 기록에 `EXPIRED` 로 남아 보인다 |
| 블라인드 원문이 메타데이터·검색으로 샌다 | 2.3 위험 항목, `generateMetadata` 포함 |
| 문구 가드가 정상 문구를 막는다 | 오탐이 없는 다섯 단어만 넣었다. 늘릴 때는 GLOSSARY `_Avoid_` 를 근거로 한다 |
| 육안 확인 5주째 공백 | V 의 선행이 G1 로 풀린다. 가드 1번·K-삭제를 사람 확인 뒤에 둬서 확인을 강제한다 |

## 9. EGM 검토 반영 (2026-12-07, 2절과 다르면 이 절이 우선)

### 9.1 값과 스키마
- 사건 `status`: 1a 는 `OPERATOR`·`RESOLVED` 만 쓴다. `outcome`: `RESTORED`·`REMOVED`·`PENALIZED`·`EXPIRED`(cron 만).
- `Sanction.kind='PENALTY'`: `step`·`suspendedUntil`(0일이면 null)은 `penaltyStep(prior)` 값. `rewardBanPeriod` 는 `YYYY-MM`, `rewardBanCategoryId` 는 1단계 조치일 때 대상 분류 id.
- `Sanction.kind='REPORT_BAN'`: `step=1`, `suspendedUntil=null`(계정 정지가 아니다). 유효 기간은 `createdAt + REPORT_BAN_DAYS(14)`.
- 상수 추가(`JURY_RULES`): `CASE_DEADLINE_HOURS=72`, `REPORT_WINDOW_DAYS=30`.
- 신고 대상: `COMMENT`=`TalkComment`, `POST_COMMENT`=`PostComment`, `POST`=`Post`.
- E1-1 스키마는 2.1 목록에 `EditHistory.caseId String?` 를 더한다. `JurySeat`·`Item.sources` 선반영은 유지(결정 3).

### 9.2 판정
- 집계: 30일 안의 `OPEN`·미배정 신고만. 같은 대상의 사건에 30일 안에 쓰인 신고자는 다시 세지 않는다.
- **운영자(`ADMIN_USER_IDS`)가 없으면 사건은 열되 블라인드하지 않는다.**
- 신고 생성과 사건 개설은 한 트랜잭션. 전이는 `updateMany(where {id, status:'OPERATOR'})` count 1 일 때만.
- `resolveCase` 하나를 판정 라우트와 cron 이 같이 쓴다. `EXPIRED` 는 블라인드 해제 + 신고 `DISMISSED` + 공개 기록(`actor:'RULE'`)만 하고, 신고 권한 정지 집계와 알림이 없다.
- `AuditLog` 에 `TAKEDOWN` 이 있는 대상은 구제해도 블라인드를 풀지 않는다.
- 본인이 작성했거나 신고한 사건은 판정할 수 없다(403).
- `USER` 사건은 개설을 공개 기록에 남기지 않는다.
- `applyRevert` 반환: `{ ok:true, revision }` 또는 `{ ok:false, status:400|422, error, block? }`.

| 대상 | 작성자 | 허용 결과 | `REMOVED`·`PENALIZED` 의 내용 효과 |
|---|---|---|---|
| `POST`·`POST_COMMENT`·`COMMENT` | `authorId` | 셋 | `isRemoved=true` |
| `ITEM`, 신고 리비전 = 최신 > 1 | 그 리비전 `editorId` | 셋 | 직전 리비전으로 되돌림. 막히면 기여만 무효 |
| `ITEM`, 신고 리비전 = 1 = 최신 | `createdById` | 셋 | `Item.isRemoved=true` + 생성 기여 무효 |
| `ITEM`, 신고 리비전 < 최신 | 그 리비전 `editorId` | 셋 | 내용 유지, 그 기여만 무효 |
| `USER` | 대상 자신 | `RESTORED`·`PENALIZED` | 없음 |
| `THEME` | `proposerId` | `RESTORED`·`PENALIZED` | 없음 |

내용을 바꾸지 못한 경우는 공개 기록 `detail.applied=false` 로 남긴다. 기여를 무효화한 사용자는 `recomputeTrust` 한다.

### 9.3 E1-3·H·S-1
- E1-1~3 은 한 배포 단위다.
- E1-3: 서버에서 가린 뒤 넘긴다(원문을 클라이언트 컴포넌트에 넘기지 않는다). 제목도 가린다. 블라인드를 읽는 화면은 `force-dynamic`. 알림 화면·`api/notifications` 도 본문을 내보내는지 확인한다.
- H4: `personLabel` 은 `{ text, href? }` 를 돌려주고, "판정" 분기는 `EditHistory.caseId` 로 정한다(2.5 의 요약 접두어 방식은 쓰지 않는다).
- H8: 여러 소분류가 섞인 목록에는 `top` 정렬을 두지 않는다. `descendantIds` 는 `taxonomy.ts`.
- H5: `seed.ts` 의 `ThemeFollow` 생성도 뺀다.
- S-1: 빈 출처(`[]`·null·없음)는 해시·diff·변경 필드에서 없는 것으로 본다.
- 누락 파일: H2 `layout.tsx`, H8 `situation.ts`, E1-2 `GLOSSARY.md`, G1 `taxonomy.ts`·`GLOSSARY.md`.

### 9.4 약어
E0 배심 규칙 순수 함수, E1 신고 1a, S 출처, K `ink` 색 치환, H 12-06 화면 지적, G1 분류 가드·시드, V 첫 화면 점검.
