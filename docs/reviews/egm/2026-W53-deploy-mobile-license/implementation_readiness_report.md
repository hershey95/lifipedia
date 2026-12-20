# Stage 9 구현 준비도 보고서 (readiness · codebase-details · style)

대상: `docs/design/2026-W53-deploy-mobile-license.md` 2절(30~113행). 설계서에 "Detailed Implementation Plan" 류 머리글이 없어 2절을 DetailedRange 로 가정했다. 설계서는 수정하지 않았다.

## 코드 대조에서 맞다고 확인된 것 (codebase-details)
- 설계서가 인용한 줄 번호 전부 일치: `docker-compose.yml:25~34, 37~39`, `views.ts:28`, `api/views/route.ts:16`, `search/page.tsx:16,25,31`, `Header.tsx:26,44,59,62`, `layout.tsx:74~83`, `snapshot.ts:53~70`, `db.ts:3~9`, `operator.ts:1~3`, `PostThread.tsx:177`, `wiki-markdown.test.ts:6`, `.dockerignore:6`, `schema.prisma:68,69,73`.
- `createIpLimiter(limit, windowMs)` 는 `allow(ip, now?)` 와 `.size()` 를 돌려주고 창마다 오래된 키를 지운다(`views.ts:33~35`). 막힌 요청은 시각을 추가하지 않는다. `views.test.ts:36` 이 창 동작을 덮는다. 위조 헤더로 메모리가 무한히 늘지는 않는다.
- "테마" 주석은 정확히 16줄(`tier.ts:24` 는 한 줄에 두 번), 모두 주석. `abuse.ts:21` "시간당"과 `THEME_PROPOSALS_PER_DAY` 불일치 확인. compose 에 없는 런타임 키는 `ADMIN_USER_IDS` 하나.
- `Header.tsx:1` 은 `'use client'`. `MobileNav` 가 훅이 없어도 Header 가 가져오면 클라이언트 번들에 들어간다. `<details>`·GET 폼은 JS 없이 동작하므로 설계에 문제 없음.
- `.env.docker.example` 은 읽기 권한이 거부돼 대조하지 못했다.
- ADR 0001·0005 충돌 없음.

## Blocker
없음. 현재 상태를 거짓으로 서술한 곳 없음. Readiness 판정은 "조건부 통과 미달"(Major 가 구현자 결정으로 남아 Zero-Decision 기준에 걸림).

## Major
| # | 위치 | 지적 | 수정안 |
|---|---|---|---|
| R1 | 2.1 36~38행 | 1단계의 "기존 백업 명령"은 `DEPLOY_NAS.md:117~120` 에서 끝에 `docker compose start app` 을 실행한다. 그러면 2단계 `migrate` 전에 옛 스키마의 앱이 다시 켜진다. `DEPLOY_NAS.md:87~92, 102` 의 `git pull && up -d --build` 안내를 어떻게 고칠지도 없다 | 백업에서 `start app` 줄을 빼라고 명시. 기존 두 곳 수정 지침 추가 |
| R2 | 2.1 38행 | `npx prisma studio` 로 id 를 보는 방법이 현재 문서(`DEPLOY_NAS.md:103`)와 맞지 않는다. `migrate` 에 `ports` 가 없어 5555 가 호스트로 안 나오고, 호스트 직접 실행은 named volume 을 못 본다. 첫 배포 때 "4·5단계를 한 번 더"에서 `--build` 가 필요한지도 불명 | `prisma db execute` 로 `select id, email from User` 하는 방식 등으로 확정. 환경변수만 바뀌면 `up -d` 만으로 충분한지 명시 |
| R3 | 2.4 71~74, 79행 | 직접 포트 배포(`docker-compose.yml:40~41`, 방법 A·B 모두 프록시 없음)에서 `'unknown'` 한 키를 모두가 공유한다. 정상 이용자 2~3명이 동시에 써도 429 가 난다. search 는 화면에 오류가 보인다(views 는 조용히 실패) | `'unknown'` 일 때 한도 건너뛰기 등 동작을 설계에서 정한다. Stage 5·7 B1 과 같음 |
| R4 | 2.4 75행 | `/search` 페이지의 빈 `q` 처리, 한도 초과 문장 마크업·위치, `headers()` 호출(`searchParams` 가 Promise 인 버전이라 `await` 필요로 보임, 설치된 Next 버전은 확인 못 함), 동적 렌더 부작용이 없다. 페이지 테스트가 없다 | 빈 `q` 는 예산 소모 안 함 등 결정과 `await` 명시 |
| R5 | 2.4 73, 163행 | 한도 30 이 첨부 검색에 걸릴 수 있다고 적고도 계산 근거 없이 둔다 | 호출 상한 계산 또는 한도기 분리 |
| R6 | 2.5 85행 | 16곳을 "맥락에 따라" 치환 — 줄별 대체어 표 없음. 예: `cron/lifecycle/route.ts:11~13` 이 상황 갤러리인지 분류 갤러리인지, `tier.ts:24` 는 소분류와 상황 갤러리에 걸침. "갤러리(상황·분류)" 표기가 GLOSSARY 단독 금지와 맞는지 애매 | 줄별 치환 표. 괄호 표기 허용 여부를 한 줄로 못 박기 |
| R7 | 2.5 87행 | "src 에서 `테마` grep 0건" 이 달성 가능한지 불확실(색상 테마 등). codebase 확인 결과 현재 "테마" 는 16줄이 전부이고 모두 주석이므로 지금은 달성 가능 | 제외 규칙이 필요한지 한 줄로 정리 |
| R8 | 2.3 55~59행 | 패널 위치(`absolute`), 폭, `z-index`, 클래스가 없다. 재사용 가능한 `field`(`Header.tsx:34`)·`nav-link` 를 쓰라는 지정도 없다. `/themes/new`("상황 갤러리 만들기")는 `lg:inline-flex`(`Header.tsx:41`)라 768~1023px 에서도 헤더에서 사라지는데 `MobileNav` 는 `md:hidden` 이라 그 구간에는 어디에도 이 링크가 없다 | 클래스 목록 지정. 숨김 구간 불일치(`lg` 대 `md`)를 해소 |
| R9 | 2.2 48, 51행 | 신설 줄의 위치·태그·링크 문구와 두 번째 URL(줄임표)이 불명. `next/link` 실패 시 `<a>` 로 바꾸는 조건부 설계는 결정을 구현으로 미룬다 | 마크업과 완전한 URL 확정, 처음부터 한 가지로 |
| R10 | 2.7 105행 | A① `existingRows` 질의 조건, `at` 형식, 끝난 기간에서만 남길지 진행 중에도 남길지가 없다. 기존 가드 경로의 `count` 호출 수가 안 바뀐다는 회귀 단언 없음 | 조건·형식·회귀 단언 명시 |
| R11 | 4절 132~141행 | J "주석 10파일" 경로가 없고 파일명만 있다. 쓰기 허용 목록으로 쓸 수 없다 | 저장소 상대 경로 10개를 적는다 |
| S1 | 42, 72, 76행 (style) | "지금은 `ADMIN_USER_IDS` 하나가 빠져 실패한다"는 아직 없는 테스트의 결과를 본 듯 쓴 서술. 72행 "30+30 으로 갈린다"는 확인인지 추측인지 불명. 76행 "views 테스트가 덮는다"는 테스트 파일·케이스 없음(codebase 확인: `views.test.ts:36` 이 덮는다) | "코드 대조상", "미확인, 방어적으로", 테스트 파일명을 적는다 |
| S2 | 제목 괄호 전반 (style) | "칸", "무인 가능", "대화형 몫", `[x]` `[~]` `[ ]`, "고정 `[~]`", "넘침 `[~]`" 정의 없음 | 정의를 앞으로 |

## Nit
- 2.1: `sh -c` 는 `migrate` 의 entrypoint·command 구조를 알아야 동작하고 기존 "백업"·"문제 해결" 절 제목 인용이 없다(37행). 테스트는 `app.environment` 구간으로 한정하고 주석 줄 오탐을 막는다(42행, codebase 10). `middleware.ts` 는 정확히 `src/middleware.ts`, matcher 는 `/api/:path*` 뿐이라 Origin 검사는 API 쓰기에만 걸린다(39행). `.env*.example` 은 4절 파일 표에도 없어 N 의 완결 상태가 불명(41행).
- 2.2: 푸터를 옮기면 `layout.tsx:2` 의 `import Link` 가 미사용이 되므로 지우라고 적는다. `copy-guard.test.ts` 는 금지어(`서브 갤러리|레딧|위키피디아|실시간 핫|운영자 추천`)만 보므로 새 푸터 문구에 해당 없음 — 51행의 "구현 때 확인"은 지금 답할 수 있다. 49행 `rel="license"` 단언 범위 불명.
- 2.3: `aria-label` "메뉴 열기" 가 보이는 글자 "메뉴"와 다르고 열림 상태를 알리지 못한다(56행). `sm:hidden` 이 테스트에 없다(62~63, 67행). 미사용 `src/components/SearchBox.tsx` 가 있다는 점을 한 줄 남길 만하다.
- 2.4: `createIpLimiter` import 출처·시그니처 명시(71행). 테스트에서 헤더 없는 호출이 `unknown` 버킷을 소모해 31번째 단언을 흔들 수 있다(76, 81행). `fail(status, message, extra?)` 의 `extra` 로 `Retry-After` 가능(`api.ts:8`, 필수 아님).
- 2.5: 줄 번호 대신 문자열로 찾으라고 쓰면 R→J 순서 의존이 사라진다(89행). "한 줄, 한 커밋이다"는 "한 커밋"만(84행). "grep 0건" → "`테마` 검색 결과 0건"(87행).
- 2.6: 알림 90일은 **읽은 알림만**(`lifecycle/route.ts:38`). `vid` 쿠키는 `Max-Age=31536000`(1년)·`HttpOnly`(`api/views/route.ts:49`). `ViewMark` 2일 삭제는 `lifecycle` cron 이 NAS 작업 스케줄러(`DEPLOY_NAS.md:151`)에 등록돼야 동작. 94·96행 근거 위치, 98행 "수동 처리"가 확정 방침인지 초안 가정인지, 목차·표 열·`docs/README.md` 한 줄 위치가 없다.
- 2.7: `Loading` 은 `src/app/loading.tsx` 기본 내보내기이고 현재 테스트는 소스 문자열만 본다. `import Loading from '@/app/loading'` 으로 가져온다고 적는다(106행). A③ 은 4절 표에 없다.
- 문체: 41행 "이 세션은 권한 설정 때문에 …"는 작성 과정 서술이므로 "두 파일에 줄이 있는지 확인하고 없으면 추가"로 줄인다. 33·37행 "fail closed", "멱등", "P2023" 풀이. 44행(위험이 아니라 설명, "문구를 고친다"가 어느 문구인지), 68행, 79행("이것"이 가리키는 것), 92~98행.
