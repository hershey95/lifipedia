# W50 설계서: 수용 수정 · 이번 달 인기 문서 · 신고 1a 착수 (11/30~12/6)

작성: 2026-11-29 일요일 무인 설계 세션 (Claude). 코드는 수정하지 않았다.
기준: `ROADMAP.md` "W50 순서"(11-27 대화형 점검), `PROGRESS.md` W50 절. 이 설계서는 그 항목을 모두 담는다. 빼지 않았고, 바꾼 것은 1절에 이유를 적었다.
근거: W49 회고 4절 #1~8(`reviews/retro/2026-W49-retro.md`), `BACKLOG.md` 11-28 절 권고 0~4, 수용 답신 `inbox/gemini/2026-11-24·25-feedback-response.md`, `plan-reward-jury.md`(7.1, 6절, 8~10절, 12절), ADR 0001·0003·0004, `2026-W47-community-sources.md` 5·6절.

## 0. 이번 주 규칙 (W49 와 달라진 것)
1. **"build 미확인" 규칙은 없앴다**(회고 4절 #1). W49 설계서 6절의 "원인을 찾느라 시간을 쓰지 않는다"는 옮기지 않는다. 세션의 `npm run build` 가 실패하면 그날 원인을 재현해 dev 보고에 적는다. 무인 세션의 임시 DB 도 스키마를 올린다(50085fd). "사람이 해야 한다"는 요청을 두 번째로 쓸 때는 어느 DB·어느 로그인지 다시 확인한 다음에만 쓴다.
2. **하루 2작업**(회고 4절 #6, `weekly-dev.sh` 한도). 요일표(3절)는 이 한도에 맞춰 짰다.
3. **커밋마다** `npx tsc --noEmit` 와 `npx vitest run` 을 돌린 뒤 커밋한다(회고 4절 #7). 작업마다 커밋을 나눈다.
4. 리서치 산출물 경로는 `docs/research/` 다(회고 4절 #5). 이번 주 작업 가운데 리서치를 기다리는 것은 없다.
5. 무인 세션은 `[~]` 줄과 "대화형만"·"사람만" 줄을 집지 않는다. 첫 `[ ]` 규칙은 그대로다.

## 1. ROADMAP 표 대비 바뀐 것과 이유
ROADMAP W50 순서: A → B → C → D → K, E·S 는 그 뒤.

| # | 변경 | 이유 |
|---|---|---|
| 1 | B 와 C 사이에 **L 링크 안전**(`//host`·`#` 링크, 본문 링크 차단 도메인, 편집 필터 규칙 공개 문단)을 넣는다 | 회고 4절 #3·#4, BACKLOG 11-28 권고 2. `//host` 는 보안 결함(P1)이고 S(각주) 착수 전에 필요하다. 셋 다 S 규모라 한 칸에 들어간다 |
| 2 | A 의 "테마" 문구 범위를 `search/page.tsx` 에서 **사용 중인 화면 전체**로 넓힌다 | BACKLOG 11-28 권고 1. 한 파일만 고치면 같은 수용 항목이 다시 나온다 |
| 3 | `.dockerignore` 의 `**/*.db` 수정을 A 날짜에 따로 커밋으로 붙인다(A0) | BACKLOG 권고 0. 한 줄짜리이고 NAS 배포 전에 필요하다. `scripts/` 밖이라 무인 세션도 고칠 수 있다 |
| 4 | E 를 **E0**(스키마 없는 순수 함수 `jury-rules.ts`)과 **E1**(스키마·서비스·운영자 판정 경로)로 나누고, **E0 을 K 앞**에 둔다 | 신고를 처리할 수단이 없는 것이 P0 이다(BACKLOG 11-28). E0 은 스키마가 없어 `db:push` 를 기다리지 않는다. K 는 104곳이라 W50 안에 어차피 다 못 끝낸다. 남은 칸은 사용자에게 가치가 큰 P0 쪽에 먼저 쓴다 |
| 5 | **E1·S·K 의 나머지는 W51** 로 넘긴다 | 하루 2작업 × 월~목 = 8칸이다. A0·A·B·L·C·D·E0·K 그룹 둘이면 칸이 다 찬다. E1 은 `db:push` 시점이 정해져야 한다(4절 #8, 사용자 결정 1). S 는 L 뒤이고 역시 스키마 추가다 |
| 6 | 첫 화면 점검(V)을 큐에 넣는다. **대화형·사람만** 한다 | 회고 4절 #2. 시드 import 래퍼(G-대화형 ②③)가 먼저 있어야 한다 |
| 7 | 이월 항목을 정리한다(2.9 표) | 회고 4절 #3. 큐에 없는 이월은 `[ ]` 로 올리거나 이유를 적고 버린다 |

W49 설계서 10.1 #6 은 운영자가 글을 가리는 라우트를 "운영자 권한 기능 비채택"을 이유로 큐에서 뺐다. 그 결정은 **사용자 결정 U15(2026-11-26)와 ADR 0004 로 대체됐다.** 서비스 초기에는 운영자가 판정하고(`ADMIN_USER_IDS`), 모든 판정은 `AuditLog` 에 공개한다. 그래서 E1 의 운영자 판정 경로는 위 결정과 부딪치지 않는다.

## 2. 작업별 설계
모든 작업은 테스트를 먼저 쓴다(`tdd`). 테스트는 공개 경계(순수 함수, 라우트 응답)에서만 한다. 아래 줄 번호는 2026-11-29 HEAD(`396fd65`) 기준이다. 구현할 때 `grep` 으로 다시 확인한다.

### 2.1 A0 `.dockerignore` 백업 DB 제외 (S, 월)
- **PROGRESS 에서는 A 줄에 합쳐 있다**: `weekly-dev.sh:29` 는 첫 `[ ]` 부터 **줄 수로** 하루 2개를 센다. 한 줄짜리 작업에 칸 하나를 쓰지 않으려고 A 와 한 줄로 두고, 커밋만 나눈다.
- **변경**: `.dockerignore:13~15` 에 `**/*.db` 와 `.env.*` 를 더한다. 기존 줄은 그대로 둔다. `!.env.example` 처럼 예외가 필요한 파일이 있는지 `git ls-files` 로 먼저 확인한다.
- **테스트**: 없다(설정 파일). 이미지를 빌드해 확인하는 일은 사람이 NAS 배포 때 한다. dev 보고에 "이미지 미빌드"로 적는다.
- **위험**: `prisma/schema.prisma` 는 확장자가 달라서 영향이 없다. `Dockerfile:43` 의 `COPY /app/prisma` 는 그대로다.

### 2.2 A 수용 수정 1 (S~M, 월)
출처: 11-24 답신 1·3, 11-25 답신 3. 판정은 답신에 있고 여기서 다시 판정하지 않는다.
- **`safeDecode`**: `safeDecode(s: string): string | null`. 이 함수는 try/catch 로 `decodeURIComponent` 를 감싸고, 실패하면 `null` 을 돌려준다. 새 파일은 만들지 않는다. 경로를 다루는 기존 lib(예: `src/lib/api.ts`)가 있는지 `grep` 으로 찾아 거기에 둔다. 호출하는 곳은 `null` 이면 `notFound()` 를 부른다.
  - 호출처 12곳(`grep decodeURIComponent src`): `gallery/[slug]/page.tsx:6`(리다이렉트, `null` 이면 `notFound()`), `theme/[slug]/page.tsx:33`, `[tier]/page.tsx:18,36`, `item/[itemSlug]/page.tsx:34~35`, `edit/page.tsx:16`, `history/page.tsx:26`, `talk/page.tsx:24`, `item/new/page.tsx:12`, `post/[postId]/page.tsx:45`, `post/new/page.tsx:14`.
  - `loadTheme`·`loadItem` 처럼 `generateMetadata` 와 함께 쓰는 함수에서는 그 함수 안에서 한 번만 처리한다.
- **"테마" 문구**: 화면과 API 오류 문구의 "테마"를 **분류 갤러리** 또는 **상황 갤러리**로 바꾼다. 어느 쪽인지 알 수 없는 곳(두 종류를 함께 다루는 목록·오류)은 "갤러리"를 단독으로 쓰지 않고 "분류·상황 갤러리"로 쓴다.
  - 범위: `search/page.tsx:66,69`, `theme/[slug]/page.tsx`(119 메타데이터, 267 제안 단계, 279 휴면), `themes/page.tsx:7,42,45`, `themes/new/page.tsx:10`, `not-found.tsx:11~12`, `me/page.tsx:188`, `signin/page.tsx:22`, `how-ranking-works/page.tsx:110~113`, `FollowButton.tsx:49`, `api/items/route.ts:51~53`. 마지막에 `grep -rn "테마" src --include=*.tsx --include=*.ts` 결과를 dev 보고에 붙인다.
  - **제외**: 안 쓰는 컴포넌트 5개(`FullScreenInteractiveUniverse`·`MindMapCanvas`·`MindMapDrawer`·`ThemeExplorer`·`GalleryFeed`). 삭제를 사용자에게 묻는 중이다(6절 결정 3). 코드 식별자(`Theme`, `/themes` 라우트)와 주석은 바꾸지 않는다.
- **배지**: `Header.tsx:62` 알림 배지의 `text-[10px]` 를 `text-xs` 로 바꾼다. 다른 `text-[9~11px]` 34줄은 범위 밖이다(BACKLOG P2 대비 항목).
- **테스트(먼저)**: `safeDecode('%E0%A4%A')` 는 `null`, `safeDecode('%EC%BA%A0%ED%95%91')` 은 `'캠핑'`, 평문은 그대로 돌려준다. 페이지 `notFound()` 연결은 라우트 테스트를 새로 만들지 않고 타입과 build 로 확인한다.
- **커밋**: `safeDecode` 하나, 문구·배지 하나로 나눈다.
- **위험**: Next 라우터가 잘못된 `%` 를 먼저 400 으로 거르는지는 확인하지 않았다(11-24 답신). 걸러지더라도 해가 없다.

### 2.3 B 수용 수정 2 (S~M, 월)
출처: 11-24 답신 2·3, 11-25 답신 1·3.
- **"모두 읽음"**: `notifications/page.tsx:31` 은 `take: PAGE_SIZE` 로 가져온 50건 안에서만 안 읽은 알림을 센다. 그래서 51번째부터 안 읽은 알림이 남아 있어도 버튼이 사라진다. `prisma.notification.count({ where: { userId: me.id, readAt: null } })` 로 바꾼다(`layout.tsx:61` 의 헤더 배지와 같은 기준).
- **`safeLinks`**: `item/[itemSlug]/page.tsx:84` 의 인라인 필터를 순수 함수 `safeSnapshotLinks(raw: unknown): { label: string; url: string }[]` 로 뺀다. 조건은 배열인지, `label` 이 비어 있지 않은 문자열인지, `url` 이 `httpUrl` 을 통과하는지다. 둘 곳은 `src/lib/revision.ts`(스냅샷 처리)이고, 구현할 때 확인한다. 렌더하는 `<li key>` 는 `${i}-${url}` 로 바꾼다.
- **라우트 테스트 보강**:
  - 되돌리기 라우트(`api/items/[id]/revert/route.ts:118`): 되돌린 사람과 되돌려진 리비전의 편집자가 다르면 `EDIT_REVERTED` 알림 1건, 같으면 0건. 하네스는 `tests/protection.test.ts` 를 재사용한다.
  - `cron/lifecycle`: `CRON_SECRET` 이 틀리면 401(또는 지금 코드가 돌려주는 거부 코드), 맞으면 90일 지난 알림의 `deleteMany` 를 부르고 응답에 `notificationsDeleted` 가 있다.
  - 댓글 투표(`tests/comment-vote-route.test.ts`): 지금 고정돼 있는 `isSuspended` 목과 `count` 목(360)을 풀어 세 경우를 더한다. 제재 중이면 403, 한도 경계 119 는 통과·120 은 429, 답글은 개념글이 되지 않는다. 문서 투표 라우트(`tests/vote-route.test.ts`)는 이미 4건이 있어 이번에는 손대지 않는다.
- **테스트(먼저)**: 위 목록 자체가 이 작업의 테스트다. 페이지 `count` 는 페이지 테스트 하네스가 없어서 함수로 빼지 않는다. 대신 바꾼 줄을 dev 보고에 적는다.
- **커밋**: 알림 둘(모두 읽음, 되돌리기·lifecycle 테스트) / `safeLinks` / 댓글 투표 테스트.

### 2.4 L 링크 안전 (S×3, 화)
근거: `docs/research/2026-11-25-wiki.md:28~36`(아이디어 1·2), BACKLOG 11-28 P1 두 줄, W49 설계 3.6.
- **링크 분류 순수 함수**: `linkKind(href: string | undefined): 'internal' | 'anchor' | 'external' | 'unsafe'`. 둘 곳은 `src/lib/markdown.ts` 다.
  - `internal`: `/` 로 시작하되 `//` 나 `/\` 로 시작하지 않는다.
  - `anchor`: `#` 로 시작한다(GFM 각주 `#user-content-fn-*` 포함).
  - `external`: `httpUrl` 을 통과한다.
  - `unsafe`: 그 밖의 모든 경우(`javascript:`, 빈 값 등). 링크 없이 글자만 렌더한다.
  - `WikiMarkdown.tsx:32~45` 의 `a` 렌더러가 이 함수를 쓴다. `anchor` 는 같은 창의 `<a href>` 로 열고 ↗ 표시를 붙이지 않는다. `//host` 는 `external` 로 처리해 새 창과 `rel="noopener noreferrer nofollow ugc"` 를 붙인다(`new URL` 로 https 를 붙여 `httpUrl` 검사).
- **본문 링크 차단**: `checkEdit`(`edit-filter.ts:50`)의 block 을 넓힌다. 지금은 새로 추가된 `purchaseLinks` 만 보는데, `description`·`specSummary`·`recommendReason` 에 **새로 추가된** URL 도 `isBlockedUrl` 로 검사한다. URL 추출은 `https?://[^\s)\]>]+` 정규식으로 한다(`// ponytail: 정규식 추출, 마크다운 파서 수준이 필요하면 remark AST`). 게시판 글·답변·댓글 생성 라우트 3곳(`api/themes/[slug]/posts`, `api/posts/[id]/comments`, `api/items/[id]/talk`)에서도 본문에 차단 도메인이 있으면 422 `{ error: 'blocked' }` 로 거절한다. 같은 추출 함수를 쓴다.
- **규칙 공개**: `how-ranking-works/page.tsx` 에 `#edit-filter` 절을 더한다. block·confirm·hint 의 뜻, 가격 ±`PRICE_SWING_RATIO`, 대량 삭제 `MASS_DELETE_RATIO`·`MASS_DELETE_MIN_BODY`, 차단 도메인 목록을 적는다. 숫자는 상수를 import 해서 보여 주고 직접 쓰지 않는다.
- **테스트(먼저)**: `linkKind` 표(`/a`, `//evil.com`, `/\evil`, `#fn-1`, `https://x`, `javascript:alert(1)`, `''`), `checkEdit` 본문 URL(이미 있던 차단 URL 은 통과하고 새로 넣은 것만 block), `post-route` 에 차단 본문 422 1건.
- **커밋**: 링크 분류 / 본문 차단 / 규칙 문단.
- **위험**: 본문 URL 차단이 기존 문서의 정상 편집을 막지 않도록 "새로 추가된 URL"만 본다(before 의 URL 집합을 뺀다). 게시판에는 before 가 없으므로 본문 전체를 본다.

### 2.5 C 중·대분류 "이번 달 인기 문서" (M, 화)
근거: `plan-reward-jury.md` 7.1, U14. 스키마는 바꾸지 않는다.
- **어디에**: `theme/[slug]/page.tsx` 에서 `theme.kind === 'CATEGORY'` 이고 하위 분류가 있을 때(중·대분류)만 보인다. 자리는 "하위 분류" 칩 아래, 기존 `childSummary` 절 위다. 소분류 화면에는 보이지 않는다(소분류에는 이미 "티어별 1위"가 있다, F).
- **규칙**:
  - 대상 문서는 하위 모든 소분류의 문서(`isRemoved: false`)다.
  - 문서마다 최근 30일에 **만들어진**(`Vote.createdAt`) 표를 모아 Σ `weight × (UP ? +1 : −1)` 를 계산한다. 방향은 표의 현재 `type` 이다. `// ponytail: createdAt 창, 창 밖에서 방향만 바꾼 표는 빠진다. 바꾼 시점까지 셀 필요가 생기면 updatedAt`. 같은 창 기준은 `situation.ts` 의 인기 계산도 쓴다.
  - 티어마다 합이 가장 큰 문서 1개를 고른다. 합이 0 이하면 그 티어는 비운다. 동점이면 `Item.score` 가 큰 쪽, 그래도 같으면 `id` 오름차순이다.
  - **조회수는 넣지 않는다**(ADR 0001, 7.1 "돈이 걸린 자리").
- **순수 함수**: `pickMonthlyPopular({ parentId, cats, items, votes })` 는 `{ tier, item: { id, name, slug, themeId }, sum }[]` 를 돌려준다(최대 3개, 빈 티어는 빠진다). 둘 곳은 `src/lib/situation.ts` 이고, 그 안의 비공개 `subtree` 를 재사용한다. 창 길이는 상수 `MONTHLY_POPULAR_RULES = { WINDOW_DAYS: 30 }` 로 둔다.
- **소분류 순위 표시**: 화면 문구는 "이번 달 인기 문서"이고 **"1위"라는 말은 쓰지 않는다.** 대신 문서마다 "<소분류 이름> <티어> N위"를 적는다. N 은 고른 문서마다 `rankTier({ themeId: item.themeId, tier })` 를 한 번 불러 그 안의 위치로 정한다(최대 3번 호출). N 위가 '미정'(참여자 부족)이면 "순위 미정"으로 적는다.
- **캐시**: 결과 전체를 `unstable_cache(..., ['monthly-popular'], { revalidate: 60 })` 로 감싸고 키에 `parentId` 를 넣는다. `asOf` 는 함수 안에서 만든다(`loadSituationCards` 주석과 같은 이유).
- **설명 한 줄**: 절 머리에 "최근 30일 추천 − 비추천(가중치 반영) 기준, 조회수 미포함 · 산정 방식" 링크를 둔다. `how-ranking-works` 에 `#monthly-popular` 문단을 더한다(상수 import).
- **용어 등록**: GLOSSARY 의 **인기**는 상황 갤러리 안에서 분류 갤러리를 정렬하는 활동 지표다(조회 항 포함, `popularity.ts`). C 는 지표가 다르다(추천 합만, 조회수 없음). C 커밋에서 GLOSSARY "문서와 순위"에 **이번 달 인기 문서**를 등록한다. 정의: "중·대분류 화면에서 티어마다 하위 소분류 문서 가운데 최근 30일 가중 추천 합이 가장 큰 문서. 조회수를 넣지 않고 **인기**와 다른 지표다. 순위가 아니다." `_Avoid_: 1위, 베스트`. 코드 식별자도 `popularity` 가 아니라 `monthlyPopular` 로 구분한다.
- **광고 칸**: 이번에는 만들지 않는다(3단계, 성장 후). 기존 `AdSlot` 자리도 그대로 둔다.
- **테스트(먼저)** `tests/situation.test.ts`: 손자 소분류 문서도 포함한다. 30일 밖의 표는 제외한다. 비추천이 많아 합이 음수인 티어는 비운다. 합 동점이면 score, 그다음 id 순이다. 삭제된 문서는 제외한다. 다른 대분류의 문서는 섞이지 않는다.
- **위험**: 기존 "하위 분류 1위" 절(`page.tsx:296`, 직속 하위가 중분류이면 여러 소분류에 걸친 "1위 후보")도 GLOSSARY "순위의 단위는 소분류"와 어긋난다. 이번에는 C 범위 밖으로 두고 BACKLOG 에 올린다(6절 결정 아님, 다음 격차 분석에서 판단).

### 2.6 D 신고 사유 "AI 생성" (S, 수)
- **데이터**: 없다. `Report.reason` 은 `String` 열이다(`schema.prisma:531`). enum 이 아니므로 `db:push` 가 필요 없다.
- **코드**: `api/reports/route.ts:12` 의 zod 목록에 `'AI_GENERATED'` 를 넣는다. `ReportButton.tsx:6~13` 의 `REASONS` 에는 `{ value: 'AI_GENERATED', label: 'AI 생성 의심' }` 을 `OTHER` 앞에 넣는다.
  - `targetType` 에 `USER` 를 더하는 일(plan 8절 1단계)은 신고 화면이 없어 E1 로 미룬다.
  - 판정 흐름은 E 의 몫이다. D 는 접수만 한다.
- **화면**: 신고 창 선택지 하나가 늘어난다. 도움말 문구는 붙이지 않는다. 기계 판별을 하지 않는다는 방침(plan 6.6)은 E1 의 배심원 화면에 적는다.
- **테스트(먼저)** 새 `tests/reports-route.test.ts`(BACKLOG P1 "남은 라우트 테스트"의 reports 를 겸한다): 비로그인은 401, `AI_GENERATED` 는 201(또는 지금 코드가 돌려주는 성공 코드), 목록에 없는 사유는 400, 하루 한도를 넘으면 429.
- **위험**: "AI 생성"을 사유로 받기 시작하면 쌓이기만 하고 처리되지 않는 신고가 늘어난다. 처리는 E1 이 생겨야 된다. 그때까지는 BACKLOG P0 그대로다.

### 2.7 E0 배심 규칙 순수 함수 (M, 수)
근거: `plan-reward-jury.md` 6.1~6.4, 10절 `jury-rules` 목록, 14절. **스키마도 prisma import 도 없다.**
- **파일**: `src/lib/jury-rules.ts`. `protection.ts`·`contribution-rules.ts` 와 같은 방식이다. 아직 Prisma enum 이 없으므로 타입은 이 파일 안의 문자열 유니온으로 정의한다(`CaseStatus`, `Outcome`, `JuryVote`). E1 에서 스키마를 만들 때 같은 이름을 쓴다.
- **상수** `JURY_RULES`: `BLIND_MIN_REPORTERS: 3`, `BLIND_MIN_WEIGHT: 3.0`, `REPORTER_MIN_ACCOUNT_DAYS: 7`, `JURY_SIZE: 5`, `QUORUM: 3`, `VOTE_HOURS: 72`, `JUROR_MIN_ACCOUNT_DAYS: 30`, `JUROR_MIN_CONTRIBUTIONS: 25`, `JUROR_MAX_OPEN_SEATS: 3`, `PENALTY_WINDOW_DAYS: 90`, `FALSE_REPORT_LIMIT: 3`, `FALSE_REPORT_WINDOW_DAYS: 30`, `REPORT_BAN_DAYS: 14`, `STALE_REPORT_DAYS: 30`.
- **함수**:
  - `shouldOpenCase(reports: { reporterId; weight; accountAgeDays }[])`: 계정 7일 이상인 서로 다른 신고자가 3명 이상이고 가중치 합이 3.0 이상이면 true.
  - `isEligibleJuror(u, ctx)`: 자격 조건과 제외 조건(신고자·대상 작성자·분배 경쟁자. 경쟁자 집합은 인자로 받고, 2단계 전에는 빈 집합).
  - `drawJurors(candidateIds, seed)`: 시드로 결정되는 섞기(예: mulberry32). id 순으로 정렬한 다음 섞어 앞의 `JURY_SIZE` 명을 고른다.
  - `routeCase(eligibleCount)`: 3명 미만이면 `'OPERATOR'`, 아니면 `'JURY'`.
  - `tallyVotes(votes, targetKind)`: 6.3 의 집계 규칙. 표가 3표 미만이면 `'NO_QUORUM'` 을 돌려준다.
  - `penaltyStep(priorConfirmedIn90d)`: 1·2·3 이상을 조치로 바꾼다(6.4 표).
  - `shouldBanReporter(restoredIn30d)`: 3회 이상이면 true. 기한 초과로 구제된 사건은 호출하는 쪽이 세지 않는다(14절).
- **테스트(먼저)** `tests/jury-rules.test.ts`: plan 10절 `jury-rules` 목록과 "추가"의 `OPERATOR`/`JURY` 경계를 그대로 쓴다. 신고자 2명이면 false, 가중치 2.9 면 false, 같은 시드면 같은 5명, 2표면 `NO_QUORUM`, 유지 2·삭제 2·페널티 1 이면 구제, 유지 1·삭제 2·페널티 2 면 삭제, 3표 중 페널티 2 면 페널티, USER 대상은 `REMOVE` 를 받지 않는다, 90일 안의 2회째면 7일 정지.
- **위험**: E1 전에는 이 함수를 부르는 코드가 없다(쓰이지 않는 코드가 한 주 남는다). E1 이 W51 첫 칸이라 받아들인다.

### 2.8 K `ink` 치환 (그룹별, 목 → W51)
근거: W47 6절, W44 6.2 페이지 그룹 ①~④. 지금 104곳·21파일이다(BACKLOG 11-28).
- **이번 주**: 그룹 ①·② 두 커밋(목). 남은 ③·④, 가드 1번(`tests/design-tokens.test.ts`), `tailwind.config.ts` 의 `ink` 삭제는 W51 로 넘긴다. W47 6절에서 `ink` 삭제를 "D"라고 불렀지만, 이번 주의 D(신고 사유)와 헷갈리므로 여기서는 **K-삭제**라고 부른다.
- **치환 규칙**: `ref-design-system.md` 2.6 표(`ink/NN` → `fg`/`fg-muted`/`fg-subtle`)만 따른다. 하드코딩 팔레트(`slate`·`white/NN`)는 범위 밖이다.
- **안 쓰는 컴포넌트 5개**: 사용자가 삭제를 승인하면(6절 결정 3) 대화형 세션이 K 전에 `git rm` 한다(무인 세션은 `rm` 금지). 승인이 없으면 W47 6절대로 그 파일들도 치환한다. 가드 1번은 예외를 두지 않는다.
- **테스트**: 그룹 커밋마다 `grep -c "ink" <그룹 파일>` 이 0인지 확인해 dev 보고에 적는다. 가드 1번은 마지막 그룹 다음에 단다.
- **위험**: 다크 화면 육안 비교는 무인 세션이 못 한다. "육안 미확인"으로 적고 V(2.10)에서 사람이 본다.

### 2.9 이월 정리 (회고 4절 #3)
| 항목 | 결정 | 이유 |
|---|---|---|
| W3 목록 3종(90일 미편집, 답변 없는 추천 요청, 나가는 링크 없음) | `[ ]` W51 | 사용자 지시라 버리지 않는다. 화면에는 "다음 주에 추가합니다"가 남아 있다(`contribute/page.tsx:76`). 이번 주 칸이 없다. 토막 목록의 정렬 기준(11-25 답신 2)도 이때 정한다 |
| W4 규칙 공개 화면(W49 설계 3.6) | L 에 합침 | 같은 상수를 쓰고 S 규모다 |
| 리서치 아이디어 1(각주·`#`·`//` 링크) | L | S 선행 |
| 리서치 아이디어 2(본문 링크 차단) | L | 같은 `isBlockedUrl` 을 쓴다 |
| 11-23 EGM 사용자 결정 1·3·4·5·6 | 큐에 넣지 않음, 6절 결정 5 | 임시 기본값으로 이미 돌고 있다. 코드 작업이 아니라 사용자 확인이다 |
| W49 W5-6 보호 중 문서 목록 | `[ ]` W51 | `loadProtection` 을 일괄 쿼리로 만드는 설계가 먼저다. P2 |
| S 출처 구조 | `[~]` → W51 (L 뒤) | 스키마 추가, W47 5절 그대로. W50 남는 칸에서 집지 않도록 `[~]` 로 두고 W51 설계 세션이 되돌린다 |
| E1 | `[~]` → W51 첫 칸 | `db:push` 시점 결정(6절 결정 1). `[~]` 인 이유는 S 와 같다 |

### 2.10 V 첫 화면 점검 (대화형·사람만)
- **선행**: G-대화형 ② 시드 import 래퍼, ③ `taxonomy.json` 키 변환(`content:check` 의 taxonomy 오류 14 가 0 이 돼야 한다).
- **기준 DB**: 이 워크트리의 `.env` 가 가리키는 DB(게이트가 쓰는 DB, 회고 3.1)다. 안티 클론의 `/Users/macmini/Lifipedia/prisma` 는 기준이 아니다. 점검 시작 때 `.env` 의 `DATABASE_URL` 경로를 보고서 첫 줄에 적는다.
- **볼 화면**: 분류 갤러리(대·중·소, 순위·목록·토론·게시판 탭), 상황 갤러리 카드, 게시판 글·답변, 알림, 편집 확인(422 confirm), 투표 버튼(낙관 반영), 이번 주 C 절, K 를 바꾼 화면(다크).
- **결과**: `docs/reviews/daily/<날짜>-visual.md` 에 화면별로 "봤다 / 문제(재현 단계)"를 적는다. 고칠 것은 PROGRESS 에 `[ ]` 로 올린다.

## 3. 순서·의존성·요일표
```
A0 ─┐
A ──┼─> (독립)
B ──┘
B ──> L ──> S (W51, 각주 렌더가 L 의 anchor 처리 위에 올라간다)
C (독립, rankTier·situation.ts 재사용)
D ──> E1 (W51, AI_GENERATED 를 사건 사유로 쓴다)
E0 ──> E1 (W51, db:push 시점 결정 뒤)
K①② ──> K③④ ──> 가드 1번 ──> K-삭제 (W51)
G-대화형 ②③ ──> V (대화형·사람)
```

| 요일 | 칸 1 | 칸 2 |
|---|---|---|
| 월 11-30 | A0 + A | B |
| 화 12-1 | L | C |
| 수 12-2 | D | E0 |
| 목 12-3 | K 그룹 ① | K 그룹 ② |
| 금 12-4 | 회고 | — |
| 남는 칸 | W3 목록 3종 → K 그룹 ③·④ → W5-6 (PROGRESS 줄 순서와 같다) | |

A0 는 한 줄이라 A 와 같은 칸(PROGRESS 의 같은 줄)에 둔다. 칸이 밀리면 뒤의 작업은 다음 날로 순서대로 밀리고, 목요일에 못 한 것은 W51 로 간다(첫 `[ ]` 규칙).

## 4. 변경 파일 표 (예정, 구현 때 `grep` 으로 확인)
| 작업 | 신규 | 수정 | 테스트 |
|---|---|---|---|
| A0 | — | `.dockerignore` | — |
| A | — | `safeDecode` 를 둘 기존 lib, 2.2 의 페이지 12곳, 문구 파일 목록, `Header.tsx` | `tests/api-url.test.ts` 또는 그 lib 의 테스트 |
| B | — | `notifications/page.tsx`, `src/lib/revision.ts`, `item/[itemSlug]/page.tsx` | `tests/notifications-route.test.ts`, `tests/revision.test.ts`, `tests/comment-vote-route.test.ts`, lifecycle 테스트(새 파일 또는 기존 하네스) |
| L | — | `src/lib/markdown.ts`, `WikiMarkdown.tsx`, `src/lib/edit-filter.ts`, 게시판·토론 생성 라우트 3개, `how-ranking-works/page.tsx` | `tests/markdown.test.ts`, `tests/edit-filter.test.ts`, `tests/post-route.test.ts` |
| C | — | `src/lib/situation.ts`, `theme/[slug]/page.tsx`, `how-ranking-works/page.tsx` | `tests/situation.test.ts` |
| D | `tests/reports-route.test.ts` | `api/reports/route.ts`, `ReportButton.tsx` | 같은 파일 |
| E0 | `src/lib/jury-rules.ts` | — | `tests/jury-rules.test.ts` |
| K①② | — | W44 6.2 그룹 ①·② 파일 | grep 수 확인 |

## 5. 원칙 점검
- ADR 0001: C 는 조회수를 넣지 않는다. 추천 합은 점수가 아니라 표시용 선택 규칙이고, `Item.score` 와 순위는 바꾸지 않는다.
- ADR 0002: C 는 분류 갤러리 안에서만 동작한다. 상황 갤러리는 문서를 갖지 않는다.
- ADR 0003·0004: E0 은 운영자가 고르는 경로를 만들지 않는다. 추첨은 시드로 재현할 수 있다. 운영자 판정(E1)은 U15 의 초기 예외이고 공개 기록을 남긴다.
- 운영자 큐레이션 금지: C·L 의 기준값은 모두 상수이고 공개 페이지에 나온다.
- 보안: A·B·L 은 들어오는 입력(경로, 스냅샷, 링크)을 검증한다. 검토는 `docs/agents/security-reviewer.md` 관점으로 L 직후에 한 번 한다. 화면은 C 직후에 `ux-reviewer.md` 관점으로 한 번 본다.

## 6. 사용자 결정 필요 (기본값으로 진행한다)
1. **E1 의 `db:push` 시점**(회고 4절 #8, BACKLOG 권고 3). 기본값: W51 월요일 아침에 사람이 `dev.db` 를 백업하고 `db:push` 한다. 그 전까지 E1 은 임시 DB 로 코드와 테스트만 한다. E1 이 더 밀려도 **따로 임시 조치 수단은 만들지 않는다.** E1 이 바로 그 운영자 판정 경로이고, 두 번 만드는 셈이기 때문이다. 급한 권리침해 글은 그때까지 사람이 DB 에서 직접 `isRemoved` 를 바꾼다(법적 임시조치, plan 6.5).
2. **처리방침·약관**에 필요한 사실 4가지(책임자 연락처, 서버 위치, OAuth 제공자, 백업 주기). 기본값: 대기한다. 공개 운영 전에는 반드시 있어야 한다.
3. **안 쓰는 컴포넌트 5개(약 2,000줄) 삭제**. 권고: 삭제한다. 승인하면 대화형 세션이 K 전에 지운다.
4. **OAuth 토큰 컬럼 비우기**. 권고: 로그인에만 쓴다면 비운다. 설계는 결정 뒤에 한다.
5. **11-23 EGM 결정 1·3·4·5·6**(`reviews/egm/2026-W49-wiki-features/response.md:35`): 지금 쓰는 임시 기본값을 확정할지.
6. (점검 보고에서 넘어온 것) 디시인사이드를 쓸지(권고: 쓰지 않는다), `imageUrl` 방침(권고: 권리를 확인한 이미지만).

## 7. 위험 요약
| 위험 | 대응 |
|---|---|
| 하루 2작업 한도에서 작업 하나가 넘치면 뒤 칸이 모두 밀린다 | 커밋을 작업 안에서 나눴다. 넘친 커밋은 다음 날 첫 칸에서 이어 간다 |
| L 의 본문 차단이 정상 편집을 막는다 | 새로 추가된 URL 만 본다. 차단 목록은 단축 URL 도메인뿐이다 |
| C 의 표시가 "1위"로 읽힌다 | 문구에서 "1위"를 쓰지 않고 소분류 순위를 함께 적는다 |
| D 이후 신고가 쌓이기만 한다 | E1 을 W51 첫 칸에 둔다. 사용자 결정 1 |
| K 의 시각 회귀 | V 에서 사람이 육안으로 본다 |
| 게이트 통과가 새 스키마 반영을 뜻하지 않는다(회고 4절 #8) | E1 dev 보고에 "임시 DB 기준, dev.db 미반영"을 적는다 |
