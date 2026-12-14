# W52 설계서: 기여할 거리 마감 · 출처 쓰기 · 쓰기 경로 다지기 (12/14~12/20)

작성: 2026-12-13 일요일 무인 설계 세션 (Claude). 코드는 수정하지 않았다.
기준: ROADMAP 에 W52 표가 없다. 그래서 아래 둘을 기준으로 삼는다. ① W51 회고 4절 조정안 10개(`reviews/retro/2026-W51-retro.md`) ② 12-12 격차 분석 권고 5개(`BACKLOG.md` "격차 분석 2026-12-12").
근거: `2026-W51-moderation-sources-screens.md` 2.9·2.10·9절, `2026-W47-community-sources.md` 5.4·5.5, `2026-W49-wiki-features.md` 6절 W3·W5, `ref-security.md` P1-5, `reviews/daily/2026-12-08·09·12-dev.md`, `2026-12-13-daily-report.md`.
줄 번호는 2026-12-13 HEAD(`943324c`) 기준이다. 구현할 때 `grep` 으로 다시 확인한다.

## 0. 이번 주 규칙 (W51 과 같음)
1. 하루 2작업이다. 요일표(3절) 순서대로 하고, 넘치면 다음 날 첫 칸으로 민다.
2. 테스트를 먼저 쓴다(`tdd`). 테스트는 공개 경계(순수 함수, 라우트 응답)에서만 한다. 커밋마다 `npx tsc --noEmit`·`npx vitest run` 을 돌리고, 작업이 끝나면 `npm run build` 를 돌린다.
3. 무인 세션은 `[~]` 줄과 "사람만"·"대화형만" 줄을 집지 않는다.
4. **이번 주는 스키마 변경이 없다.** `db:push` 도 없다. 모든 작업이 기존 컬럼으로 된다.
5. 무인 세션은 파일을 지우지 않는다(`rm` 금지). 지울 파일은 "대화형만" 줄로 넘긴다.

## 1. 기준 대비 바뀐 것과 이유
| # | 변경 | 이유 |
|---|---|---|
| 1 | W3 목록 3종이 월요일 첫 칸이다(회고 4.1 그대로) | 세 번째 이월이고, W51 설계서가 "W52 첫 칸 고정"으로 약속했다 |
| 2 | **W51 설계서 2.10 의 W3 전제 두 개를 고친다** | `UPKEEP_RULES` 는 코드에 없다(`upkeep.ts` 에는 `STUB_MIN_BODY` 만 있다). "답변 없는 추천 요청"의 쿼리도 `board.ts` 에 없다. `theme/[slug]/page.tsx:279` 에 인라인으로 있다. 2.1 이 상수를 새로 만들고 쿼리를 `board.ts` 로 옮긴다 |
| 3 | **90일 미편집은 `Item.updatedAt` 이 아니라 마지막 `EditHistory.createdAt` 으로 잰다** | 투표가 `recomputeItemScore` 로 `Item` 을 갱신한다(`scoring-service.ts:18`). 그래서 `updatedAt`(`@updatedAt`)은 표가 들어올 때마다 바뀐다. 이것을 쓰면 표가 오는 문서는 영영 "미편집"이 되지 않는다 |
| 4 | **S-2 를 두 칸으로 나눈다.** S-2a 는 읽기 쪽(렌더러 통일 + 각주 + 출처 섹션), S-2b 는 쓰기 쪽(API 필수화 + 폼 + GLOSSARY)이다 | S-2 는 M 이다. 회고 4.2 의 "API 필수화와 폼은 한 커밋" 규칙은 S-2b 안에서 지킨다. S-2a 를 먼저 넣어도 안전하다. 쓰는 경로가 없어 모든 문서의 `sources` 가 `[]`(또는 `db push` 가 채운 `''`, `parseSources` 가 둘 다 `[]` 로 읽는다) 이므로, 본문에 `## 출처` 절이 없는 문서의 화면에만 "출처가 없습니다" 한 줄이 더해진다 |
| 5 | **렌더러 통일을 S-2a 에 묶는다**(BACKLOG 12-12 권고 2) | 편집 미리보기(`MarkdownEditor.tsx:202`)가 옛 `WikiTextRenderer`(`WikiLink.tsx:17`)를 쓴다. 이대로 각주를 넣으면 미리보기에는 각주가 안 보이고 저장 뒤 화면에만 보인다. `WikiLink.tsx` 파일 삭제는 무인 세션이 못 한다(0절 5). 사용처 둘만 바꾸고 삭제는 대화형 줄로 넘긴다 |
| 6 | **작은 것 한 칸(Z)에 `takedown` 중복과 삭제 문서 `/talk` 를 더한다**(회고 4.4 + BACKLOG 권고 1) | 모두 S 이고 서로 다른 파일이다. `takedown` 은 코드를 읽어 보니 한 호출에 기록을 두 번 쓰지는 않는다(`setBlinded` 는 기록을 남기지 않는다, `moderation-service.ts:12~17`). 중복은 **같은 대상에 다시 호출할 때** 생긴다. 2.2 가 이것을 고친다 |
| 7 | **Origin 검사(O)를 넣는다.** E1 1b 보다 앞이다(BACKLOG 권고 3) | E1 이 운영자 쓰기 라우트 3개(`api/admin/*`)를 더했다. 운영자 쿠키 세션이 CSRF 에 노출된다. 1b 는 회고 4.5 조건 때문에 어차피 이번 주에 못 한다 |
| 8 | **투표 한도 공용 함수(Q)는 S 리팩터로 줄인다** | BACKLOG 12-12 는 `items/[id]/vote` 가 다른 투표 모델을 안 세는 것을 "우회 가능성"으로 적었다. 확인해 보니 **의도된 별도 예산**이다. 문서 투표는 `Vote` 에 `VOTES_PER_HOUR`(`items/[id]/vote/route.ts:36~37`)를 쓰고, 댓글·글 투표 셋은 세 모델 합에 `COMMENT_VOTES_PER_HOUR` 를 쓴다. 남은 일은 세 군데 복사를 함수 하나로 모으고, 문서 투표 라우트에 이유 주석을 다는 것이다 |
| 9 | 남은 라우트 테스트(T)를 목요일 칸 1 에 두고, 목요일 칸 2 는 넘침 칸으로 비운다 | follow·search·`cron/snapshot`·themes 라우트에 테스트가 없다(BACKLOG P1). P1 이라 W5-6(P2)보다 앞이다. 쓰기 라우트(O·Q)를 건드린 주에 회귀망을 넓히는 쪽이 낫다 |
| 10 | W5-6 은 남는 칸 ① 이다 | 회고 4.3 은 "일괄 쿼리 설계를 먼저"라고 했다. 설계는 이 문서 2.6 에 있다. P2 라 O·Q·T(P1) 뒤다 |
| 11 | E1 1b 착수 조건을 바꾼다(회고 4.5) | "1a 운영 뒤" → "`ADMIN_USER_IDS` 설정 + 실제 DB 로 사건 1건 판정 확인 뒤". 그 전에는 큐에 넣지 않는다 |
| 12 | 운영 DB 반영 절차 문서를 새로 만들지 않는다 | 절차 문서가 저장소에 없다(`docs/` 에서 `db push` grep 은 archive·research 뿐이다). `Item.sources=''` 확인은 "사람만" 줄과 8절 위험 행으로 둔다 |
| 13 | W49 7절 표는 이번에도 고르지 않는다(회고 4.10) | 스키마 묶음이 없는 주다 |

## 2. 작업별 설계

### 2.1 W3 목록 3종 + `/contribute` 문구 (M, 월 칸 1)
근거: W49 6절 W3, W51 2.10, 11-25 답신 2.
- **상수** (`src/lib/upkeep.ts`): `export const STALE_DAYS = 90;` 를 `STUB_MIN_BODY` 옆에 둔다. 화면이 이 값을 그대로 보여 준다(파일 머리 주석의 "기준 상수 공개" 규칙).
- **순수 함수** (`upkeep.ts`, prisma 없음):
  - `isStale(lastEditAt: Date, now: Date): boolean`: `now - lastEditAt >= STALE_DAYS` 일이면 참.
  - `hasOutgoingLink(text: string): boolean`: `extractWikiLinks(text).length > 0`. `markdown.ts` 의 기존 함수를 쓴다. 코드 블록 안의 `[[` 는 `extractWikiLinks` 규칙을 따른다.
- **`loadUpkeep` 확장** (`upkeep-service.ts`):
  - 기존 스캔 루프 안에서 "나가는 링크 없음"을 같이 모은다. 이미 본문 세 필드를 합친 `texts` 를 만들고 있으므로 쿼리가 늘지 않는다. 목록 상한은 기존 `LIST`(20)다.
  - 마지막 편집 시각은 루프가 끝난 뒤 쿼리 1개로 읽는다: `prisma.editHistory.groupBy({ by: ['itemId'], _max: { createdAt: true }, where: { itemId: { in: scannedIds } } })`. `scannedIds` 는 분류 필터를 통과한 문서 id 다. 편집 기록이 없는 문서(가져온 문서 등)는 `Item.createdAt` 을 쓴다. 그러려면 루프의 select 에 `createdAt` 을 더한다.
  - `// ponytail: in 목록은 최대 MAX_SCAN(3000)개. 넘으면 EditHistory 에 (itemId, createdAt) 인덱스로 서브쿼리`.
  - **정렬**: 90일 미편집과 토막 목록은 마지막 편집이 오래된 순이다(11-25 답신 2: 오래 방치된 것 먼저). 토막 목록도 이 정렬로 바꾼다. 지금은 `id` 순이다. 목록 상한(20개)을 정렬 **뒤에** 자르도록 루프에서 상한 검사를 빼고 끝에서 `slice` 한다.
  - 반환형 `Upkeep` 에 `stale: (UpkeepDoc & { days: number })[]` 와 `noLinks: UpkeepDoc[]` 를 더한다.
- **답변 없는 추천 요청**:
  - `theme/[slug]/page.tsx:279~287` 의 인라인 쿼리를 `board.ts` 의 `findUnanswered({ themeIds?: string[], take })` 로 옮긴다. 조건(`kind: 'QUESTION'`, `isRemoved: false`, **`blindedAt: null`**, 삭제 안 된 최상위 댓글 없음)과 정렬은 그대로 둔다. 갤러리 페이지는 이 함수를 부른다.
  - `/contribute` 는 이 함수를 **`loadUpkeep` 의 300초 캐시 밖에서** 부른다. 블라인드된 제목이 캐시에 남으면 안 된다(`page.tsx:278` 주석과 같은 이유). 분류 필터가 있으면 그 분류의 갤러리 id 로 좁힌다. 상한은 20개다.
  - 링크는 `/theme/<slug>/post/<id>` 다. select 에 `theme: { select: { slug, name } }` 를 더한다.
- **화면** (`contribute/page.tsx`): 기존 `List` 로 세 섹션을 더한다.
  - "90일 넘게 편집이 없는 문서"(hint: `마지막 편집이 ${STALE_DAYS}일 넘은 문서, 오래된 순`), 행마다 "N일 전".
  - "나가는 링크가 없는 문서"(hint: "본문에 [[문서 이름]] 링크가 하나도 없는 문서").
  - "답변 없는 추천 요청"(hint: "삭제되지 않은 답변이 없는 추천 요청, 최신순").
  - 76행 "…다음 주에 추가합니다." 문장을 지운다. 메타데이터 `description` 도 여섯 목록을 말하도록 고친다.
- **테스트(먼저)** `tests/upkeep.test.ts`:
  - `isStale`: 89일은 거짓, 90일은 참, 미래 시각은 거짓.
  - `hasOutgoingLink`: `[[A]]` 있음 참, 없음 거짓, 인라인 코드 안의 `[[A]]` 는 `extractWikiLinks` 와 같은 결과.
  - `findUnanswered` 는 DB mock 으로 `blindedAt: null` 이 where 에 들어가는지 1건(`board.test.ts`).
- **데이터**: 스키마 없음. **API**: 없다(서버 컴포넌트가 직접 읽는다).
- **위험**:
  - 가져온 문서는 편집 기록이 없어 `createdAt` 기준이다. 대량 가져오기 직후 90일이 지나면 한꺼번에 목록에 오른다. 의도한 동작이다(정말 손대지 않은 문서다).
  - 스캔 상한(3000)을 넘으면 뒤쪽 문서는 목록에 안 나온다. 화면에 이미 `scanned` 를 반환하고 있으므로 상한에 닿으면 "앞 3000개만 계산" 한 줄을 보인다.

### 2.2 Z 작은 것 묶음 (S×6, 월 칸 2)
한 줄에 묶는다(`weekly-dev.sh` 가 `[ ]` 줄 수를 센다). 커밋은 둘로 나눈다: 문구·라우팅 / `takedown`.
1. **비리프 `/item/new` 차단** (`theme/[slug]/item/new/page.tsx`): select 에 `kind`·`id` 를 더하고, `api/items/route.ts:54~57` 과 같은 판정(`isLeafCategory`)을 거친다. 소분류가 아니면 `notFound()`. 판정을 두 곳에 복사하지 말고 `taxonomy.ts` 에 `canHoldItems(theme, cats)` 를 둔다(`kind === 'CATEGORY' && isLeafCategory`). 라우트도 이 함수를 쓴다. 테스트: `taxonomy.test.ts` 에 상황 갤러리·중분류·소분류 3건. 같은 페이지의 "위키 작성" 문구(8·24·36행)는 "문서 작성"으로 바꾼다.
2. **API 404 문구 4곳**: `edit/route.ts:49`, `revert/route.ts:42`, `talk/route.ts:34`, `vote/route.ts:33` 의 "항목을 찾을 수 없습니다." → "문서를 찾을 수 없습니다." 바꾸기 전에 `tests/` 에서 옛 문장을 grep 해 같이 고친다(12-09 dev).
3. **`how-ranking-works/page.tsx:98`**: "한 항목에 한 표" → "한 문서에 한 표". `vote/route.ts:16` 주석도 같이.
4. **섞인 목록 정렬 링크**: `theme/[slug]/page.tsx` 의 가격대 링크가 `listSort` 대신 `sort` 를 넘긴다(12-09 dev). `listSort` 로 바꾼다. 테스트 없음(화면 동작은 이미 최신순으로 되돌아간다).
5. **삭제 문서 `/talk`**: `item/[itemSlug]/talk/page.tsx` 의 문서 조회에 `isRemoved: false` 를 넣어 삭제 문서면 `notFound()` 다(12-08 dev, 낮음).
6. **`takedown` 중복 방지** (`api/admin/takedown/route.ts`): 트랜잭션 안에서 대상을 찾고 **`setBlinded` 는 늘 부른다**(이미 `where blindedAt: null` 이라 멱등이다). 그 뒤 같은 `targetType`·`targetId` 의 `AuditLog { action: 'TAKEDOWN' }` 가 이미 있으면 `auditLog.create` 만 건너뛰고 `ok({ blinded: true, already: true })` 를 돌려준다. 그 사이 구제로 블라인드가 풀렸어도 다시 가려진다.
   - **사건으로 블라인드된 대상에는 기록을 쓴다.** W51 9.2 "TAKEDOWN 이 있는 대상은 구제해도 블라인드를 풀지 않는다"가 이 기록에 기댄다. 그래서 "이미 블라인드면 건너뛴다"로 만들면 안 된다. 기준은 `blindedAt` 이 아니라 TAKEDOWN 기록 유무다.
   - 테스트(먼저) `admin-cases-route.test.ts` 또는 새 `takedown-route.test.ts`: 두 번 호출하면 TAKEDOWN 행이 1개이고 `blindedAt` 은 채워져 있다. 사건으로 블라인드된 대상에 처음 호출하면 행이 생긴다.
- **데이터**: 없다. **API**: 응답에 `already` 필드가 더해질 뿐 형식은 같다. **화면**: `/item/new` 404, `/talk` 404, 문구 3곳.
- **위험**: 문구 테스트(`copy-guard.test.ts`)는 이 단어들을 보지 않으므로 영향이 없다. 404 문구를 비교하는 기존 테스트가 있으면 같이 고친다.

### 2.3 S-2a 출처 읽기 쪽 + 렌더러 통일 (S+S, 화 칸 1)
근거: W47 5.5, W51 2.9, BACKLOG 12-12 P1 렌더러.
- **렌더러 통일**:
  - 홈(`page.tsx:140`)과 편집 미리보기(`MarkdownEditor.tsx:202`)의 `WikiTextRenderer` 를 문서 페이지와 같은 경로(`wikiLinksToMarkdown` → `WikiMarkdown`)로 바꾼다. 문서 페이지가 어떻게 부르는지 그대로 따른다(구현 때 `item/[itemSlug]/page.tsx` 에서 확인).
  - 편집 미리보기는 클라이언트 컴포넌트다. (구현 결과 12-13: `WikiMarkdown` 을 클라이언트에서 그대로 써도 build 가 통과했다. 아래 대체 모드는 쓰지 않았다.) 서버 전용 import 를 끌고 오면 링크 해석(빨간 링크 판정) 없이 모든 `[[…]]` 를 일반 링크로 그리는 모드로 부르고, 이 차이를 주석으로 남기는 것이 원래 계획이었다. 미리보기가 "저장 뒤 화면과 같은 마크다운 규칙"을 따르는 것이 목표이고, 빨간 링크 색까지 맞출 필요는 없다.
  - 홈 카드는 요약 한 단락이다. 목차·각주가 필요 없으므로 같은 렌더러를 쓰되 `description` 대신 지금처럼 짧은 텍스트를 넘긴다.
  - `WikiLink.tsx` 는 사용처가 0 이 된다. 파일은 남긴다(삭제는 대화형 줄).
- **각주·출처 섹션** (W47 5.5 그대로):
  - 문서 페이지 본문은 `wikiLinksToMarkdown(sourceRefsToMarkdown(description, sources.length))` 를 렌더한다. `sources = parseSources(item.sources)`.
  - `WikiMarkdown` 의 `a` 처리에서 `href` 가 `#src-` 로 시작하면 `<sup>` 로 감싸고 `aria-label="출처 n"` 을 단다. L 의 `linkKind` 에서 이 링크는 `anchor` 로 분류되므로 그 분기 안에 둔다(W51 2.8).
  - 본문 아래 `<section aria-labelledby="sources-h">` 에 `<ol>` 을 둔다. 줄마다 `<li id="src-n">` 안에 종류 칩(`SOURCE_KIND_LABEL`) · 제목 링크(`target="_blank" rel="noopener noreferrer nofollow ugc"`, W51 2.9) · `확인 {accessedAt}` 순이다.
  - 출처가 0개이고 **본문에 `## 출처` 절도 없을 때만** 섹션 대신 "출처가 없습니다. 편집에서 추가할 수 있습니다."(편집 링크) 한 줄을 보인다. 판정은 `upkeep.ts:13` 의 `SOURCE_SECTION` 정규식을 export 해서 같이 쓴다(토막 판정 "출처 절 없음"과 같은 기준). 가져온 문서는 대부분 본문에 출처 절이 있다. 그래서 이 조건이 없으면 출처 목록 바로 위에 "출처가 없습니다"가 뜬다. 출처가 0개이고 본문 출처 절이 있으면 아무것도 더하지 않는다. 목차(`extractToc`)에는 넣지 않는다.
- **API**: 없다. **데이터**: 없다. 이 칸 뒤에도 쓰는 경로가 없어 모든 문서의 `sources` 는 `[]` 다.
- **테스트(먼저)**: `wiki-markdown.test.ts` 에 `#src-1` 링크가 `<sup>` 와 `aria-label="출처 1"` 로 나오는 것 1건, 일반 앵커는 그대로인 것 1건. 빈 안내 판정은 순수 함수 `showNoSourcesNotice(sources, description)` 로 빼서 `sources.test.ts` 에 3건(출처 0·본문 절 없음 → 참, 출처 0·본문 `## 출처` 있음 → 거짓, 출처 1 → 거짓).
- **위험**:
  - 본문 출처 절과 `Item.sources` 가 둘 다 있는 문서는 출처가 두 번 보인다. 이것은 W46-2(대화형, `content:import`)가 본문 절을 `sources` 로 옮길 때 풀린다. dev 보고에 "본문 출처 절이 있는 문서 N개"를 적어 W46-2 의 우선순위 근거로 남긴다.
  - 미리보기의 렌더 차이(빨간 링크 없음)는 위에서 받아들였다.

### 2.4 S-2b 출처 쓰기 쪽: API 필수화 + 폼 + GLOSSARY (M, 화 칸 2)
근거: W47 5.4·5.5, W51 2.9. **한 커밋**이다(회고 4.2).
- **API**:
  - `POST /api/items`(`items/route.ts`): `sources: sourcesSchema.default([])`.
  - `POST /api/items/[id]/edit`(`edit/route.ts`): `sources: sourcesSchema` **필수**. 빠지면 zod 400 이다. 오류 문구는 "새로고침 후 다시 편집해 주세요"를 `handleError` 의 기본 문구 대신 쓴다(옛 편집 창을 연 사람이 받는다).
  - 되돌리기는 이미 `snapshotUrls` 를 쓴다(S-1). 손대지 않는다.
- **폼** (`ItemForm.tsx`): `purchaseLinks` 반복 입력과 같은 모양으로 출처 행을 둔다. 제목 · URL(`type="url"`) · 종류 `select`(`SOURCE_KIND_LABEL`) · 확인일(`type="date"`) · 삭제. 12개면 추가 버튼을 숨긴다. 입력마다 `<label>` 을 단다. 본문 입력 아래 도움말 "본문에 `[^1]` 처럼 쓰면 출처 1번으로 연결됩니다."
- **편집 페이지** (`edit/page.tsx`): 초기값에 `sources: parseSources(item.sources)`. 편집 임시 저장(`draft.ts`)이 폼 값을 통째로 저장한다면 `sources` 가 따라오는지 확인한다. 안 따라오면 임시 저장 복원 때 출처가 빠진 채 제출되어 출처가 지워진다. 이 경우 `draft.ts` 의 저장 필드에 `sources` 를 더하고 `draft.test.ts` 에 1건을 더한다.
- **GLOSSARY**: "편집과 신뢰" 절에 **출처**를 등록한다(W51 5절 문구 그대로). _Avoid_: 레퍼런스, 소스.
- **테스트(먼저)**: `edit` 라우트가 `sources` 를 빠뜨리면 400, 넣으면 저장되고 리비전 스냅샷에 들어간다. `items` 생성은 `sources` 없이도 201 이고 `[]` 다. 새 출처의 `bit.ly` 는 422 다(S-1 `checkEdit` 를 라우트 단에서 한 번 더 확인).
- **데이터**: 없다(E1-1 컬럼).
- **위험**:
  - 이 커밋 전에 열린 편집 창은 400 을 받는다. 문구로 안내한다.
  - **이 커밋부터 `Item.sources` 를 채워도 된다**(회고 4.2 의 순서 제약이 풀린다). 그래도 콘텐츠 일괄 반영(W46-2)은 대화형 몫이다.
  - 출처 스팸: `nofollow ugc`, 편집 한도, 12개 상한, `checkEdit` 차단 도메인.

### 2.5 O 쓰기 라우트 Origin 검사 (S, 수 칸 1)
근거: `ref-security.md` P1-5. JSON Content-Type 강제는 이번에 하지 않는다(아래 위험).
- **순수 함수** `src/lib/origin.ts`: `isCrossSiteWrite({ method, origin, host }): boolean`.
  - `GET`·`HEAD`·`OPTIONS` 는 거짓.
  - `origin` 이 없으면 거짓(브라우저가 아닌 클라이언트, cron). 브라우저는 같은 출처 `fetch` POST 에도 `Origin` 을 붙인다.
  - `origin` 이 `null`(문자열)이면 참.
  - 그 밖에는 `new URL(origin).host !== host` 이면 참. 파싱이 실패하면 참.
- **적용 위치**: 라우트마다 넣지 않고 `src/middleware.ts` 하나에 둔다(쓰기 라우트 20여 개가 한 곳을 지난다). `matcher: '/api/:path*'`. `/api/auth/*`(NextAuth 자체 CSRF)와 `/api/cron/*`(Bearer)는 건너뛴다. 참이면 `403 { error: '허용되지 않은 요청입니다.' }`.
  - `host` 는 `request.headers.get('host')` 다. NAS 리버스 프록시 뒤에서 `host` 가 바뀌면 같은 출처 요청이 막힌다. 그래서 `x-forwarded-host` 가 있으면 그것을 먼저 쓴다. `// ponytail: 프록시 헤더를 믿는다. 프록시가 여럿이면 허용 호스트 목록(env)으로`.
- **테스트(먼저)** `tests/origin.test.ts`: GET 은 통과, Origin 없음 통과, 같은 호스트 통과, 다른 호스트 차단, `null` 차단, 잘못된 URL 차단, `x-forwarded-host` 우선.
- **데이터**: 없다. **화면**: 없다(막힌 요청은 기존 오류 표시 경로로 403 문구가 뜬다).
- **위험**:
  - 미들웨어가 모든 `/api` 요청에 돈다. 헤더 비교뿐이라 비용은 작다.
  - Content-Type 강제를 같이 하면 `ViewBeacon.tsx:7` 같은 클라이언트 호출을 하나씩 확인해야 한다. 이번 칸에서는 빼고, 필요하면 같은 미들웨어에 한 줄로 더한다.
  - 프록시 설정이 다르면 운영에서 쓰기가 전부 403 이 될 수 있다. 배포 직후 글쓰기 한 번으로 확인한다(사람, 8절).
- **검토**: 커밋 뒤 `docs/agents/security-reviewer.md` 관점으로 한 번 본다.

### 2.6 W5-6 보호 중 문서 목록 (M, 남는 칸 ①)
근거: W49 6절 W5-6·7절, `protection-service.ts`, `protection.ts`.
- **문제**: `loadProtection` 은 문서 하나에 쿼리 3개이고, 그중 `rankTier` 가 그 가격대의 표 전체를 읽는다(`protection-service.ts:28~30`). 문서마다 부르면 문서 수 × 가격대 표 수만큼 읽는다.
- **일괄 쿼리** (`protection-service.ts` 에 `loadProtectedItems(now)`):
  1. **되돌리기 신호**: `editHistory.groupBy({ by: ['itemId'], where: { revertOfRevision: { not: null }, createdAt: { gte: now - 48h } }, _count: true })`. 쿼리 1개.
  2. **신고 신호**: `report.findMany({ where: { targetType: 'ITEM', status: 'OPEN', reporterId: { not: null }, reporter: { createdAt: { lte: now - 4일 } } }, select: { targetId, reporterId } })` 를 읽고 JS 에서 문서별 서로 다른 신고자 수를 센다. 쿼리 1개. 조건은 `loadProtection` 과 같다.
  3. **1위 신호**: `item.groupBy({ by: ['themeId', 'tier'], where: { isRemoved: false } })` 로 문서가 있는 (갤러리, 가격대) 쌍을 얻고, **쌍마다 `rankTier(limit 1)` 를 한 번** 부른다. 1위이고 `isProvisional` 이 아니면 그 문서가 신호를 갖는다. `// ponytail: 쌍 수만큼 rankTier. 소분류 169개×3이면 최대 500회. 느리면 Item.score 근사(tierTopsByLeaf)로`.
  4. 세 신호를 문서 id 로 합치고, 순수 함수 `requiredProtection` 으로 단계를 계산한다. `NONE` 은 버린다. 계산 규칙은 `loadProtection` 과 같은 함수이므로 문서 화면의 보호 배너와 목록이 어긋나지 않는다.
  5. 남은 문서의 이름·slug·갤러리를 쿼리 1개로 읽는다.
- **순수 함수** (`protection.ts`): `mergeSignals({ reverts: Map, reporters: Map, tops: Set }): Map<string, ProtectionSignals>`. 한쪽에만 있는 문서도 나머지 신호를 0/false 로 채운다.
- **화면**: `/protected` 새 페이지. 머리에 규칙 한 문단(`PROTECTION_RULES` 값을 그대로)을 둔다. 표는 문서 · 갤러리 · 단계(`protectionLabel`) · 사유(`reasonText`)다. 60초 `unstable_cache`. 헤더에는 링크를 달지 않고 `/contribute` 와 `how-ranking-works` 보호 절에서 링크한다. 상황 갤러리·분류 갤러리 용어는 GLOSSARY 대로 쓴다.
- **테스트(먼저)** `tests/protection.test.ts`: `mergeSignals` 3건(되돌리기만, 신고만, 셋 다). 그리고 같은 신호에서 `requiredProtection` 결과가 문서 화면과 같은지 1건.
- **데이터**: 없다. **API**: 없다(서버 컴포넌트가 직접 읽는다).
- **위험**:
  - 1위 신호 비용(위 ponytail). 캐시 60초로 줄인다.
  - 문서 화면은 실시간, 목록은 최대 60초 늦다. 머리 문단에 "1분마다 갱신"을 적는다.

### 2.7 Q 투표 한도 공용 함수 (S, 수 칸 2)
- `src/lib/abuse.ts` 에 `commentVotesLastHour(db, userId): Promise<number>` 를 둔다. 세 모델(`commentVote`·`postVote`·`postCommentVote`) 합이다. `talk/[commentId]/vote/route.ts:23~26`, `posts/[id]/vote/route.ts:26~28`, `post-comments/[id]/vote/route.ts:23~25` 가 이것을 부른다. `abuse.ts` 가 prisma 를 import 하지 않게 `db` 를 인자로 받는다(지금 `abuse.ts` 가 순수 함수 파일인지 구현 때 확인).
- 코드상 문서 투표는 별도 예산으로 동작한다. 이것을 의도로 확정하며 주석으로 남긴다(EGM M-12).
- `items/[id]/vote/route.ts:36` 위에 주석: "문서 투표는 순위에 들어가므로 댓글·글 투표와 예산을 나눈다(`VOTES_PER_HOUR`). 합치지 않는다."
- **테스트**: 기존 `comment-vote-route.test.ts` 의 119/120 경계 테스트가 그대로 통과해야 한다. 새 테스트는 `abuse-limits.test.ts` 에 `commentVotesLastHour` 가 세 모델을 다 더하는 것 1건(mock db).
- **데이터**: 없다. **API**: 응답 같음. **화면**: 없다. **위험**: 없음(동작 같음). 경계 테스트가 회귀를 잡는다.

### 2.8 T 남은 라우트 테스트 (S×4, 목 칸 1)
코드는 고치지 않는다. 테스트가 결함을 드러내면 그 칸에서 고치지 말고 dev 보고에 적고 다음 칸 앞에 한 줄로 끼운다.
- `cron/snapshot`: `CRON_SECRET` 없음 401·틀린 Bearer 401·맞으면 200(`authorizeCron`). 먼저 쓴다.
- `themes/[slug]/follow`: 비로그인 401, 팔로우 후 `followerCount` 가 `ThemeFollow` 행 수와 같다(H5 의 전제, W51 2.7).
- `search`: 빈 질의 400 또는 빈 결과(현재 동작을 고정), 블라인드·삭제 글이 결과에 없다(E1-3 9.3).
- `themes`(생성): 비로그인 401, 잘못된 slug 400.
- 하네스는 기존 `vi.mock('@/lib/db')` 방식이다.
- **데이터·API·화면**: 없다. **위험**: mock 테스트라 실제 쿼리 결함은 못 잡는다. 현재 동작을 고정하는 것이 목적이다.

### 2.9 남는 칸 순서
W5-6(2.6) 하나다. 남으면 BACKLOG 12-12 P1 의 다음 항목(모바일 검색 진입)은 집지 않는다. 화면 확인 없이 넣으면 육안 확인 부채만 는다.

## 3. 순서·의존성·요일표
```
W3 목록 ── (독립)
Z(canHoldItems) ── (독립)
S-1(완료) ──> S-2a(읽기·렌더러) ──> S-2b(쓰기·폼, 한 커밋)
S-2b ──> [대화형] W46-2 content:import 로 Item.sources 채우기
O(Origin) ──> [사람] 운영 배포 뒤 글쓰기 1회 확인
Q ── T(회귀망)
[사람] ADMIN_USER_IDS + 실제 DB 사건 1건 ──> E1 1b 큐 등록
[사람] 육안 확인 ──> 가드 1번 ──> K-삭제
```

| 요일 | 칸 1 | 칸 2 |
|---|---|---|
| 월 12-14 | W3 목록 3종 + 문구 | Z 작은 것 묶음 |
| 화 12-15 | S-2a 읽기 쪽 + 렌더러 | S-2b 쓰기 쪽(한 커밋) |
| 수 12-16 | O Origin 검사 | Q 투표 한도 함수 |
| 목 12-17 | T 라우트 테스트 | (넘친 칸 받기) |
| 금 12-18 | 회고 | — |
| 남는 칸 | W5-6 보호 중 문서 목록 | |

목요일 칸 2 를 비워 둔다. S-2a 의 미리보기(클라이언트 렌더러 문제)나 S-2b 가 넘칠 가능성이 가장 크다. 안 넘치면 W5-6 을 그 칸에 넣는다.

## 4. 변경 파일 표 (예정, 구현 때 `grep` 으로 확인)
| 작업 | 신규 | 수정 | 테스트 |
|---|---|---|---|
| W3 | — | `upkeep.ts`, `upkeep-service.ts`, `board.ts`, `contribute/page.tsx`, `theme/[slug]/page.tsx` | `upkeep.test.ts`, `board.test.ts` |
| Z | (`takedown-route.test.ts`) | `item/new/page.tsx`, `taxonomy.ts`, `api/items/route.ts`, 404 라우트 4개, `how-ranking-works/page.tsx`, `theme/[slug]/page.tsx`, `talk/page.tsx`, `api/admin/takedown/route.ts` | `taxonomy.test.ts`, takedown |
| S-2a | — | `page.tsx`(홈), `MarkdownEditor.tsx`, `WikiMarkdown.tsx`, `item/[itemSlug]/page.tsx`, `sources.ts`, `upkeep.ts`(`SOURCE_SECTION` export) | `wiki-markdown.test.ts`, `sources.test.ts` |
| S-2b | — | `api/items/route.ts`, `edit/route.ts`, `ItemForm.tsx`, `edit/page.tsx`, (`draft.ts`), `GLOSSARY.md` | `edit-filter-route.test.ts` 또는 새 `edit-route.test.ts`, `items-route.test.ts`, (`draft.test.ts`) |
| O | `src/lib/origin.ts`, `src/middleware.ts` | — | `origin.test.ts` |
| Q | — | `abuse.ts`, 투표 라우트 4개 | `abuse-limits.test.ts` |
| T | 라우트 테스트 4개 | — | 같음 |
| W5-6 | `app/protected/page.tsx` | `protection.ts`, `protection-service.ts`, `contribute/page.tsx`, `how-ranking-works/page.tsx` | `protection.test.ts` |

## 5. 용어 (GLOSSARY)
- S-2b 커밋에서 **출처**를 등록한다(W51 5절 정의 그대로).
- W3 의 새 목록 이름("90일 넘게 편집이 없는 문서", "나가는 링크가 없는 문서", "답변 없는 추천 요청")은 새 용어가 아니라 설명 문구다. "추천 요청"은 GLOSSARY 에 이미 있다.
- GLOSSARY 의 "토막 문서"·"기여할 거리"가 두 번씩 정의돼 있고 내용이 다르다(EGM M-9). 다음 GLOSSARY 편집(대화형) 때 하나로 합친다. W3 가 `/contribute` 를 여섯 목록으로 늘렸으므로 합칠 때 여섯 목록 기준으로 쓴다.
- W5-6 의 "보호 중 문서"는 기존 "반보호"·"확장 보호" 용어를 쓴다.
- Z 의 "항목" → "문서"는 GLOSSARY 의 기존 결정을 따른다.

## 6. 사용자 결정 필요 (기본값으로 진행한다)
1. **`ADMIN_USER_IDS` 설정**(P0). 없으면 E1 1a 가 작동하지 않고, 1b 는 큐에 오르지 않는다(1절 #11).
2. **화면 육안 확인**(K③④·E1·H2/H8, 1440·820·375px, 다크·라이트). 가드 1번·K-삭제가 막혀 있다. 이번 주 S-2a·W3·W5-6 화면도 같은 세션에서 보면 좋다.
3. **`WikiLink.tsx` 삭제**. S-2a 뒤 사용처가 0 이다. 기본값은 대화형 세션이 지우는 것이다(12-02 안 쓰는 컴포넌트 5개와 같은 절차).
4. **PROGRESS W51 "사람만: db:push" 줄 닫기**. 119행대로 12-10 에 반영됐다. 사람만 줄이라 이 세션은 바꾸지 않았다.
5. **콘텐츠 가격 정책 한 줄**(회고 4.8): 오늘 확인 못 한 가격은 `null`, 행사가는 넣지 않는다. 가이드라인에 넣을지.
6. **W52 영상 새 편 시작 여부**(회고 4.9).
7. W50·W51 에서 넘어온 것(변화 없음): L `aff8c28`·`mailto:`, OAuth 토큰 컬럼, 처리방침·약관 사실 4가지, 11-23 EGM 결정 1·3·4·5·6, `imageUrl` 방침, 섞인 목록 점수순 복구 여부.

## 7. 원칙 점검
- **ADR 0001**: 순위 점수를 바꾸는 작업이 없다. W3 목록과 보호 목록은 점수에 들어가지 않는다(`upkeep.ts` 머리 주석). Q 는 한도만 다룬다.
- **ADR 0006**: Z 의 `canHoldItems` 는 G1 라우트 가드와 같은 판정을 화면에 적용한다. 보호 목록의 1위 신호는 소분류 단위 `rankTier` 그대로다.
- **운영자 큐레이션 금지**: 기여할 거리·보호 목록 모두 규칙 계산이고, 기준 상수를 화면에 공개한다.
- **보안**: O 는 운영자 쓰기 라우트의 CSRF 를 막는다. S-2b 출처 URL 은 `httpUrl`·`checkEdit`·`nofollow ugc` 를 거친다. `findUnanswered` 는 `blindedAt: null` 을 유지하고 캐시 밖에서 읽는다. 검토는 O 뒤 `security-reviewer.md`, S-2a·W3 화면 뒤 `ux-reviewer.md` 관점으로 한 번씩 한다.

## 8. 위험 요약
| 위험 | 대응 |
|---|---|
| S-2a 뒤 본문 출처 절이 있는 문서에 "출처가 없습니다"가 뜬다 | 안내는 출처 0개 **이고** 본문 `## 출처` 절이 없을 때만(`SOURCE_SECTION` 공유, 2.3) |
| S-2a 미리보기가 서버 전용 렌더러를 못 쓴다 | 빨간 링크 없는 모드로 부른다(2.3). 목요일 칸 2 를 넘침 칸으로 비웠다 |
| S-2b 직후 옛 편집 창이 400 | 폼·API 한 커밋, "새로고침 후 다시 편집" 문구 |
| 임시 저장 복원이 출처를 지운다 | 2.4 의 `draft.ts` 확인 |
| Origin 검사가 프록시 뒤에서 같은 출처를 막는다 | `x-forwarded-host` 우선. 운영 배포 뒤 글쓰기 1회 확인(사람) |
| 운영 DB `db push` 가 `Item.sources` 를 빈 문자열로 채운다 | 사람만 줄: 백업 → `db push` → `select count(*) from Item where sources=''` 가 0 인지 확인, 아니면 `update Item set sources='[]' where sources=''`(12-10 사고, PROGRESS W51) |
| 90일 미편집 판정이 투표로 흐려진다 | `EditHistory` 기준(1절 #3) |
| 보호 목록 1위 신호가 느리다 | 쌍마다 `rankTier` 1회 + 60초 캐시, ponytail 에 근사 경로 |
| 육안 확인 6주째 공백 | 6절 2. 이번 주 새 화면(출처 섹션·W3·보호 목록)도 미확인으로 적는다 |
| 본문 출처 절과 `Item.sources` 가 둘 다 있는 문서는 출처가 두 번 보인다 | W46-2(대화형) 가 본문 절을 `sources` 로 옮길 때 풀린다. 2.3 위험 |
| 문서가 3000개를 넘으면 가장 오래 방치된 문서가 W3 목록에서 빠진다 | 화면에 "앞 3000개만 계산" 문구가 이미 있다. 넘으면 `groupBy orderBy/take` 로 DB 정렬 (2.1 ponytail) |
| 가져온 문서가 한꺼번에 90일을 넘겨 목록에 쏟아진다 | `createdAt` 기준이라 의도한 동작. 단 기존 문서를 갱신하는 가져오기가 `EditHistory` 를 남기는지는 미확인(10.2) |
| `takedown` 같은 대상 동시 두 호출이면 TAKEDOWN 행이 둘 생길 수 있다 | 유니크 제약은 스키마 변경이라 이번 주 규칙 4 로 보류. 운영자 단독 호출이라 중복 1행은 무해 |

## 10. EGM 검토 반영 (2026-12-14)
검토: `reviews/egm/2026-W52-upkeep-sources-hardening/consolidated_review_report.md`, 항목별 판정은 같은 폴더 `response.md`. 이 절은 검토 당시 이미 구현된 작업(12-13)을 기준으로 쓴 사후 기록이다.

### 10.1 검토한 대안과 기각 사유
| 작업 | 대안 | 기각 사유 |
|---|---|---|
| O Origin 검사 | `SameSite` 쿠키만 | NextAuth 기본 Lax 는 같은 사이트 하위 도메인 요청을 못 막는다. 운영자 쓰기 라우트가 생겼으므로 보조 방어를 둔다 |
| O | 허용 호스트 env·로그 전용 모드 | 설정이 늘고 값이 틀리면 같은 문제. 실패하면 미들웨어 한 줄을 되돌린다. 배포 뒤 글쓰기 1회 확인(사람) |
| O | `Content-Type` 강제 | `ViewBeacon` 등 클라이언트 호출을 하나씩 확인해야 한다. 이번 주는 뺐다(2.5) |
| S-2b | `sources` 선택 필드(`undefined`=유지) | 옛 편집 창이 출처를 못 바꾼 채 성공으로 보인다. 필수 + 400 "새로고침" 이 낫다. 임시 저장 복원은 optional 로 현재 출처 유지 |
| W3 | 정렬·상한을 DB 로 | 현재 규모(문서 수 천 단위 미만)에서 불필요. 임계 도달 시 전환(2.1 ponytail) |
| `takedown` | "상태가 바뀌었을 때만 기록" | 사건으로 블라인드된 대상에 기록이 없어지면 W51 9.2 의 구제 차단 근거가 사라진다 |
| W5-6 | `Item.score` 근사 | 문서 화면 배너와 어긋난다(2.6). 쌍마다 `rankTier` 1회 + 60초 캐시 |

### 10.2 확정한 결정
1. **`takedown`**: 재호출은 구제로 풀린 블라인드를 다시 가린다(운영자가 명시적으로 부른 임시조치). 공개 기록은 첫 호출의 TAKEDOWN 1건이 대표하고 재호출은 응답 `already: true` 만 남긴다. 한 호출에 기록을 두 번 쓰지는 않는다.
2. **"사건"**: GLOSSARY 정의를 따른다(신고가 기준에 도달하면 열리는 판정 단위, 대상 하나에 열린 사건은 하나). 이 설계서가 새로 정의하지 않는다.
3. **`checkEdit`**: before/after 를 비교해 새로 생긴 출처 URL 만 본다. 되돌리기는 `checkRestore` 가 같은 규칙으로 되살아나는 차단 URL 을 막는다. 되돌리기가 `Item.sources` 를 리비전 값으로 복원하는 것은 `tests/revert-sources.test.ts` 로 고정했다.
4. **답변 없는 추천 요청의 "답변"**: 삭제되지 않은(`isRemoved: false`) 최상위 댓글이다. 블라인드만 된 댓글은 답변으로 센다(블라인드는 임시조치이고 풀릴 수 있다).
5. **`isStale`**: `Math.floor((now - lastEditAt)/하루)` 가 90 이상이면 참. 달력 일·시간대에 의존하지 않는다.
6. **`canHoldItems`**: 하위 분류가 있는 중분류는 `isLeafCategory` 가 거짓이라 통과하지 않는다.
7. **W3 가정**: `content:import` 가 문서를 **생성**할 때 `revision: 1` 기록을 남기는 것은 확인했다. 기존 문서를 갱신하는 경로가 기록을 남기는지는 확인하지 못했다(대화형 W46-2 에서 확인).

### 10.3 완료 기준·Non-Goals·교훈
- 완료: 커밋마다 `tsc`·`vitest`, 작업 끝에 `build`. 화면 육안 확인은 이번 주도 하지 않았다(6절 2).
- Non-Goals: 스키마 변경, 순위 점수 변경, `Content-Type` 강제, 허용 호스트 env, 운영 DB 반영 절차 문서, 모바일 검색 진입(육안 확인 없이 넣지 않는다).
- 교훈: 신규 미들웨어·렌더러 통일·쓰기 API 계약 변경은 같은 날 두 칸에 두지 않는다.
- 대화형 확인 거리: 보호 목록의 신고 신호 조건(48시간·4일·서로 다른 신고자)이 `loadProtection` 과 같은 상수·함수를 쓰는지.

### 10.4 약어 보충
칸: 하루에 집는 작업 단위(하루 2칸). 무인 세션: 스크립트가 `claude -p` 로 돌리는 세션. 사람만·대화형만: 무인 세션이 집지 않는 줄. ponytail: 알려진 한계를 적는 주석 표지. 크기 `S`/`M`: ½일 미만/1~2일.

## 9. 약어
W3 기여할 거리 목록, Z 작은 것 묶음, S-2a/S-2b 출처 읽기/쓰기, O Origin 검사, Q 투표 한도 함수, T 라우트 테스트, W5-6 보호 중 문서 목록, E1 1b 신고 배심.
