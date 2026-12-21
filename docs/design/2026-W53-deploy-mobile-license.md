# W53 설계서: 배포 경로 · 모바일 진입점 · 검색 제한 · 라이선스 고지 (12/21~12/27)

작성: 2026-12-20 일요일 무인 설계 세션 (Claude). 코드는 수정하지 않았다.
기준: ROADMAP 에 W53 표가 없다(W51·W52 와 같다). 그래서 아래 둘을 기준으로 삼는다. ① W52 회고 4절 조정안 9개(`reviews/retro/2026-W52-retro.md`) ② 12-19 격차 분석의 "W53 후보"와 "권고"(`BACKLOG.md` "격차 분석 2026-12-19").
근거: `reviews/daily/2026-12-19-dev.md`, `2026-12-20-daily-report.md`, `inbox/gemini/2026-12-20-feedback-response.md`, `DEPLOY_NAS.md`, `docker-compose.yml`.
줄 번호는 2026-12-20 HEAD(`c1634e63`) 기준이다. 구현할 때 `grep` 으로 다시 확인한다.

## 0. 이번 주 규칙
1. 하루 2작업이다. 요일표(3절) 순서대로 하고, 넘치면 다음 날 첫 칸으로 민다.
2. 테스트를 먼저 쓴다(`tdd`). 테스트는 공개 경계(순수 함수, 라우트 응답, 렌더 결과)에서만 한다. 커밋마다 `npx tsc --noEmit`·`npx vitest run` 을 돌리고, 작업이 끝나면 `npm run build` 를 돌린다.
3. 무인 세션은 `[~]` 줄과 "사람만"·"대화형만" 줄을 집지 않는다. **요일표 칸마다 "무인 가능 / 대화형만"을 적었다**(BACKLOG 12-19 권고 1).
4. **대화형 세션도 요일표를 지킨다**(회고 4.1). 앞당길 이유(사용자 지시)가 있으면 그 칸을 `[x]` 로 닫고, 비게 된 날에 무엇을 할지 PROGRESS 에 새 줄로 적는다.
5. **이번 주는 스키마 변경이 없다.** `db:push` 도 없다.
6. 무인 세션은 파일을 지우지 않는다. `.env*`·`scripts/` 는 건드리지 않는다.
7. **"무인 가능" 기준**: 결정이 필요 없고 NAS 실행이 필요 없는 일만이다. NAS 에서 실행해 봐야 하는 일(N2)과 결정 대기 일(OAuth 등)은 무인이 아니다. 칸은 요일표의 한 자리, `[ ]` 대기 · `[x]` 완료 · `[~]` 보류, 넘침은 칸이 남을 때 집는 줄이다.
8. **사람 호칭**: 소유자(이 프로젝트의 사용자 본인), NAS 운영자(배포를 하는 사람, 지금은 소유자와 같다), 이용자(사이트 방문자). 도메인 용어 "운영자"(`ADMIN_USER_IDS`)와 섞어 쓰지 않는다.
9. 약어(N1·N2·L·M·R·J·P·A)는 9절에 있다. 규모는 "소/중"으로 적는다(작업 약어 M·L 과 글자가 같아 혼동을 피한다).
10. 2026-12-21 EGM 검토 응답(`reviews/egm/2026-W53-deploy-mobile-license/response.md`)을 반영해 이 설계서를 한 번 고쳤다. 소유자 결정 4건은 6절의 기본값으로 진행한다.

## 1. 기준 대비 바뀐 것과 이유
| # | 변경 | 이유 |
|---|---|---|
| 1 | **월요일 첫 칸이 N(배포 경로)이다. compose 환경변수 누락을 고치는 일이 더해졌다** | `docker-compose.yml:25~34` 의 `app.environment` 는 변수를 하나씩 나열한다. `env_file` 은 없다. 이 목록에 `ADMIN_USER_IDS` 가 없다. 그래서 소유자가 NAS 의 `.env` 에 값을 넣어도 컨테이너에 전달되지 않는다. `.env` 는 `${…}` 치환에만 쓰이고, 이미지에도 들어가지 않는다(`.dockerignore:6` 이 `.env` 를 뺀다). 회고 5절과 BACKLOG P0 가 매일 올리는 소유자 몫은 NAS 에서 효과가 없었을 가능성이 크다(NAS 에서 실측하지는 않았다). `src` 의 `process.env.*` 와 compose 목록을 대조했다. 빠진 런타임 키는 `ADMIN_USER_IDS` 하나다(`NODE_ENV` 는 이미지가, `NEXT_PUBLIC_ADS_ENABLED` 는 빌드가 정한다). BACKLOG 권고 3(반영 절차 문서를 첫 칸에)과 같은 칸에 묶는다 |
| 2 | **검색 요청 제한(R)은 스키마 없이 한다.** 범위는 `/api/search` 와 `/search` 페이지다 | 회고 4.8 과 BACKLOG 는 "스키마 필요"로 적었다. 하지만 `views.ts:28` 의 `createIpLimiter`(메모리, IP별)가 이미 있고 `api/views` 가 쓴다. BACKLOG 후보 3 의 "`countSince` 재사용"은 사용자별 DB 집계라 익명 GET 에는 맞지 않는다. 그리고 `search/page.tsx:25,31` 은 `/api/search` 를 거치지 않고 prisma 를 직접 부른다. API 만 막으면 주 경로가 열려 있다. 한도기 하나를 두 곳이 같이 쓴다. 앱으로 할지 NAS 프록시로 할지는 기본값을 앱으로 정했다(6절 2). 프록시로 바뀌어도 이 칸을 되돌리지 않아도 된다(둘이 겹쳐도 무해) |
| 3 | **"테마" 16건은 칸이 아니라 작은 묶음(J)의 한 항목이다** | grep 결과 16건 모두 주석·JSDoc 이다. 사용자에게 보이는 문자열은 0건이다. BACKLOG 의 "사용자에게 보이는 오류 문구부터"는 해당이 없다. `abuse.ts:21` 주석("시간당")과 상수(`THEME_PROPOSALS_PER_DAY`)가 어긋난 것도 같이 고친다 |
| 4 | **라이선스 고지(L)를 넣는다** | 12-02 소유자 승인(본문 CC BY-SA 4.0, 데이터 CC BY 4.0, `PROGRESS.md:95`)이 있는데 화면에 고지가 없다(`layout.tsx:74~83`). 승인이 끝났으므로 무인 칸이다. 회고 3.2(큐가 이틀째 빔)에 대한 답이기도 하다. 5번(미완성 고지를 노출하지 않는다)과 모순이 아니다: 라이선스 문장은 승인이 끝난 완성된 고지이고, 처리방침은 빈칸이 남은 미완성 고지다 |
| 5 | **처리방침은 화면 틀을 만들지 않는다. 수집 항목 초안 문서(P)만 쓴다** | BACKLOG P0 는 "빈칸 4곳 표시로 틀을 먼저 만들 수 있는지" 정하라고 했다. 빈칸이 있는 처리방침을 공개 화면에 두면 미완성 고지가 운영 중에 노출된다. 코드에서 읽을 수 있는 사실(무엇을 저장하고 언제 지우는지)만 문서로 정리한다. 그러면 사용자는 4가지만 채우면 된다 |
| 6 | **12-20 수용분 A①·A②를 목요일 두 칸에 넣는다. A③(채우기 모드)만 넘침 `[~]`** | RELAY "상호 피드백 시퀀스" 4는 "수용된 코드·설계 변경은 대화형 Claude 가 구현"이라고 한다. 하지만 수용 수정은 전에도 요일표 `[ ]` 칸에 들어갔다(W49 R-1·R-2, W50 A·B, 12-14 EGM 응답 테스트). 목요일을 비우면 회고 3.2(큐가 빔)가 되풀이된다. A①(`force=1` 로그)·A②(`loading-skeleton` 렌더 검사)는 S 이고 스키마가 없으며 테스트 먼저 할 수 있다. 대화형이 먼저 하면 0절 4 대로 `[x]` 로 닫는다 |
| 7 | **사용자 결정에 묶인 후보는 넘침 `[~]` 이다** | 무인 칸은 8개(N·L·M·R·J·P·A①·A②)다. OAuth 토큰 비우기, 계정 삭제 최소안, `content:check` 가격 검사는 결정 전에 집지 않는다(BACKLOG 권고 1). 결정이 오면 `[ ]` 로 바꾼다 |
| 8 | **육안 확인을 고정 `[~]` 줄로 둔다(회고 4.4).** 화면 목록은 2.8 | 사람·대화형 몫이다. 8주째다 |
| 9 | **사람 몫은 한 줄 묶음으로 만든다(회고 4.3).** Orca 터미널 확인은 뺐다 | 12-20 점검에서 안티·안티-영상이 모두 재가동됐다(회고 4.5 해결). 이미 풀린 일을 다시 올리지 않는다(회고 3.1). 기존 사람 줄(W51 120행 등)은 이 세션이 바꾸지 않는다 |
| 10 | E1 1b 는 큐에 올리지 않는다(회고 4.7). W49 7절 표도 고르지 않는다(회고 4.8) | `ADMIN_USER_IDS` 가 선행이다. 이번 주 N 이 끝나야 NAS 에서 그 설정이 의미를 가진다. 스키마 묶음이 없는 주다 |

## 2. 작업별 설계

### 2.1 N 배포 경로: compose 환경변수 + 반영 절차 (규모 소+소, 월 칸 1)
**N1 은 무인 가능**(compose 한 줄·테스트·문서 초안), **N2 는 대화형·사람**(NAS 에서 절차를 실행해 문구 확정, `.env*.example` 줄 추가). EGM 검토로 나눴다.
- **compose** (`docker-compose.yml` `app.environment`): `ADMIN_USER_IDS: ${ADMIN_USER_IDS:-}` 한 줄을 `CRON_SECRET` 아래에 넣는다. 비어 있으면 아무도 운영자가 아니다. 이것은 `operator.ts:1~3` 의 fail closed 와 같은 동작이다.
- **반영 절차** (`DEPLOY_NAS.md`): 새 절 "업데이트할 때(스키마가 바뀐 버전 포함)"를 "백업과 복구" 절 앞에 둔다. compose 흐름은 `migrate` 가 `app` 보다 먼저 자동 실행되는 구조다(`docker-compose.yml:37~39`). 그래서 백업은 `up` 전에 한다.
  1. **백업**: 기존 "백업과 복구" 절의 명령에서 **마지막 줄 `docker compose start app` 을 뺀 것**을 쓴다(그 줄이 2단계 전에 옛 앱을 다시 켠다). 순서는 `sudo docker compose stop app` → `docker run … cp /data/lifipedia.db /backup/lifipedia-<날짜>.db`. 문서에는 "업데이트 전용 백업"으로 명령을 따로 적는다.
  2. `git pull` → `sudo docker compose up --build migrate` (`db push` 만 하고 끝난다. `app` 은 아직 띄우지 않는다). 성공 기준: 종료 코드 0.
  3. `Item.sources` 빈 문자열 정리(**12-10 이전에 `db push` 한 DB 에서만 필요**, 새 DB 에는 해당 없음): `sudo docker compose run --rm migrate sh -c "echo \"update Item set sources='[]' where sources='';\" | npx prisma db execute --stdin --schema prisma/schema.prisma"`. 멱등이라 늘 실행해도 된다. `app` 보다 먼저 해야 문서 화면이 P2023 으로 죽는 구간이 없다. 성공 기준: 종료 코드 0. 근거: 12-10 사고(`PROGRESS.md:119`)
  4. 운영자 지정: `.env` 에 `ADMIN_USER_IDS=<내 User.id>` (쉼표로 여럿). **id 를 보는 방법은 N2 가 NAS 에서 확정한다**(문서에 `[확인 필요]` 로 표시). `migrate` 에 `ports` 가 없어 `prisma studio` 는 브라우저로 열 수 없다. 첫 배포는 로그인으로 `User` 행이 생긴 뒤에야 id 를 알 수 있으므로 **첫 배포는 4단계를 5단계 뒤로 미루고 `ADMIN_USER_IDS` 설정 뒤 5단계를 한 번 더 한다**
  5. `sudo docker compose up -d --build app` → 로그인한 브라우저로 글쓰기 1회(Origin 검사가 프록시 뒤에서 같은 출처를 막지 않는지, `middleware.ts`), `/admin/cases` 가 403 이 아닌지
  - `migrate` 가 데이터 손실 변경으로 멈추면 기존 "문제 해결" 절로 연결한다.
- **`.env.docker.example`·`.env.example` 에 `ADMIN_USER_IDS=` 줄이 없으면 추가하는 일은 N2(대화형 몫)이다**(0절 6). 이 세션은 권한 설정 때문에 두 파일을 읽지 못했다.
- **테스트(먼저)** `tests/compose-env.test.ts`: `src/**/*.{ts,tsx}` 에서 `process.env.([A-Z_]+)` 를 모은다. `NODE_ENV` 와 `NEXT_PUBLIC_` 로 시작하는 키는 뺀다. 남은 키가 모두 `docker-compose.yml` 의 **`app.environment` 구간**에 `KEY:` 로 있는지 본다(`migrate`·`seed` 에만 있는 경우는 통과시키지 않는다). 지금은 `ADMIN_USER_IDS` 하나가 빠져 실패한다. 다음에 환경변수를 새로 만들 때도 같은 누락을 막는다. YAML 파서는 쓰지 않는다(의존성 없음, 문자열 검사). **한계**: `process.env['X']`·구조분해 `const { X } = process.env` 는 잡지 못한다. `.env*.example` 은 테스트에 넣지 않는다(무인에서 통과 불가).
- **데이터**: 없음. **API**: 없음. **화면**: 없음.
- **위험**: 3단계의 `prisma db execute` 는 결과 행을 출력하지 않는다. 그래서 확인 대신 멱등 `update` 를 실행한다. N2 가 NAS 에서 한 번 실행해 보고 문구를 고친다. compose 를 바꾸면 소유자는 다음 `up -d --build` 때 반영된다.

### 2.2 L 라이선스 고지 (규모 소, 월 칸 2, 무인 가능)
- **컴포넌트**: `layout.tsx:74~83` 의 `<footer>` 를 `src/components/SiteFooter.tsx` 로 옮긴다(훅 없음, 서버 컴포넌트). `layout.tsx` 는 `<SiteFooter />` 만 부른다. 기존 링크 3개와 문구는 그대로 둔다.
- **문구**: 한 줄을 더한다. "문서 본문은 CC BY-SA 4.0, 데이터는 CC BY 4.0 으로 이용할 수 있습니다." 두 라이선스 이름은 `https://creativecommons.org/licenses/by-sa/4.0/deed.ko` 와 `https://creativecommons.org/licenses/by/4.0/deed.ko` 로 연결한다(`rel="license"`). 문장은 기존 푸터 문구 줄 바로 아래 `<p>` 한 개로 둔다. "데이터"가 무엇인지(가격·티어·출처 목록 같은 구조화 필드)는 처리방침·약관이 생길 때 정한다. 이번에는 소유자가 승인한 문장만 쓴다(6절 4). **비목표**: 기여자 동의 문구(편집 화면의 "저장하면 CC BY-SA 에 동의"류)는 이번에 넣지 않는다.
- **링크 방식**: 외부·내부 링크 모두 `<a>` 로 쓴다(푸터는 전체 새로고침이어도 된다. 테스트에서 `next/link` 렌더 문제를 처음부터 피한다). 그래서 `layout.tsx` 에서 `Link` 를 더 쓰지 않으면 `import Link` 를 지운다(`tsc` 가 알려 준다).
- **테스트(먼저)** `tests/site-footer.test.ts`: `renderToStaticMarkup(SiteFooter())` 결과에 두 라이선스 링크(href)와 `rel="license"`, 기존 `/moderation-log` 링크가 있다. 렌더 방식은 `tests/wiki-markdown.test.ts:6` 과 같다.
- **데이터**: 없음. **API**: 없음. **화면**: 모든 페이지 푸터에 한 줄이 더해진다.
- **위험**: `copy-guard.test.ts` 가 푸터 문구를 보는지 구현 때 확인한다.

### 2.3 M 모바일 헤더 진입점 (규모 소, 화 칸 1, 무인 가능)
근거: BACKLOG 12-19 P1. `Header.tsx:26` 검색창은 `hidden sm:block`, `:44,59,62` 링크는 `hidden md:inline-flex`(상황 갤러리 만들기 `/themes/new` 는 `lg`)다. 640px 미만에서는 검색이, 768px 미만에서는 최근 변경·기여할 거리·순위 산정 방식이, 1024px 미만에서는 상황 갤러리 만들기가 사라진다. 쇼츠 유입은 모바일이 주 경로라고 가정한다(실측 없음).
- **컴포넌트**: `src/components/MobileNav.tsx`. 네이티브 `<details>`/`<summary>` 를 쓰되, **링크를 눌러 이동한 뒤 `<details>` 가 열린 채 남는 결함을 처음부터 막는다**: 작은 클라이언트 컴포넌트(`'use client'`, `usePathname()` 이 바뀌면 `open` 해제). 클래스는 **`lg:hidden`** 이다(`/themes/new` 가 `lg` 에서만 보이므로 768~1023px 에서도 메뉴에 링크가 있어야 한다. 그 구간에서는 헤더 링크와 겹쳐도 무해하다). 패널은 `<summary>` 아래 `absolute` 로 헤더 밑에 띄우고, 검색 입력은 기존 `field` 클래스, 링크는 기존 `nav-link` 클래스를 쓴다(`Header.tsx` 에서 같은 이름을 확인해 쓴다).
  - `<summary>` 는 "메뉴"이고, `aria-label` 은 "메뉴 열기"다.
  - 안에 검색 폼이 있다: `<form action="/search" method="get" role="search">` + `<input type="search" name="q" aria-label="검색" placeholder="상황 갤러리, 분류, 문서 검색">`. 라우터가 필요 없고 JS 없이도 된다. `/search` 는 이미 `q` 를 읽는다(`search/page.tsx:16`).
  - 링크 4개: `/recent` 최근 변경, `/contribute` 기여할 거리, `/how-ranking-works` 순위 산정 방식, `/themes/new` 상황 갤러리 만들기.
  - `Header.tsx` 는 `<MobileNav />` 를 `AuthButton` 앞에 넣기만 한다. 데스크톱 쪽 마크업은 바꾸지 않는다.
- **테스트(먼저)** `tests/mobile-nav.test.ts`: `renderToStaticMarkup(MobileNav())` 결과를 본다.
  - `<details` 와 `lg:hidden` 이 있다. (`usePathname` 은 라우터 컨텍스트 없이 `null` 을 돌려주므로 서버 렌더 테스트가 된다. 안 되면 `vi.mock('next/navigation')` 한 줄.)
  - `action="/search"` 폼에 `name="q"` 입력이 있다.
  - 링크 4개의 href 가 있다.
- **데이터**: 없음. **API**: 없음. **화면**: 1024px 미만 헤더 오른쪽에 "메뉴" 버튼이 생긴다.
- **위험**:
  - 이동 뒤 닫힘은 래퍼가 처리한다. 육안 확인(2.8)에서 실제로 닫히는지 본다.
  - 640~1023px 에서는 헤더 검색창과 메뉴 안 검색이 둘 다 보인다. 메뉴 안 검색 폼에 `sm:hidden` 을 붙인다.
  - 헤더 높이 `h-16` 안에 들어가는지는 375px 육안 확인 항목이다.

### 2.4 R 검색 요청 제한 (규모 소, 화 칸 2, 무인 가능)
- **한도기** (`src/lib/search-limit.ts`, 새 파일 1개): `export const SEARCH_IP_LIMIT_PER_MINUTE = 60;`, `allowSearch(headers: Headers): boolean`. IP 는 `x-forwarded-for` 첫 값이다(`api/views/route.ts:16` 과 같은 규칙). **헤더가 없으면 한도를 적용하지 않고 `true` 를 돌려준다**(fail open, 6절 2). `'unknown'` 한 키를 모두가 공유하면 직접 포트 배포(방법 A·B, `docker-compose.yml:40~41`)에서 정상 이용자끼리 서로 막기 때문이다. `api/views` 는 건드리지 않는다(목적이 다르고, views 의 기존 동작을 바꾸지 않는다).
  - Next 는 라우트 핸들러와 서버 컴포넌트에서 같은 모듈을 따로 만들 수 있다. 그러면 예산이 30+30 으로 갈린다. 한 예산을 보장하려고 `db.ts:3~9` 처럼 `globalThis` 에 한도기를 둔다: `const g = globalThis as unknown as { searchLimiter?: ReturnType<typeof createIpLimiter> }; export const allowSearch = (g.searchLimiter ??= createIpLimiter(SEARCH_IP_LIMIT_PER_MINUTE, 60_000));`(`db.ts` 와 달리 production 에서도 저장한다).
  - 문서 첨부 검색(`PostThread.tsx:177`, 300ms 디바운스, 글자마다 호출)도 같은 예산이다. 한 번 검색에 10~15회가 든다고 **추정**해 분당 60회(약 4번 검색)로 잡았다. 걸리면 상수를 올리거나 한도기를 첨부용/페이지용으로 나눈다(지금은 한 예산으로 시작).
- **라우트** (`api/search/route.ts`): 파싱 전에 `if (!allowSearch(request.headers)) return fail(429, '검색 요청이 너무 잦습니다. 잠시 뒤 다시 시도해 주세요.')`. 첨부 검색 쪽(`PostThread`)이 응답 오류를 이용자에게 보이는지 구현 때 확인하고, 안 보이면 같은 문장을 한 줄로 보인다.
- **페이지** (`search/page.tsx`): `await headers()` 로 같은 검사를 한다. `q` 가 비어 있으면 검사하지 않는다(prisma 도 부르지 않는다). 막히면 prisma 를 부르지 않고 같은 문장을 `<p>` 한 줄로 보인다. 상태 코드는 200 그대로다(서버 컴포넌트).
- **테스트(먼저)** `tests/remaining-routes.test.ts` 의 search 블록에 3건을 더한다. ① 같은 `x-forwarded-for` 로 61번째 호출이 429, 다른 IP 는 200. ② **헤더 없는 요청은 61번째도 200**. 한도기의 창 동작은 `views` 테스트가 이미 덮는다. 페이지는 테스트하지 않는다(같은 함수 호출 한 줄).
- **데이터**: 없음(메모리). **API**: `GET /api/search` 에 429 응답이 생긴다. **화면**: `/search` 에 제한 안내 문장.
- **위험**:
  - `x-forwarded-for` 는 위조할 수 있고, 헤더를 아예 안 보내면 제한을 받지 않는다. 3000번 포트를 직접 여는 배포(`DEPLOY_NAS.md` 방법 A, 역방향 프록시 없음)에서는 한도를 피할 수 있다. 역방향 프록시가 헤더를 덮어쓰는 배포에서만 유효하다. `ponytail:` 주석에 이 한계와 "프록시 쪽 제한으로 옮기기"를 적는다. 6절 2 의 기본값이 이것이다.
  - 메모리라 앱이 재시작되면 초기화되고, 인스턴스가 여럿이면 나뉜다. NAS 단일 컨테이너라 지금은 해당이 없다.
  - 테스트끼리 한도기 상태가 공유된다. 테스트마다 다른 IP 를 쓴다.

### 2.5 J 작은 것 묶음 (규모 소, 수 칸 1, 무인 가능)
작업 하나, 커밋 하나다.
1. **"테마" 주석 16건**을 GLOSSARY 용어로 바꾼다. 대상은 `src/app/api/cron/lifecycle/route.ts:11~13`, `src/app/api/items/route.ts:69`, `src/app/api/search/route.ts:12`, `src/app/api/themes/[slug]/follow/route.ts:9`, `src/app/api/themes/route.ts:49`, `src/lib/abuse.ts:21,24`, `src/lib/scoring-service.ts:46`, `src/lib/snapshot.ts:50`, `src/lib/theme-lifecycle.ts:2,15,37,48`, `src/lib/tier.ts:24`(줄 번호는 `grep -rn 테마 src` 로 다시 확인한다. R 이 `api/search/route.ts` 를 고치면 줄이 밀리므로 줄이 아니라 문자열로 찾는다). **치환 규칙**: 문서를 가진 단위·순위·티어 이야기면 "상황 갤러리 또는 소분류", 분류 계층 이야기면 "분류 갤러리", 상황 이야기면 "상황 갤러리", 둘 다면 "상황 갤러리·분류 갤러리"로 풀어 쓴다. "갤러리" 단독과 "갤러리(상황·분류)" 괄호 표기는 쓰지 않는다(GLOSSARY `_Avoid_`). 식별자(`theme`, `Theme`, 경로)는 그대로다. `src/lib/abuse.ts:24` 의 "항목"도 "문서"로 바꾼다.
2. **`abuse.ts:21`**: "시간당 테마 제안 상한" → "하루 상황 갤러리 제안 상한"(상수 이름 `THEME_PROPOSALS_PER_DAY` 와 맞춘다).
- **테스트**: 없음(주석). 끝나면 `src` 에서 `테마` grep 0건을 dev 보고에 적는다.
- **데이터·API·화면**: 없음.
- **위험**: R 이 `api/search/route.ts` 를 먼저 고친다. 그래서 J 는 R 뒤다.

### 2.6 P 처리방침 수집 항목 초안 (문서, 수 칸 2, 무인 가능)
- **소비자**: 소유자가 처리방침을 쓸 때 근거로 삼는 자료다. 공개 문서가 아니다. `docs/legal/` 는 새 폴더이고, `docs/README.md` 문서 지도에 한 줄을 더하는 것이 규약이다.
- **산출물**: `docs/legal/privacy-draft.md`(새 문서). 코드에서 읽을 수 있는 사실만 쓴다. 표마다 근거를 파일:줄로 단다. 표 열은 `항목 / 저장 위치 / 보관 기간 / 근거(파일:줄)` 로 통일한다.
  - 수집 항목: `User`·`Account`(OAuth 토큰 컬럼 `schema.prisma:68,69,73`)·`Session`, 기여 기록(`EditHistory`·`ContributionEvent`), 신고·사건·제재, 조회 표식(`vid` 쿠키·`ViewMark`·`PageView`)
  - 보관 기간: `ViewMark` 2일, **읽은** 알림만 90일(`api/cron/lifecycle/route.ts:39~40`, 안 읽은 알림은 지우지 않는다), 나머지는 기한 없음. `ViewMark` 와 알림 삭제는 NAS 작업 스케줄러에 lifecycle 이 등록돼 있어야 동작한다(`DEPLOY_NAS.md:151`)
  - 제3자: GitHub·Google OAuth
  - 쿠키: 세션 쿠키, `vid`(1년, `HttpOnly`, `api/views/route.ts:49`)
  - 빈칸 4곳은 `[운영자 확인 필요: 책임자 연락처]`·`[…: 서버 위치]`·`[…: OAuth 제공자 확정]`·`[…: 백업 주기와 보관 기간]` 으로 표시한다
  - 계정 삭제 절차는 "현재 기능 없음. 요청 시 수동 처리는 **가정**이고 소유자 확정이 필요하다"로 적고 BACKLOG P1 을 가리킨다
- `docs/README.md`(문서 지도)에 한 줄을 더한다.
- **화면**: 만들지 않는다(1절 #5). **데이터·API**: 없음. **테스트**: 없음(문서).
- **위험**: 법률 문서가 아니다. 공개 전 법률 검토는 ROADMAP 보상 3단계와 같이 한다. 문서 머리에 이 점을 적는다.

### 2.7 A 12-20 수용분 (A① 목 칸 1, A② 목 칸 2, 무인 가능. A③ 넘침 `[~]`)
근거: `inbox/gemini/2026-12-20-feedback-response.md` 1·2·4. 테스트 먼저 구현한다. 대화형이 먼저 하면 그 칸을 `[x]` 로 닫는다.
1. **`force=1` 구조화 로그** (`snapshot.ts:53~70`): `force` 일 때 가드가 `count` 를 건너뛴다. 그래서 "기존 행 수"를 남기려면 `force` 분기에서 가드와 같은 조건(`prisma.rankingSnapshot.count({ where: { periodType, periodKey } })`)으로 `count` 를 따로 한 번 부른다. `console.info(JSON.stringify({ event: 'snapshot.force', periodType, periodKey, existingRows, at: new Date().toISOString() }))`. 테스트: `snapshot-guard.test.ts` 에 `console.info` spy 1건(`existingRows` 값과 `event` 를 단언). 회귀: 기존 "force 없으면 건너뜀"·"force 면 덮어씀" 테스트가 그대로 통과한다. 이 변경은 기록 값이 아니라 로그만 더하지만 `force` 분기에 `count` 질의를 하나 더하므로 순위·티어 계산 경로는 건드리지 않고 스냅샷 기록 경로를 건드린다.
2. **`loading-skeleton.test.ts`**: `renderToStaticMarkup(Loading())` 로 바꾼다. 검사 내용(`role="status"`, `sr-only`, `motion-safe:animate-pulse` 만)은 그대로다.
3. **누락분 채우기 모드** (`fill=1`): 끝난 기간에 행이 있어도, (상황 갤러리 또는 소분류, 티어) 쌍 가운데 행이 **하나도 없는 쌍만** 기록한다. 있는 행은 덮어쓰지 않는다(과거 순위 재현 원칙과 충돌 없음: 이미 박제된 행을 바꾸지 않는다). `force` 와 같이 오면 400. 테스트 먼저: 행이 있는 쌍은 `upsert` 를 부르지 않는다. 우선순위 낮음(월 1회 cron, `force=1` 복구 경로 있음). **착수할 때** 데이터(스키마 없음)·API(`GET/POST /api/cron/snapshot?fill=1`)·화면(없음)·위험(기간 중간에 만든 문서가 누락 쌍으로 잘못 채워질 수 있음) 줄을 이 절에 보강한다.

### 2.8 육안 확인 세션 (사람·대화형, 고정 `[~]`)
회고 4.4 목록에 이번 주 화면을 더한다. 1440·820·375px, 다크·라이트로 본다.
- 출처 섹션·각주, `/contribute` 6종 목록, `/protected`, 본문 바로가기 링크, `loading` 스켈레톤, `FollowButton` 실패 문구, K③④·E1(`/admin/cases`·`/moderation-log`)·H2/H8
- W53: 모바일 메뉴(375px 에서 열기·검색·링크 이동 뒤 열린 상태), 푸터 라이선스 줄, `/search` 제한 문장(31회 새로고침)
- 끝나면 W51 "육안 확인" 줄에 날짜를 적고 가드 1번·K-삭제를 `[ ]` 로 바꾼다.

## 3. 순서·의존성·요일표
의존성:
- R → J (`api/search/route.ts` 를 둘 다 고친다)
- N → 사람 몫 `ADMIN_USER_IDS` 가 NAS 에서 의미를 가진다 → E1 1b 착수 조건
- M·L 의 화면 확인은 2.8
- 나머지는 서로 독립이다

| 요일 | 칸 1 | 칸 2 |
|---|---|---|
| 월 12-21 | N1 배포 경로 (무인 가능, N2 는 대화형) | L 라이선스 고지 (무인 가능) |
| 화 12-22 | M 모바일 메뉴 (무인 가능) | R 검색 제한 (무인 가능) |
| 수 12-23 | J 작은 것 (무인 가능) | P 처리방침 초안 문서 (무인 가능) |
| 목 12-24 | A① `force=1` 로그 (무인 가능) | A② `loading-skeleton` 렌더 검사 (무인 가능) |
| 넘침 | A③ 채우기 모드 → (사용자 결정이 오면) OAuth 토큰 비우기 → `content:check` 가격 검사 | |
| 금 12-25 | 회고 | |
| 토 12-26 | 격차 분석·BACKLOG | |

## 4. 변경 파일 표 (예정, 구현 때 `grep` 으로 확인)
| 작업 | 파일 | 새 파일 |
|---|---|---|
| N1 | `docker-compose.yml`, `DEPLOY_NAS.md` | `tests/compose-env.test.ts` |
| L | `src/app/layout.tsx` | `src/components/SiteFooter.tsx`, `tests/site-footer.test.ts` |
| M | `src/components/Header.tsx` | `src/components/MobileNav.tsx`, `tests/mobile-nav.test.ts` |
| R | `src/app/api/search/route.ts`, `src/app/search/page.tsx`, `tests/remaining-routes.test.ts` | `src/lib/search-limit.ts` |
| J | 주석 10파일(2.5, 저장소 상대 경로는 2.5 에 있다) | 없음 |
| P | `docs/README.md` | `docs/legal/privacy-draft.md` |
| A①·A② | `src/lib/snapshot.ts`, `tests/snapshot-guard.test.ts`, `tests/loading-skeleton.test.ts` | 없음 |

## 5. 용어 (GLOSSARY)
새 용어는 없다. J 는 기존 용어("상황 갤러리"·"분류 갤러리"·"문서")만 쓴다. "라이선스"는 화면 문구일 뿐 도메인 용어가 아니다.

## 6. 소유자 결정
### 기본값으로 진행한다 (EGM 검토 응답, 2026-12-21)
1. **사람 몫 한 줄 묶음**(회고 4.3): ① N 뒤 NAS `.env` 에 `ADMIN_USER_IDS` + `up -d --build` + 사건 1건 확인 ② W51 120행(`db:push` 사람만) 닫기, 12-10 반영 ③ O 배포 뒤 글쓰기 1회 ④ 처리방침 운영자 사실 4가지(P 초안의 빈칸) ⑤ 가격 정책 한 줄(12-20 점검 제안: "조회일 국내 정식 판매처 최저 판매가, 품절·해외구매·한정 행사 제외") ⑥ 육안 확인 날짜 ⑦ 쇼츠 업로드 시작일·주기
2. **검색 제한 위치**: 기본값은 **앱**(R)이고 **헤더가 없으면 한도를 건너뛴다**(fail open). 역방향 프록시를 쓰기로 하면 프록시 쪽 제한을 더한다(앱 제한은 그대로 둬도 무해하다).
3. **`Item.sources=''` 정리**: 수동 절차를 유지하고(2.1 3단계) "12-10 이전에 `db push` 한 DB 에서만 필요"로 한정한다. `migrate` command 에 붙이거나 읽기 쪽에서 `''` 를 `[]` 로 보는 안은 이번 주 범위(코드 변경 최소) 밖이라 후속이다.
4. **라이선스 "데이터" 범위**: L 은 12-02 에 승인된 문장 전체를 쓴다. "데이터" 범위 정의는 약관과 같이 한다. 이 줄을 빼려면 소유자가 정한다.
### 결정 대기 (집지 않는다)
5. **OAuth 토큰을 DB 에 남길지**(`schema.prisma:68,69,73`): 기본값이 없다. 비우면 이후 OAuth API 재사용이 불가하고 되돌릴 수 없다. 지금 코드는 토큰을 쓰지 않는다(`auth.ts` 에 토큰 사용 0). 토큰은 백업에 계속 복제된다. 결정이 오면 넘침 `[~]` 를 `[ ]` 로 바꾼다.

## 7. 원칙 점검
- 조회수를 순위 점수에 넣는 변경이 없다(ADR 0001). 순위·티어 **계산**을 건드리는 작업이 없다(ADR 0006). 다만 A①·A③ 은 스냅샷 기록 경로를 건드린다(2.7).
- 운영자 큐레이션이 늘지 않는다. N 은 이미 있는 운영자 판정(E1 1a)을 배포에서 켜는 일일 뿐이다.
- 새 의존성은 없다. 렌더 테스트는 이미 설치된 `react-dom/server` 를 쓴다.

## 8. 위험 요약
| 위험 | 작업 | 대응 |
|---|---|---|
| 소유자가 compose 반영 전 `.env` 만 고치고 "설정했다"고 여긴다 | N1 | 절차 5단계에 `up -d --build` 와 `/admin/cases` 403 아님 확인을 넣는다 |
| `prisma db execute` 가 결과를 안 보여 `sources=''` 확인이 불확실하다 | N1·N2 | 멱등 `update` 로 대신한다. N2 가 NAS 에서 한 번 실행해 본다 |
| `x-forwarded-for` 위조·누락으로 검색 제한을 우회한다 | R | 프록시 뒤에서만 유효하다고 주석에 적는다. 6절 2 |
| 문서 첨부 검색이 한도에 걸린다 | R | 분당 60(추정). 걸리면 상수를 올리거나 `PostThread` 디바운스를 늘린다 |
| 메뉴가 이동 뒤 열린 채 남는다 | M | 클라이언트 래퍼(`usePathname`)로 처음부터 막고 육안 확인(2.8) |
| 스냅샷 `force` 분기에 질의가 하나 늘어난다 | A① | 가드와 같은 조건 `count`, 기존 테스트 회귀 |
| 처리방침 초안이 법률 문서로 오해된다 | P | 문서 머리에 "초안, 법률 검토 전"을 적는다 |
| 대화형이 또 요일표를 앞당겨 무인 칸이 빈다 | 전체 | 0절 4. 앞당기면 비는 날의 할 일을 PROGRESS 에 새로 적는다 |

## 9. 약어
N1 배포 경로(무인) · N2 NAS 실행 검증(대화형), L 라이선스 고지, M 모바일 메뉴, R 검색 제한, J 작은 것, P 처리방침 초안, A 12-20 수용분(①②는 목요일 무인 칸, ③은 넘침). 앞 주 약어(E1, K, O, Q, S, T, W3, W5-6)는 W52 설계서 9절과 같다.
