# BACKLOG (Claude 관리, 토요일 격차 분석으로 갱신)
> 4주 통합 로드맵: `docs/design/ROADMAP.md` (W43~W46), 진행: `docs/design/PROGRESS.md`. 아래는 로드맵 밖 항목과 격차 분석 결과.
> 우선순위 P0 즉시 / P1 2주 / P2 분기. 규모 S<½일, M 1~2일, L 3일+.
> 최종 갱신: 2027-01-02 (격차 분석, 코드 미수정. 근거는 파일:줄). **2027-01-02 절이 최신이다.** 12-19 이전 절은 이력이며, 낡은 항목은 최신 절 "이전 항목 상태"에서 정정한다. 파일 아래쪽의 "12-28 안티 리뷰"·"12-31 구현 세션" 절은 12-30 절과 같은 종류의 무인 세션 기록이다(W54-8 이 순서 정리를 요구함).

## 격차 분석 2027-01-02 (W54 토요일)
Read/Grep/Glob 으로 대조했다. `tsc`·`vitest`·`build` 는 이 세션에서 돌리지 않았다(PROGRESS W54 기록: 1~4번 커밋 a41e7aac·67422c6a·9f102f0b, vitest 599건). 화면·`dev.db` 는 보지 못했다(01-02 육안 대조 1차 기록은 PROGRESS:197). `ref-*.md` 는 12-29 대조와 W54 큐를 이어받고 본문 전체를 다시 읽지 않았다(`ref-frontend.md` 목차, `ref-design-system.md` 3.2 위치만 확인).

### 이전 항목 상태 (12-19 대비 정정)
- **해결:** 모바일 진입점(`MobileNav`, 8bd3750), 검색 요청 제한(`search-limit.ts`), "테마" 주석 16건(4c2105b), 라이선스 푸터(a97eef0), 처리방침 **초안 문서**(`docs/legal/privacy-draft.md`, 화면은 없음), `clientIp` 헬퍼(`views.ts:31`), compose `ADMIN_USER_IDS` 전달(`docker-compose.yml:31`), `DEPLOY_NAS.md` 업데이트 절(`:134`), 접근성: `aria-live`/`role="status"` 19파일 26곳(`src` grep, 11-28 에는 0건), `text-[9~11px]` 3곳으로 감소(`MarkdownEditor.tsx` 1, `Sidebar.tsx` 2. 11-28 의 34줄), 편집 티어 검증 1차(`edit/route.ts:104~119`), 숨김 문자 검사(`items/route.ts:22`, `edit/route.ts:22,27`), `authorizeCron` 상수 시간 비교(W54-4).
- **그대로:** 처리방침·약관·투명성 라우트 0(`src/app/{privacy,terms,policy,legal,transparency}*` Glob 0건, 9주째). 계정 삭제·내보내기 0(`api/me/route.ts` 는 `PATCH` 만). OAuth 토큰 비우는 코드 0건(`src` grep `linkAccount|access_token|refresh_token|id_token` 0건, 컬럼은 `schema.prisma:62` `Account`). `ink` 브리지(`tailwind.config.ts:10~11`). CSP `'unsafe-inline'`(`next.config.mjs:19~20`). `docker-compose.yml:17` `prisma db push`. Playwright·axe 의존성 0(`package.json` grep 0건). `content-check.ts` 에 다나와·1% 검사 0. 백업 자동화 0.
- **새로 확인한 부재:** 테마 토글(시스템/라이트/다크) 없음 — `data-theme` 는 CSS 변수(`globals.css:8,46`)뿐이고 `src` 에 토글·`setTheme` 0건(`ref-design-system.md` 3.2, PROGRESS:197). `ADMIN_USER_IDS=` 줄이 `.env.example`·`.env.docker.example` 에 있는지는 **확인 못 했다**(이 세션은 `.env*` 읽기가 거부됨. PROGRESS:166·177 은 "없으면 추가"로 적음). compose 는 값을 전달하고(`docker-compose.yml:31`) 사용자가 알 단서는 `DEPLOY_NAS.md:134` 다.

### P0 (사람 몫, 변화 없음)
- **[P0·S·사용자] 처리방침·약관 화면 없음(9주째).** 초안 문서는 있으나 운영자 사실 4가지가 비어 화면을 못 만든다. OAuth 로 개인정보 수집(`auth.ts:25`). 공개 전 필수. 사실 없이 **빈칸 표시 틀**을 먼저 만들지 사용자가 정하면 무인 세션이 집는다.
- **[P0·S·사용자] `ADMIN_USER_IDS` 설정 + 사건 1건 실측.** 미설정이면 `/admin/cases` 403(`operator.ts`). E1 1b 착수 조건.

### P1
- **[P1·S·무인] W54-7 대기 중: 편집 티어 우회가 남아 있다.** `edit/route.ts:108` 은 `merged.tier !== item.tier` 일 때만 검사해, 티어는 두고 `priceKrw` 만 올리거나 null→가격으로 채우면 통과한다. `PROGRESS:194` 와 같은 항목. 큐 5번 다음이 아니라 **5번과 같은 날 앞 칸**이 낫다(둘 다 `edit/route.ts` 를 건드려 충돌 줄임).
- **[P1·M·무인·`db:push`는 사람] W54-6 ActionLog(투표 한도 우회).** `items/[id]/vote/route.ts:37` 이 `prisma.vote` 행 수로 센다. 같은 방향을 다시 눌러 행이 지워지면 카운트가 안 늘어 한도가 무력하다. `schema.prisma` 에 `ActionLog` 없음(Glob 0건). 스키마가 추가형이라 집을 수 있으나 운영 DB 반영은 N 절차(백업 → `db push` → `sources=''` 확인)를 따른다. 규모 M: 모델 + 투표 라우트 + `cron/lifecycle` 정리 + 테스트. **한 칸에 안 들어가면 모델·기록(1칸), 한도 전환·정리(2칸)로 나눈다.**
- **[P1·S·무인] W54-5 `imageUrl` https 한정 대기.** `items/route.ts:28` `imageUrl: httpUrl.optional()`, `edit/route.ts:33` 이 `http:` 를 허용해 혼합 콘텐츠가 된다. 착수 전 `content/*.json`·`prisma/seed*`·`tests/` 에 `http://` 이미지가 있는지 grep(PROGRESS:190).
- **[P1·S·무인] W54-8·8-보강 팔로우 동시성.** `themes/[slug]/follow/route.ts:28~36` 이 `existing` 조회를 트랜잭션 밖에서 하고 `delete`(`:36`)라 동시 언팔로우가 P2025 500 이 된다. 테스트 선행.
- **[P1·S] 테마 토글 없음(위 "새로 확인").** 라이트 기본은 끝났고 다크는 `data-theme="dark"` 로만 켜진다(`globals.css:46`). 사용자가 다크를 고를 수단이 없어 `ink` 브리지 삭제·다크 육안 확인이 모두 이 토글에 기댄다. 규모 S(`Header` 컴포넌트 1개 + `localStorage` + 깜빡임 방지 인라인 스크립트, CSP `'unsafe-inline'` 로 가능). 대화형 육안 확인과 한 묶음.
- **[P1·S·대화형] `.env.example`·`.env.docker.example` 에 `ADMIN_USER_IDS=` 줄이 없으면 추가.** `.env*` 는 무인 세션 금지(PROGRESS:177 "대화형만"). 결정이 아니라 **대화형이 확인 후 한 줄 넣으면 끝**이다.
- **[P1·M·사용자] 육안 확인 7주째.** 01-02 1차(`/`·`/theme/...` 라이트)만 봤다. 남음: `?tab=rank`·문서 페이지·`/recent`·`/protected`·다크·820px. 콘텐츠 임시 DB 선행(PROGRESS:197). 가드 1번·K-삭제·`ink` 브리지 삭제가 막혀 있다.
- **[P1·M·사용자] NAS 반영 절차 실행 확인.** 문서(`DEPLOY_NAS.md:134`)에 `[확인 필요]` 남음. `docker-compose.yml:17` 이 시작 때마다 `db push` 한다.
- **[P1·S·사용자] OAuth 토큰 비우기.** 결정 대기(`schema.prisma:62` 근처 `Account` 컬럼, 코드 0건). 비우면 이후 OAuth 토큰 재사용 불가.
- **[P1·M·사용자 뒤] 계정 삭제·내보내기.** `api/me/route.ts` 는 `PATCH` 뿐. 처리방침이 "삭제 요청"을 약속하면 최소 수동 절차가 필요하다.

### P2
- **[P2·S] 팔로우 한도가 프로세스 메모리**(`follow-limit.ts:4`). 재시작·다중 인스턴스에서 초기화. W54-6 `ActionLog` 가 들어오면 `kind=FOLLOW` 로 옮긴다(12-31 절과 같은 항목, 중복 등재 아님).
- **[P2·S] `clientIp` 가 `x-forwarded-for` 첫 값**(`views.ts:31~32`). 위조 가능. 신뢰 프록시 헤더 우선은 NAS 프록시 구성 확정 뒤.
- **[P2·S] `/search` 한도 초과가 HTTP 200**(서버 컴포넌트). 크롤러·모니터링 구분이 필요하면 route handler 로 분리.
- **[P2·S] `content:check` 가격 검사**(`content-check.ts` 다나와 0건). 가격 정책 한 줄이 먼저.
- **[P2·S] 숨김 문자 검사 범위**: 갤러리 설명(`api/themes/route.ts`)·토론·글·댓글 본문(12-30 절과 동일).
- **[P2·M] Playwright·axe 자동 점검 0**(`package.json`). 의존성 설치 허용 + 시드 DB 선행. 토글이 생기면 라이트/다크 두 벌 캡처가 값이 커진다.
- **[P2·S] CSP `'unsafe-inline'`**(`next.config.mjs:19~20`). nonce 는 후속.
- **[P2·S] `scripts/import-taxonomy.ts` 자체 변환**(대화형 몫). 01-02 육안 대조가 "임시 DB 에만 import" 를 쓰므로 어긋남이 눈에 띌 수 있다.
- **[P3] `MobileNav` 닫힘·Esc DOM 이벤트 테스트 없음**(정적 마크업만 검사).
- 이월 유지: 충돌 해결 화면(L), 분류 태그·토론 말머리, 필드별 단어 diff, 성능 예산 미측정, 이동·병합·편집 요청 큐, W49 7절 표, 보상 2단계(ADR 0003), 제휴 구매 링크, SQLite 백업 자동화, `vid` 서명, `/transparency`, 만 14세 확인.

### ref-* 대조 (12-19 이후 변화만)
- `ref-security`: 2.2(티어·숨김 문자 1차)·2.6(`authorizeCron`)·2.3(팔로우 한도)는 W54 1~4번으로 **해결**. 남음: 2.4 https(5번), 2.3 투표 우회(6번, 높음), 2.2 가격만 변경(7번), 3.1 R1~R3 이상 탐지·3.3 링크 도메인 목록(결정 대기), OAuth 토큰·계정 삭제·`/transparency`.
- `ref-design-system`: 라이트 기본 완료. **토글(3.2) 미구현**(위). 대비 계산 테스트·Playwright 미해결.
- `ref-frontend`: 접근성 4.3 의 `aria-live`·작은 글자 항목은 **대체로 해결**(위). 남음: 성능 예산 4.4 미측정, 충돌 해결 화면.
- `ref-backend`: E `EditRequest`·L 이동·병합·K 태그·H 말머리는 후순위 그대로(채택 여부 결정 대기, PROGRESS:192).

### 권고 (다음 주 W55 설계·구현)
1. **큐를 5→7→8→6 순으로 정리한다.** 5·7 은 같은 두 파일을 만지고 스키마가 없다. 6 은 `db:push` 가 필요하므로 그 주 마지막에 두고 보고서에 "사람이 반영"을 적는다.
2. **테마 토글을 W55 에 올린다**(S). 다크 육안 확인·`ink` 삭제가 이것 없이는 사람의 수동 작업이 된다.
3. **사람 몫 한 줄 묶음**을 일일 보고 맨 위에 한 번: ① `ADMIN_USER_IDS`(+`.env.example` 줄은 대화형) ② 처리방침 사실 4가지 ③ 육안 확인 날짜 ④ NAS 반영 실행 확인 ⑤ OAuth 토큰 결정 ⑥ 가격 정책 한 줄. 9주째 같은 줄이 남아 있으므로 무인 세션이 집을 수 있는 칸(위 P1 무인 4건 + 토글)이 다 끝난 뒤에는 큐가 빈다는 점을 설계일에 미리 알린다.

## 12-30 무인 구현 세션이 올림 (W54-1·2 레퍼런스 대조에서 남은 것)
- P2 S: 숨김·방향 제어 문자 검사가 이름·요약에만 들어갔다(`src/lib/me.ts:4` `noHiddenChars`). 갤러리 설명(`api/themes/route.ts:46` `description`)·토론·글·댓글 본문은 아직 없다. 본문은 줄바꿈·탭이 필요해 `me.ts:6` `BIO_HIDDEN` 같은 별도 규칙을 export 해 쓴다(ref-security 2.2 낮음).

## 격차 분석 2026-12-19 (W52 토요일)
Read/Grep/Glob 으로 대조했다. `tsc`·`vitest`·`build` 는 이 세션에서 돌리지 않았다(12-18 회고·dev 보고 기록: HEAD `f2b7fba`, 55파일 569건 통과, build 통과). 화면·`dev.db` 는 보지 못했다. `ref-*.md` 는 11-28 대조를 이어받고 다시 읽지 않았다. W53 설계 세션이 후보로 쓰도록 순서를 매겼다(회고 4.1·4.2).

### 이전 항목 상태 (12-12 대비 정정)
- **해결(W52):** 쓰기 라우트 Origin 검사(`src/middleware.ts:2,10` + `src/lib/origin.ts`), `loading.tsx`(`src/app/loading.tsx`), `WikiLink.tsx` 삭제와 사용처 0(`src` grep `WikiTextRenderer` 0건. 12-12 P1 렌더러 항목 닫음), 남은 라우트 테스트(`tests/remaining-routes.test.ts`), `Item.sources` 읽기·쓰기(`wiki.ts:17,26,37`), 비리프 `/item/new` 차단·`takedown` 중복(Z, PROGRESS W52), 투표 한도 공용 함수(Q), 스냅샷 과거 덮어쓰기 방지·`FollowButton` `useOptimistic`·접근성 바로가기·GLOSSARY 중복(PROGRESS W52 무인 4건).
- **그대로:** `ADMIN_USER_IDS` 미설정 시 아무도 운영자가 아님(`operator.ts:1~3`, 설정 여부는 확인 못 함). 처리방침·약관 라우트 0(`src/app/{privacy,terms,policy,legal,transparency}*` Glob 0건, 7주째). 모바일 검색·`/recent`·`/contribute`·순위 안내 진입점 없음(`Header.tsx:26` `hidden sm:block`, `:44,59,62` `hidden md:inline-flex`). CSP `'unsafe-inline'`(`next.config.mjs:19~20`). OAuth 토큰 컬럼(`schema.prisma:68,69,73`)과 `PrismaAdapter`(`auth.ts:25`). `docker-compose.yml:17` `prisma db push`. `tailwind.config.ts:10~11` `ink` 브리지(육안 확인 대기). "테마" 문구 16건·10파일(`src` grep, 전부 API·lib, 12-12 와 같음). `api/search/route.ts:13` 요청 제한 0.
- **새로 확인한 부재:** 계정 삭제·내보내기 라우트 0(`src/app/api/me` grep 탈퇴·DELETE 0건). Playwright·접근성 자동 점검 의존성 0(`package.json` grep 0건). 백업 자동화 스크립트 0(`scripts` grep 백업·backup 0건). `content-check.ts` 에 다나와 1% 가격 검사 없음(`danawa`·`1%` grep 0건).

### P0
- **[P0·S·사용자] `ADMIN_USER_IDS` 설정 + 사건 1건 실측.** 코드는 닫혔으나(`operator.ts:3` fail closed) 운영 입력이 없으면 `/admin/cases` 는 403 이고 신고는 쌓이기만 한다. E1 1b 착수 조건(PROGRESS W52 `[~]`).
- **[P0·S·사용자] 처리방침·약관 없음.** 운영자 사실 4가지(책임자 연락처·서버 위치·OAuth·백업 주기) 대기 7주째. OAuth 로 개인정보를 받는다(`auth.ts:25`). 공개 운영 전 필수. 사실이 없어도 **틀을 먼저 만들 수 있는지**(빈칸 4곳 표시) W53 설계에서 정한다.

### P1
- **[P1·M·사용자] NAS 반영 절차 문서가 없다.** `docker-compose.yml:17` 이 시작 때마다 `db push` 를 한다. 12-10 사고(`Item.sources` 가 빈 문자열, `PROGRESS.md:119`)가 운영 DB 에서 재현될 수 있다. 절차에 ① 백업 ② `db push` ③ `select count(*) from Item where sources=''` 0 확인 ④ Origin 검사(`middleware.ts`)가 프록시 뒤에서 같은 출처를 막지 않는지 글쓰기 1회를 넣는다. 배포 전 필수.
- **[P1·M·사용자] 육안 확인 6주째.** K③④·E1·H2/H8·출처 섹션·W3·`/protected`. 가드 1번·`ink` 브리지 삭제(`tailwind.config.ts:10`)가 막혀 있다. 사람이 날짜를 정하지 않으면 계속 이월된다.
- ~~**[P1·S] 모바일에서 검색과 주요 링크 진입점이 없다.**~~ **해결 8bd3750(`MobileNav`), d9bfb1e·12-29 보강.** 원문: `Header.tsx:26` 검색창은 640px 미만에서 숨고 `:44,59,62` 링크는 768px 미만에서 숨는다. 대체 메뉴(`details` 한 줄)가 `src/components` 에 없다(grep 메뉴·`md:hidden` 0건). 쇼츠 유입이 시작되면 모바일이 주 경로이므로 격상한다.
- **[P1·S·사용자] OAuth 토큰이 DB 에 남는다.** `schema.prisma:68,69,73`. 로그인 후 토큰을 쓰지 않으면 `linkAccount` 이벤트에서 비우거나 어댑터 래퍼로 걸러낸다. 백업 유출 시 함께 나간다. 결정 필요(비우면 이후 OAuth 재사용 불가).
- ~~**[P1·S] 검색 API 요청 제한 없음**~~ **해결 8bd3750(분당 60, `search-limit.ts`).** 원문: (`api/search/route.ts:13`). 읽기 제한을 NAS 프록시로 할지 앱으로 할지 결정(P2 에서 격상: 공개 운영 시 가장 싼 부하 공격 경로).
- **[P1·M] 계정 삭제·내보내기 없음**(`api/me` 에 삭제 0건). 처리방침을 쓰면 삭제 요청 절차가 필요하다. 최소안: 수동 절차를 처리방침에 명시, 코드는 기여 익명화(ROADMAP W46-3).
- **[P1·S] E1 1b 는 착수 조건 대기**(위 P0 첫 항목). 그 사이 무인 세션이 `[~]` 를 못 집으므로 큐가 빈다. W53 설계가 사람 몫 없이도 채울 수 있는 후보(아래 "W53 후보")를 가져야 한다.

### P2
- **[P2·S] `src` 의 "테마" 16건**(`api/items/route.ts`, `api/search/route.ts`, `api/themes/**`, `abuse.ts` 2, `tier.ts`, `theme-lifecycle.ts` 4, `cron/lifecycle` 3, `snapshot.ts`, `scoring-service.ts`). 사용자에게 보이는 오류 문구부터. 이름이 코드 식별자(`themes` 경로·모델)와 섞이므로 문자열만 바꾼다.
- **[P2·S] `content:check` 에 가격 검사 없음**(`content-check.ts` grep `danawa`·`1%` 0건). 가격 정책 한 줄(사용자)이 먼저고 그 뒤 다나와 URL 이 있으면 1% 이내·`status OK` 를 검사한다. camping-2 다나와 4종이 매주 재지적된다.
- **[P2·S] `scripts/import-taxonomy.ts` 가 자체 변환을 쓴다**(대화형 몫, `PROGRESS.md:127`). `normalizeTaxonomySeed` 와 어긋나면 `content:check` 와 import 결과가 다르다.
- **[P2·M] SQLite 백업 자동화 없음**(`scripts` grep 0건, `scripts/` 수정은 대화형·사람). 절차 문서(`DEPLOY_NAS.md:111~124`)뿐이고 복구 리허설 기록이 없다. 위 NAS 반영 절차와 한 묶음으로 정한다.
- **[P2·M] 접근성 자동 점검·Playwright 시각 회귀 없음**(`package.json` grep 0건, 의존성 설치 허용 필요). 대비 테스트(`tests/design-tokens.test.ts:37` 은 라이트 반전만).
- **[P2·S] CSP `'unsafe-inline'`**(`next.config.mjs:19~20`). 사용자 마크다운은 raw HTML 금지라 위험 낮음. nonce 는 후속.
- **[P2·S] `vid` 쿠키 서명 없음**(`api/views/route.ts`, 환경변수 신설은 사용자 결정). 조회는 정렬 신호일 뿐이라 영향 작음.
- 이월 유지: 충돌 해결 화면(L), 분류 태그·토론 말머리(`schema.prisma` 에 없음), 필드별 단어 diff·가격 파서, 성능 예산 미측정, 이동·병합·편집 요청 큐(ROADMAP 후순위), W49 7절 표, 보상 2단계(ADR 0003), 제휴 구매 링크(ROADMAP 보상 절 "별도").
- **[P2·S] 콘텐츠 운영**: 디시인사이드 인용 삭제 결정, 코스트코 재고 확인, 안티·안티-영상 Orca 터미널 무응답(회고 3.2). 코드 격차가 아니라 사용자 과제다.

### ref-* 대조 (11-28 이후 변화만)
- `ref-security`: Origin 검사(P1-5) **해결**. OAuth 토큰(P1, `:360`)·계정 삭제(`:371`)·`/transparency`(P2-3)·라이선스 고지·만 14세 확인은 **미해결**(위 P1·처리방침 묶음). 라이선스 고지 문구는 처리방침과 같이(`PROGRESS.md:95`, 화면·약관 고지 미완).
- `ref-frontend`: TD-4(모바일 검색)·TD-5(사이드바)는 H2 로 사이드바만 해결, **검색 진입은 미해결**(위 P1). 렌더러 통일(TD-7·8) **해결**.
- `ref-design-system`: 라이트 기본 전환 완료(12-06). 토글·가드 1번·`ink` 삭제는 육안 확인 대기. 대비 테스트·Playwright 미해결(P2).
- `ref-backend`: 출처(J) **해결**, 알림(C)·댓글 투표·보호·원장 **해결**. 편집 요청(E)·이동·병합(L)은 후순위 그대로. 태그(K)·말머리(H) 미등록.

### W53 후보 (무인 세션이 집을 수 있는 순서, 사람 몫 제외)
1. **[S] 모바일 헤더 진입점**(`Header.tsx` `details` 메뉴: 검색·최근 변경·기여할 거리·순위 안내). 화면 확인은 대화형.
2. **[S] "테마" 문구 16건 정리**(사용자에게 보이는 오류 문구 먼저, 식별자는 유지) + 테스트 한 줄.
3. **[S] 검색 API 요청 제한**(`api/search/route.ts:13`, 기존 `countSince` 재사용). 앱 쪽으로 정하는 경우만. 프록시로 정하면 건너뜀.
4. **[S] OAuth 토큰 비우기**(`auth.ts` 이벤트) — 사용자 결정 뒤.
5. **[M] 계정 삭제 최소안**(기여 익명화 `personLabel` 규칙과 맞추기) — 처리방침 사실이 정해진 뒤.
6. **[S] `content:check` 가격 검사** — 가격 정책 한 줄이 정해진 뒤.
7. 사람 몫 선행: `ADMIN_USER_IDS`, 육안 확인 날짜, 처리방침 사실 4가지, NAS 반영 절차 확인.

### 권고 (12/20 토요일 격차 → 12/20 일요일 W53 설계)
1. W53 요일표는 위 후보 1~3 을 월~수에 두고, 4~6 은 사용자 결정 줄이 `[ ]` 로 바뀐 뒤에만 집는다. W52 처럼 대화형이 요일표를 앞당겨 월~목이 비는 일을 피하려면 요일표 칸마다 "무인 가능/대화형만"을 적는다.
2. 사용자 몫 4가지(`ADMIN_USER_IDS`·육안 확인·처리방침 사실·NAS 반영 확인)는 일일 보고 맨 위에 한 번만 올린다. 처리방침은 사실 없이 틀을 먼저 만든다.
3. NAS 반영 절차 문서(P1 첫 항목)를 W53 첫 칸 문서 작업으로 둔다. 배포가 가까울수록 값이 크다.

## 격차 분석 2026-12-12 (W51 토요일)
Read/Grep/Glob 으로 대조했다. `tsc`·`vitest`·`build` 는 이 세션에서 돌리지 않았다(12-11 회고 기록: HEAD `30e91fe`, 509건 통과). 화면·`dev.db` 는 보지 못했다. `ref-*.md` 는 11-28 대조를 이어받고 다시 읽지 않았다. W52 조정안(`retro/2026-W51-retro.md` 4절)에 있는 것은 다시 적지 않고 근거만 더한다.

### 이전 항목 상태 (12-05 대비 정정)
- **해결(W51):** 신고 처리 수단. `isRemoved: true` 를 쓰는 코드가 생겼다(`moderation-service.ts:75,86`), `/admin/cases`(`src/app/admin/cases/page.tsx`), `operator.ts`(`ADMIN_USER_IDS`, fail closed), `reports-route`·`admin-cases-route` 테스트. 12-05 의 P0 는 **코드로는 닫혔고 운영 입력(`ADMIN_USER_IDS`)만 남았다**(아래 P0). `ink`: `src` 에서 0건(K ③④ 끝). 남은 것은 `tailwind.config.ts:10~11` 브리지와 가드 1번(육안 확인 뒤). `Item.sources` 컬럼은 생겼다(`schema.prisma:221`, 쓰는 경로는 S-2). 렌더러 통일은 아직이다(아래 P1).
- **그대로:** 처리방침·약관 라우트 0(`src/app/{privacy,terms,policy,legal}*` Glob 0건), 모바일 검색 진입점 없음(`Header.tsx:26` `hidden sm:block`, `/recent`·`/contribute` `:44,59` `hidden md:`), CSP `'unsafe-inline'`(`next.config.mjs:19~20`), `loading.tsx` 0개, 쓰기 라우트 Origin 검사 0건(`src` grep `origin` 은 `operator.ts` 주석뿐), OAuth 토큰 컬럼(`schema.prisma:68~69`), `docker-compose.yml:17` `prisma db push`, "테마" 문구 16건·10파일(전부 API·lib 문자열), 라우트 테스트에 follow·search·cron·themes 없음(`tests/*route*.test.ts` 13개), 투표 한도 합산 3중 복사(`talk/[commentId]/vote/route.ts:24~26`, `posts/[id]/vote/route.ts:26~28`, `post-comments/[id]/vote/route.ts:23~25`), 스냅샷 upsert(`snapshot.ts:80`), `WikiLink.tsx` 사용처 둘(`page.tsx:5,140`, `MarkdownEditor.tsx:4,202`).

### P0
- **[P0·S·사용자] `ADMIN_USER_IDS` 미설정이면 신고 처리가 전혀 안 된다.** `operator.ts:3` 가 비면 아무도 운영자가 아니다. 사건은 쌓이고 `/admin/cases` 는 403 이다. 설정 뒤 실제 DB 로 사건 1건(신고→판정→공개 기록) 확인이 E1 1b 착수 조건이다(W52 조정안 5).
- **[P0·S·사용자] 처리방침·약관 없음.** 운영자 사실 4가지 대기(6주째). 공개 운영 전 필수. OAuth 로 개인정보 수집(`auth.ts`).

### P1
- **[P1·S] 비리프에서도 `/item/new` 폼이 열린다.** `theme/[slug]/item/new/page.tsx` 는 `notFound` 를 slug 디코딩과 갤러리 없음에만 쓴다(`:13,18`). API 는 G1 으로 422 지만 화면은 막지 않는다(W52 조정안 4). 문서가 없는 분류에 폼이 열리는 UX 구멍.
- **[P1·S] `takedown` 감사 로그가 이중으로 남을 수 있다.** 라우트가 `auditLog` 를 직접 쓴다(`api/admin/takedown/route.ts:35`). 회고 4.6 이 중복을 지적했다. 서비스 쪽 기록과 하나로. 근거 확인은 대화형 세션 몫.
- **[P1·S] 렌더러가 둘이다**(12-05 이월). `WikiTextRenderer`(`WikiLink.tsx:17`)를 홈(`page.tsx:140`)과 편집 미리보기(`MarkdownEditor.tsx:202`)가 쓴다. S-2 에서 각주를 넣기 전에 `wikiLinksToMarkdown` 경로로 통일하지 않으면 미리보기와 저장 뒤 화면이 또 갈라진다. S-2 와 같은 칸이 낫다.
- **[P1·S] 쓰기 라우트 Origin 검사**(`ref-security.md:358`). E1 이 `/api/admin/*` 쓰기 라우트를 더했다. 운영자 쿠키 세션이 CSRF 에 기댈 수 있어 12-05 보다 중요해졌다. `src/lib/api.ts` 한 함수.
- **[P1·S] `items/[id]/vote` 는 한도 합산에 다른 투표 모델을 안 센다**(`items/[id]/vote/route.ts:36` 은 `prisma.vote` 만, 나머지 셋은 3모델 합산). 한 시간 한도를 모델별로 우회할 수 있는지 확인하고, 공용 함수로 모을 때 같이 정한다. 의도라면 주석으로 남긴다. 코드 읽기, 재현 안 함.
- **[P1·M] E1 의 `db:push` 가 NAS 경로에서 `Item.sources` 빈 문자열 문제를 다시 만든다**(`docker-compose.yml:17`, 12-10 사고 기록 `PROGRESS.md:119`). 운영 DB 반영 절차에 `update Item set sources='[]' where sources=''` 확인과 백업을 넣는다. 절차 문서에 아직 없다.
- **[P1·M·사용자] 육안 확인 5주째.** K③④·E1·H2/H8 화면. 가드 1번·K-삭제·`tailwind.config.ts:10` 브리지 삭제가 막혀 있다.
- **[P1·S] `/contribute` 문구**(`contribute/page.tsx:76` "다음 주에 추가합니다"): W3 목록이 W52 첫 칸이므로 그 칸에서 삭제(이미 계획됨, 세 번째 이월이라 한 번 더 밀리면 날짜 없는 문구로 바꾼다).
- **[P1·S] 남은 라우트 테스트**: follow·search·`cron/snapshot`·themes. cron 은 인증 거부부터.

### P2
- 12-05 P2 유지: API·lib "테마" 16건, `collect-facts.py` 부채(`scripts/`, 대화형), 접근성(본문 바로가기·`focus-visible`·`aria-live`), 대비 테스트, 성능 예산, 충돌 해결 화면, 분류 태그·말머리, 검색 요청 제한, 스냅샷 과거 덮어쓰기, 계정 삭제·내보내기, `vid` 서명, `FollowButton` `useOptimistic`, 보호 중 문서 목록(W5-6).
- **[P2·S] `scripts/import-taxonomy.ts` 가 자체 변환을 쓴다.** `normalizeTaxonomySeed`(G1)로 바꾸는 것은 대화형 몫(`PROGRESS.md:127`). 둘이 어긋나면 `content:check` 와 import 결과가 다르다.
- **[P2·S] 콘텐츠 가격 정책 한 줄 없음.** camping-2 다나와 4종·행사가가 매주 재지적된다(회고 3.4). 정책이 정해지면 `content:check` 의 가격 검사(다나와 1% 이내, 기존 P1 항목)로 기계화한다.

### 권고 (12/13 일요일 W52 설계)
1. W52 조정안 10개를 그대로 쓰되, "작은 것 한 칸"에 위 `item/new` 비리프 차단과 `takedown` 감사 중복을 같이 넣는다(둘 다 S).
2. S-2 칸에 렌더러 통일을 묶는다(각주가 `WikiTextRenderer` 에 없다).
3. Origin 검사를 E1 1b 앞에 둔다(운영자 쓰기 라우트가 생겼다).
4. 운영 DB 반영 절차 문서에 `sources` 빈 문자열 확인을 넣는다(NAS 배포 전).
5. 사용자 몫 3가지는 일일 보고 맨 위에 한 번만 올린다: `ADMIN_USER_IDS`, 육안 확인, 처리방침 사실 4가지.

## 격차 분석 2026-12-05 (W50 토요일)
Read/Grep/Glob 으로 대조했다. `tsc`·`vitest`·`build` 는 이 세션에서 돌리지 않았다(12-04 회고의 통과 기록: HEAD `85600f9`, 415건). 화면은 보지 않았다. `ref-*.md` 는 11-28 대조 결과를 이어받고 다시 읽지 않았다. W51 큐(E1·S·K③④·W3 목록·W5-6, `PROGRESS.md:89~91,101~103`)는 다시 적지 않는다.

### 이전 항목 상태 (11-28 대비 정정)
- **해결(W50):** `//host` 링크·본문 링크 차단(L), `safeDecode`(A, `src` 사용 확인), "테마" 문구(화면 `.tsx` 0건. `src` 전체 16건은 모두 API·lib 문자열이라 아래 P2), `.dockerignore` `**/*.db`(`.dockerignore:16`), 안 쓰는 컴포넌트 5개 삭제, `ink` 104→32곳·7파일(`how-ranking-works` 13, `rankings`·`search` 각 6, `ItemForm` 3 외. K ③④ 대상), 신고 사유 AI 생성(D), `jury-rules.ts`(E0).
- **그대로:** 신고 처리 수단 없음(아래 P0), 처리방침·약관 라우트 0(`src/app/{privacy,terms,policy,legal}*` Glob 0건), `Item.sources`·`tags` 컬럼 없음(`schema.prisma` grep 0건), 모바일 검색 진입점 없음(`Header.tsx:35` `hidden sm:block`), `/recent`·`/contribute` 모바일 숨김(`Header.tsx:52,67`), CSP `'unsafe-inline'`(`next.config.mjs:19~20`), `loading.tsx` 0개, OAuth 토큰 비우는 코드 0건(`src` grep 0건), 라우트 테스트 reports 만 있고 follow·search·cron 은 파일 없음(`tests/` Glob).
- **정정:** 11-28 의 "`WikiTextRenderer` 사용처 홈·편집 미리보기"는 여전히 맞다(`page.tsx:207`, `MarkdownEditor.tsx:201`). 안 쓰는 컴포넌트가 삭제돼 사용처는 둘뿐이다.

### P0
- **[P0·M] 신고 처리 수단 없음(5주째).** `isRemoved: true` 를 쓰는 코드는 `src` 전체 grep 0건(전부 `select`). D 로 "AI 생성" 사유가 늘어 신고가 더 쌓인다(`api/reports/route.ts`). E1 은 `db:push` 시점 사용자 확인 대기(`PROGRESS.md:89`). E1 이 W51 월을 넘기면 임시 수단(DB 직접 수정 절차를 `takedown.md` 에 적고 한 번 시험)을 정한다.
- **[P0·S·사용자] 처리방침·약관 없음.** 운영자 사실 4가지 대기. 공개 운영 전 필수. OAuth 로 개인정보 수집 중(`src/lib/auth.ts`).

### P1
- **[P1·S] `[[위키링크]]` 렌더러가 둘이다**(11-28 에서 이월). 홈(`src/app/page.tsx:207`)과 **편집 미리보기**(`MarkdownEditor.tsx:201`)가 옛 `WikiTextRenderer`(`WikiLink.tsx:17`)를 써서 저장 뒤 화면과 달라진다. 삭제로 사용처가 둘로 줄었으니 `wikiLinksToMarkdown` 경로로 바꾸고 `WikiLink.tsx` 를 지우면 끝난다(S, 삭제는 사용자 확인). S(각주) 전에 하면 미리보기에서 각주도 맞게 보인다.
- **[P1·S] 모바일 검색·탐색 진입 없음**(TD-4, 위 "그대로"). `/recent`·`/contribute` 도 `md` 미만에서 숨는다. 햄버거나 하단 링크 한 줄이면 된다. 화면 확인은 V 와 같이.
- **[P1·S] `/contribute` 안내문이 낡아 간다.** "다음 주에 추가합니다"(`contribute/page.tsx:76`)가 W51 W3 목록 3종 전에는 한 주 뒤로 미뤄진 채 남는다. 날짜 없는 문구("준비 중")로 바꾼다.
- **[P1·S] 쓰기 라우트 Origin 검사 없음**(`ref-security.md:358`). `src/lib/api.ts` grep 0건. 처리방침·NAS 공개 전에 한 함수로 막는다.
- **[P1·S·사용자] OAuth 토큰이 DB 에 남는다**(`auth.ts:25` `PrismaAdapter`, `schema.prisma:68~73`). 설계서 6절 결정 대기.
- **[P1·S] 남은 라우트 테스트**: follow·search·`cron/snapshot`(cron 은 인증 거부 먼저). 토론 라우트 422 전용 테스트(12-04 회고 1절 B).
- **[P1·S] 투표 한도 합산 3중 복사**(`talk/[commentId]/vote`·`posts/[id]/vote`·`post-comments/[id]/vote`). E1 이 모델을 더하기 전에 공용 함수로.
- **[P1·M] `docker compose` 가 `prisma db push` 로 스키마를 반영**(`docker-compose.yml:17`, `migrations/` 없음). E1·S 스키마가 이 경로로 NAS 에 들어간다. 배포 전 백업 단계를 절차 문서에 넣는다.
- **[P1·M·사용자] 육안 확인 4주째 없음**(회고 3.1). V 의 선행 G-대화형 ②③(`PROGRESS.md:65`). 이 항목이 L·C·K 세 작업의 검증 부채를 쥐고 있다.

### P2
- **[P2·S] API·lib 문구의 "테마" 16건**(`api/items/route.ts`, `api/search/route.ts`, `api/themes/**`, `lib/abuse.ts` 2, `lib/tier.ts` 외). 화면에 노출되는 오류 문구부터.
- **[P2·S] `ink` 32곳 중 `how-ranking-works` 13곳이 한 파일.** K ③에서 먼저. 끝나면 가드 1번은 육안 확인 뒤(회고 4.3).
- **[P2·S] 무인 점검 도구 부채**: `collect-facts.py` 이스케이프 오탐(`\n`↔`\\n`)·`KeyError: 'items'`·파일별 요약 출력(12-04 과제 3). `scripts/` 수정이라 대화형만.
- **[P2·S] 11-28 P2 이월 유지**: GLOSSARY "토막 문서"·"기여할 거리" 중복 정의, 스냅샷 과거 기간 덮어쓰기(`snapshot.ts:80`), 검색 API 요청 제한 없음(`api/search/route.ts`), `FollowButton` `useOptimistic` 미적용, 계정 삭제·내보내기, 접근성(본문 바로가기·`focus-visible`·`aria-live`), 대비 테스트, 성능 예산, 충돌 해결 화면, 분류 태그·말머리, 필드별 단어 diff·가격 파서, Playwright, `vid` 서명, 보호 중 문서 목록.
- **[P2·S] 콘텐츠 운영**: 디시인사이드 인용 2건 삭제 결정(8일째), 코스트코 재고 확인, 영상 안티 산출물·메일 확인(회고 3.2). 코드 격차가 아니라 사용자·대화형 과제로 기록만 한다.

### 권고 (12/6 토·W51 설계)
1. E1 `db:push` 시점을 월요일 전에 확정한다. 안 되면 임시 DB 로 코드만 하고 `dev.db` 미반영을 적는다.
2. 렌더러 통일(P1 첫 항목)을 S 앞 한 칸에 끼운다. 규모 S.
3. Origin 검사와 투표 한도 공용 함수를 E1 앞 반 칸으로 둔다. 둘 다 S.
4. V 의 선행을 대화형 한 번으로 푼다. 이 세션 이후 K ③④ 가드·`ink` 삭제를 육안 확인 뒤로 둔다.

## 격차 분석 2026-11-28 (W49 토요일)
코드를 Read/Grep 과 `git ls-files` 로 대조했다. `tsc`·`vitest`·`build`·화면은 돌리거나 보지 않았다. `ref-*.md` 는 로드맵·부채 표만 대조했다(아래 "ref-* 대조". 설계 본문 전체는 읽지 않음).
W50 큐에 이미 있는 것(A~E, S, K, `PROGRESS.md:81~93`)은 다시 적지 않는다. `safeDecode` 는 `src` grep 0건이라 A 는 아직 미착수다.

### 이전 항목 상태 (11-21 대비 정정)
- **닫음(오판):** `[P0] G db:push 26일째`. 세션이 빈 `/tmp` DB 로 build 한 측정 오류였다(`reviews/retro/2026-W49-retro.md` 3.1, `PROGRESS.md:64`). 컬럼 단위 비교·화면 육안 확인만 남았다.
- **해결:** `/contribute`·토막 문서(`src/app/contribute/page.tsx`), 편집 필터·변경 태그(`src/lib/edit-filter.ts:50,71`), 알림 3종(`api/talk/[commentId]/vote/route.ts:76`, `items/[id]/talk/route.ts:49`, `items/[id]/revert/route.ts:118`), 토론 탭 `best=1`(`src/lib/feed.ts:23`, `theme/[slug]/page.tsx:161`), 투표 `useOptimistic`(`VoteButtons.tsx:22`, `BoardVoteButtons.tsx:22`), `*.tsbuildinfo` 추적 해제(`git ls-files` 0건).
- **대부분 해결:** 라우트 테스트. edit·revert·items·talk·게시판은 있다(`tests/protection.test.ts:77~78`, `edit-filter-route`·`post-route`·`notifications-route`). 남은 것은 reports·themes·follow·search·cron 2종(`tests/` import grep 0건).
- **정정:** 무인 Bash 거부. 이번 세션은 `ls`·`git ls-files`·`git grep` 단순 명령이 됐다. claude-mem `work_state_read` 는 거부됐다.
- **정정:** `content/taxonomy.json` 은 이제 있다. 남은 것은 키 형식·import 래퍼(`PROGRESS.md:65` ②③).
- **그대로:** `ink` 104곳·21파일(grep, K 가 큐에 있음), 투표 한도 쿼리 3중 복사(`talk/[commentId]/vote/route.ts:24~26`, `posts/[id]/vote/route.ts:26~28`, `post-comments/[id]/vote/route.ts:23~25`), `Item.sources` 없음(`src/lib/wiki.ts:8~17`, S), CSP `'unsafe-inline'`(`next.config.mjs:19~20`), 백업 자동화 없음, `scripts/__pycache__/*.pyc` 추적 중.

### P0
- **[P0·M] 신고를 처리할 수단이 없다.** `isRemoved` 를 true 로 쓰는 코드가 `src` 에 없다(grep: 조건·select 만). `Report` 는 쌓이기만 한다(`api/reports/route.ts:34`). W50 D 는 사유 추가뿐이고 조치는 E(스키마) 뒤다. E 가 밀리면 스팸·권리침해 글은 DB 직접 수정밖에 없다.
- **[P0·S·사용자] 처리방침·약관 페이지 없음.** `src/app` 에 라우트 0. 운영자 사실 4가지(책임자 연락처·서버 위치·OAuth·백업 주기) 대기. **공개 운영 전 필수.**

### P1 — 새로 찾았거나 큐에 없는 것
- **[P1·S] `//host` 링크가 내부 링크로 렌더된다(보안).** `href.startsWith('/')` 만 본다(`src/components/WikiMarkdown.tsx:33~39`). 외부 사이트가 `rel="nofollow ugc"`·새 창 표시 없이 열린다. 코드 읽기, 재현 안 함. 같은 분기에서 `#` 앵커·각주는 외부 링크 취급(새 창)된다(`:41`). **S(출처·각주) 착수 전에 필요.** 근거 `docs/research/2026-11-25-wiki.md:28~36`.
- **[P1·S] 단축 URL 차단이 본문 링크를 안 본다.** `checkEdit` 의 block 은 `purchaseLinks` 만(`src/lib/edit-filter.ts:51~54`). 게시판 글·댓글에는 필터 호출이 없다(`checkEdit` 사용처는 items 라우트 둘뿐). 근거 같은 리서치 2).
- **[P1·M] `[[위키링크]]` 렌더러가 둘이고 서로 다르게 간다.** `WikiTextRenderer` 는 제목을 slug 로 바꿔 `/theme/<slug>`(분류·상황 갤러리 경로)로 보낸다(`src/components/WikiLink.tsx:27~46`). 문서 화면의 `wikiLinksToMarkdown`(`src/lib/markdown.ts:58`)과 결과가 다르다. 홈(`src/app/page.tsx:207`)과 **편집 미리보기**(`MarkdownEditor.tsx:202`)가 옛 렌더러를 써서, 미리보기에서 맞아 보인 링크가 저장 뒤 달라지고 마크다운 서식도 안 보인다.
- **[P1·M] 화면 문구가 GLOSSARY 금지어 "테마"를 널리 쓴다.** W50 A 는 `search/page.tsx` 만 다룬다. 예: `themes/page.tsx:7,42,45`, `themes/new/page.tsx:10`, `not-found.tsx:11~12`, `me/page.tsx:188`, `signin/page.tsx:22`, `how-ranking-works/page.tsx:110~113`, `FollowButton.tsx:49`, API 오류 문구(`api/items/route.ts:51~53`). A 의 범위를 넓히는 편이 낫다.
- **[P1·S] 편집 필터 규칙 공개 화면 없음**(W49 설계 3.6). `how-ranking-works/page.tsx` 에 편집 필터·단축 URL 설명 0건. "공개된 규칙" 원칙과 어긋난다.
- **[P1·S~M] 기여할 거리 목록 3종 미구현**: 90일 미편집, 답변 없는 추천 요청, 나가는 링크 없음(설계서 W3 `:182~185`, `PROGRESS.md:70`). 화면에는 아직 "다음 주에 추가합니다"라고 적혀 있다(`src/app/contribute/page.tsx:76`). 6종은 사용자 지시라 버리지 않는다.
- **[P1·S] 쓰기 라우트 Origin 검사 없음**(`ref-security.md:358` P1-5). `src` grep `origin` 헤더 검사 0건. 세션 쿠키의 SameSite 기본값에만 기댄다(실제 설정은 확인 안 함).
- **[P1·S·사용자] OAuth 토큰이 DB 에 남는다**(`ref-security.md:360`). `PrismaAdapter` 기본 동작(`src/lib/auth.ts:25`) + `Account.access_token`·`refresh_token`·`id_token`(`prisma/schema.prisma:68~73`). 비우는 코드 0건. DB 값은 확인 안 함. 백업 유출 시 함께 나간다.
- **[P1·S] 남은 라우트 테스트**: reports·follow·themes·search·`cron/snapshot`. `cron/lifecycle` 은 W50 B 에 있다(`PROGRESS.md:82`). cron 은 인증 거부 케이스 우선.
- **[P1·S] 투표 한도 합산 공용 함수화**(위, 모델이 늘 때 한 라우트만 빠질 위험).

### P2
- **[P2·M] 안 쓰는 컴포넌트 5개, 약 2,000줄**: `FullScreenInteractiveUniverse`(652줄)·`MindMapCanvas`(499)·`MindMapDrawer`(124, 앞의 둘만 import)·`ThemeExplorer`(402)·`GalleryFeed`(344). `src` 의 다른 곳에서 import 0건. 삭제하면 "테마" 문구와 `WikiTextRenderer` 사용처가 크게 준다. **삭제는 `git rm` 이라 사용자 확인 뒤.** 위의 렌더러·문구 작업보다 먼저 하면 일이 준다.
- **[P2·S] GLOSSARY 에 "토막 문서"·"기여할 거리"가 두 번씩, 정의가 다르다**(`GLOSSARY.md:79~85` vs `107~113`: "본문이 짧거나 출처·가격·이미지가 빠진" / "300자 미만, 출처 절 없음…", 목록 구성도 다름). 코드(`src/lib/upkeep.ts:8` `STUB_MIN_BODY=300`)에 맞춰 하나로.
- **[P2·S] 스냅샷이 과거 기간도 덮어쓴다**(`src/lib/snapshot.ts:80` upsert, `ref-security.md:373` P2-7). "과거 순위 재현" 원칙에 닿는다. 라우트가 과거 `periodKey` 를 받는지는 확인 안 함.
- **[P2·S] 검색 API 에 요청 제한 없음**: `api/search/route.ts:13~34`(`countSince` 0). 읽기 제한은 NAS 프록시 단에서 하는 안.
- **[P2·M] 계정 삭제·데이터 내보내기 없음**(`ref-security.md:371`, `src` grep 0건). 처리방침을 쓰면 삭제 요청 절차가 필요해진다(수동 절차라도 명시).
- **[P2·S] `loading.tsx` 0개**(`ref-design-system.md` 4.12 스켈레톤, Glob 0건).
- **[P2·S] `FollowButton` 은 `useOptimistic` 미적용**(W45-3 은 투표·팔로우, `src` 사용처는 투표 버튼 둘뿐).
- **[P2·M] 보호 중 문서 목록**(W5-6, 일괄 쿼리 설계 선행, `PROGRESS.md:74`).
- **[P2·S~M] 리서치 아이디어 미등록**: 필드별 단어 diff·검색 이름 일치 우선(`docs/research/2026-11-25-wiki.md:54,62`), 가격 파서·가격 변경 이력(`docs/research/2026-11-18-price.md:36,44`).
- 이월: 접근성 자동 점검·Playwright(`package.json` 에 없음), `vid` 서명, 11-23 EGM 사용자 결정 1·3·4·5·6(`reviews/egm/2026-W49-wiki-features/response.md:35`, 임시 기본값 진행 중).

### ref-* 대조 (로드맵·부채 표)
**완료·큐에 있음**
- `ref-backend` §2.1: A~D·F(갤러리 팔로우 방식)·G·H·I 구현. E·L 은 후순위(`ROADMAP.md:53,79`), J 는 S(`PROGRESS.md:91`).
- `ref-frontend` §5.2: TD-1 은 브리지+K, TD-6·10·16 해결, TD-12 는 투표만(`FollowButton` 은 위 P2), TD-7·8·9·13 은 위 렌더러·안 쓰는 컴포넌트 항목(옛 `GalleryFeed` 는 이제 import 가 없다).
- `ref-design-system` §6: 라이트 토글·가드 2번은 육안 확인과 K 뒤(`PROGRESS.md:55`). 컴팩트 목록 토글은 확인 안 함.
- `ref-security` §6: P0-2 필수화(`docker-compose.yml:28~29`, 값 길이 검사는 확인 안 함), HSTS(`next.config.mjs:39`).

**새 격차**
- **[P1·S] `.dockerignore` 의 `*.db` 는 루트만 막는 것으로 보인다(보안).** 제외 목록은 `*.db` 와 `prisma/dev.db` 뿐(`.dockerignore:13~15`)이라 `prisma/dev.backup-*.db` 같은 백업은 `COPY . .`(`Dockerfile:18`) → `COPY /app/prisma`(`Dockerfile:43`)로 **실행 이미지에 들어갈 수 있다.** `**/*.db` 가 필요하다. `.env.*` 도 `.env.local` 만 제외. Docker 패턴 규칙에 근거한 판단이고 이미지를 빌드해 확인하지 않았다.
- **[P1·S] 모바일(640px 미만)에 검색 진입점이 없다**(TD-4). `Header.tsx:35` `hidden sm:block`, 대신할 링크 없음(`SearchBox.tsx` 는 import 0건이라 안 쓰는 컴포넌트가 6개다). `/recent`·`/contribute` 링크도 `md` 미만에서 숨김(`Header.tsx:52,67`).
- **[P1·S] 모바일에서 사이드바가 본문 위에 펼쳐진다**(TD-5, `Sidebar.tsx:37` `w-full`, `layout.tsx:72~74` `flex-col`). 코드 기준, 화면 미확인.
- **[P1·M] `docker compose` 가 `prisma db push` 로 스키마를 반영한다**(`docker-compose.yml:17`, P0-3). `migrations/` 는 없다(`git ls-files prisma`). `--accept-data-loss` 제거만 됐다. E·S 의 스키마가 배포 때 이 경로로 들어간다.
- **[P2·M] 접근성(`ref-frontend` §4.3, design §6)**: 본문 바로가기·`id="main"`·`aria-live` 없음(layout·투표 버튼 grep 0건), `focus-visible`·`prefers-reduced-motion` 없음(`globals.css` grep 0건), 위키링크 도우미가 `div` 모달(`MarkdownEditor.tsx:212`), 편집기 `select-none`(`:71`)·`<label htmlFor>` 없음(TD-14). 이모지 `aria-hidden`(TD-15)은 확인 안 함.
- **[P2·S] 대비 계산 테스트 없음**(design §6 1주 ⑥). `tests/design-tokens.test.ts:37` 은 라이트 반전만 본다. `text-[9~11px]` 34줄(`src`, W50 A 는 헤더 배지만).
- **[P2·S] 성능 예산 미측정**(`ref-frontend` §4.4): First Load JS 를 이번에 재지 않았고 기록 문서도 찾아보지 않았다. 홈이 요청마다 문서 60개의 투표를 전부 읽는다(`src/app/page.tsx:47~62`), 레이아웃도 요청마다 조회(`layout.tsx:31`, TD-11).
- **[P2·L] 충돌 해결 화면 없음**(§6 4주). 충돌 필드 이름을 오류 문장으로만 보여 준다(`ItemForm.tsx:137~139`). 각주 팝오버·출처 입력 창은 S 뒤.
- **[P2·M] 분류 태그(`ref-backend` K)와 토론 말머리(H)** 가 로드맵·큐에 없다(`schema.prisma` grep 0건). W47 에서 `tags` 는 제외했다. 버릴지 넣을지 설계 세션에서 정한다.
- **[P2·S] `ref-security` 남은 것**: 라이선스 고지·만 14세 확인(`src` grep 0건, P1-6, 처리방침과 함께), `/transparency`(P2-3) 없음. `docs` 는 이미지 빌드 문맥에서 제외되지 않는다(P0-4).

### 권고 (11/29 일요일 설계 세션)
0. `.dockerignore` 패턴을 NAS 배포 전에 고친다(S).
W50 순서는 유지하고 끼워 넣기만 한다.
1. A 에 "테마" 문구 범위 확대를 합친다.
2. B 뒤에 `//host`·`#` 링크 수정 + 본문 링크 차단(둘 다 S). S(출처) 앞이어야 한다.
3. E 의 `db:push` 시점을 먼저 정한다. E 가 W50 에 못 들어가면 신고 조치의 임시 수단을 따로 결정한다.
4. 안 쓰는 컴포넌트 삭제를 사용자에게 확인한 뒤 K(`ink`) 앞에 둔다.

## 격차 분석 2026-11-21 (W49 토요일)
### 이전 항목 상태 (정정, 11-14 대비)
- 해결: 조회 비콘 연결(`src/components/ViewBeacon.tsx`, 호출처 `theme/[slug]/page.tsx:215`·`item/[itemSlug]/page.tsx:109`·`post/[postId]/page.tsx:110`), 인기 점수의 조회 항(`popularity.ts:3~4`, ADR 0001 범위를 정렬 신호로 한정한다고 주석에 명시), 분류 카드 `unstable_cache`(`theme/[slug]/page.tsx:44`), `vid` 쿠키 `Secure`(https 때, `api/views/route.ts:47~49`), 댓글 투표·개념글 라우트(`api/talk/[commentId]/vote/route.ts`), 게시판 라우트·스키마(`api/themes/[slug]/posts`, `api/posts/[id]/*`, `api/post-comments/[id]/*`).
- 해결(확인됨): cron 인증은 `CRON_SECRET` 미설정이면 **거부**(`src/lib/api.ts:25~26`, fail-closed). 11-14 의 "미설정 시 동작 확인" 항목은 닫는다. 남은 건 라우트 테스트뿐.
- 라우트 테스트: `me`·`vote` 에 `comment-vote-route`·`post-route`·`views-route` 가 더해져 파일 27개. 그래도 edit·revert·items·reports·cron·follow 라우트는 무테스트(`tests/` 에 해당 파일 없음).
- 그대로: `ink` 브리지(`tailwind.config.ts:10~11`) 105곳·21파일(`theme/[slug]/page.tsx` 25, `how-ranking-works` 13, `[tier]/page.tsx` 9, `themes/page.tsx` 8, `item/[itemSlug]/page.tsx` 8). 11-14 의 97곳보다 늘었다 — 새 화면(게시판·토론)이 치환 없이 `ink` 를 계속 쓰는 신호.

### P0
- **[P0·사용자·S] G `db:push` → `build` 26일째 미실행.** 이제 스키마가 W48 P1 의 5모델까지 쌓였다(`Notification` schema.prisma:338 외). 모든 W48·W49 `[x]` 가 "build 미확인(P2021)"이고, 런타임 검증이 한 번도 없다. 다음 코드 작업보다 먼저. 근거 PROGRESS.md:46·63.
- **[P0·M] 신고 처리·제재 경로 여전히 없음.** `Report` 는 쌓이기만 하고 `isRemoved` 를 true 로 쓰는 코드는 `src` 전체 grep 0건(읽기·select 만). 게시판·토론이 늘어 신고 대상이 넘쳤다(글·댓글·답변). 회고 #5 의 기본값("관리자 숨김 라우트 1개", S~M)을 W49 에 올릴 것. 근거 `api/reports/route.ts`, PROGRESS.md:59.
- **[P0·S] 처리방침·약관 페이지 없음.** `src/app` 에 라우트 0(OAuth 로 개인정보 수집 중, `src/lib/auth.ts`). 운영자 사실 4가지(책임자 연락처·서버 위치·OAuth·백업 주기)가 있어야 쓸 수 있다 — 사용자 입력 대기. 최소안 S.

### 기능 격차
- **[P1·M] W49 W3 `/contribute`·토막 문서, W4 편집 필터·변경 태그 미착수.** `src/app` 에 `contribute` 라우트 없음, 편집 필터 코드 없음(`items/[id]/edit/route.ts` 만 검사). 큐 순서대로 다음. 근거 PROGRESS.md:65~66.
- **[P1·L] 알림 3종 구현 0.** `Notification` 모델만 있고(schema.prisma:338) `prisma.notification` 사용처 0건(`src` grep). 개념글 알림도 여기 포함. 헤더 배지·90일 정리 포함. PROGRESS.md:67.
- **[P1·M] 갤러리 토론 탭 `best=1` 개념글 필터 없음.** `src/lib/feed.ts` 에 best/개념글 처리 0건. B 의 남은 부분(PROGRESS.md:53 "남음 4.5").
- **[P1·L] `Item.sources` 컬럼·각주 렌더 없음.** schema.prisma 에 `sources`·`tags` 컬럼 0건, `EDITABLE_FIELDS` 도 그대로. `sources` 는 콘텐츠 JSON 검증에만(`content-check.ts:90~110`). 콘텐츠 `facts` 전환의 선행(스키마라 G 후).
- **[P1·M] `useOptimistic` 0건**(`src` grep). 투표·팔로우 버튼이 서버 왕복을 기다림. 순수 함수 `applyVote` 부터(S) 하면 쪼개기 쉽다.
- **[P1·M·사용자] `taxonomy.json` 시드 import 래퍼**(`scripts/` 금지). 11-14 항목 유지. 대안: 래퍼를 `src/lib` 안 순수 함수 + 사람이 쓰는 2줄 스크립트.

### 보안·운영
- **[P1·M] 쓰기 라우트 테스트 공백**: edit·revert·items·reports·cron·follow·search 무테스트. 되돌리기·보호 403·409·한도가 회귀 보호 없이 변경 중(W49 W1 의 되돌리기 버튼 포함). 라우트당 1~2 케이스로 시작.
- **[P1·S] 투표 한도 쿼리 중복**: 세 투표 라우트가 서로의 모델까지 합산해 매 요청 `count` 3회(`talk/[commentId]/vote/route.ts:23~25`, `post-comments/[id]/vote/route.ts:24~25`, `posts/[id]/vote/route.ts:27~28`). 동작은 맞지만 한 곳으로 모으지 않으면 모델 추가 때 한 라우트만 빠뜨릴 위험. 공용 함수화(S).
- 이월 유지: SQLite 백업 자동화 부재(P1·M, `scripts/` 금지 → 사용자), CSP `'unsafe-inline'`(next.config.mjs, P1·낮음), `vid` 서명 없음(P1·S, 환경변수 신설은 사용자 결정), 접근성 자동 점검 없음(P1·S), Playwright 시각 회귀 없음(P2·M).

### 프론트·디자인
- **[P1·L] `ink` 치환 105곳**(위). 파일 그룹별 소규모 커밋 권장. 새 화면부터 `fg-*` 토큰만 쓰도록 `tests/design-tokens.test.ts` 가드 1번을 신규 파일에 먼저 적용하면 증가를 막는다(S).

### 프로세스
- **[P1·S] 무인 세션 Bash 거부 재발**: 이번 점검도 막혔다. CLAUDE.md 는 단순 명령을 허용한다고 하나 `ls`·`grep` 복합 한 줄이 거부됨(복합 명령 규칙). 단순 명령 한 개씩은 시도하지 않았다 — 다음 세션은 단순 명령으로 확인해 볼 것.

### 권고 큐 (다음 구현 세션)
1. G(사람) → 2. W3 → 3. W4 → 4. 신고 숨김 라우트(P0, 결정 없으면 기본값) → 5. 라우트 테스트 묶음 → 6. C 알림 → 7. `best=1` 필터.

## 격차 분석 2026-11-14 (W47 토요일)
### 10-24 항목 상태 (정정)
- 해결: 보호 수준(`src/lib/protection.ts`, `protection-service.ts`·`tests/protection.test.ts`), 갤러리 통합 탭(`/theme/[slug]`), 라이트 토큰 정의(globals.css `data-theme`), 알림·댓글 투표 **모델**(schema.prisma:311 `CommentVote`, :331 `Notification`, :304 `conceptAt`).
- 그대로: 신고→제재 경로 없음(`isRemoved = true` 를 쓰는 코드 grep 0건), 처리방침·약관 라우트 없음, `ink` 브리지 생존(tailwind.config.ts:10~11, 사용 97곳·21파일: `theme/[slug]/page.tsx` 25, `how-ranking-works` 11, `[tier]/page.tsx` 9, `themes/page.tsx` 8).
- 정정: `*.tsbuildinfo` 는 이제 `.gitignore:7` 에 있음(추적 해제 여부만 재확인). 테스트 파일 21개로 늘었으나 라우트 테스트는 여전히 `me`·`vote` 뿐.

### P0 — 막힌 것
- **[P0·사용자·S] `db:push` 미적용 19일째(11-13 회고 18일 기준).** A-4a·T1·V1 스키마(`SituationCategory`, `PageView`, `ViewMark`, `CommentVote`, `Notification`, `Theme.kind`)가 운영 DB 에 없다. `npm run build` prerender 게이트가 막혀 있고(PROGRESS.md:19, :32~35), 이후 모든 작업(P1·C·S)의 선행 조건. 근거 PROGRESS.md:35 "db:push(사람)". 월요일 첫 일.
- **[P0·사용자·S] `taxonomy.json` 시드 import 불가.** `content/taxonomy.json` 은 `content:check` 에서 오류(최상위에 gallery·items 필요, facts.txt 11-14)이고, `parseTaxonomySeed`(src/lib/taxonomy.ts)에 맞는 실행 래퍼가 `scripts/` 금지라 없다. 분류 카드(`situation.ts`)는 데이터 없이 빈 화면. 결정: `content-check` 가 taxonomy 파일을 구분하게 할지(`src/lib/content-check.ts`, 코드라 가능), 래퍼를 사람이 만들지.

### 기능 격차 (설계 대비 코드)
- **[P1·M] 조회 지표가 아직 끊겨 있다.** `/api/views`(src/app/api/views/route.ts:13)는 있으나 호출하는 클라이언트 컴포넌트가 없다(`src/components` 에서 `/api/views` grep 0건). 인기 점수에도 조회 항 연결 없음(`popularity.ts` 사용처는 `theme/[slug]/page.tsx:14`뿐). 주의: ADR 0001 은 조회수를 **순위 점수에 넣지 않는다** — 분류 카드의 "인기" 점수에 쓸 때 ADR 범위(문서 순위 vs 분류 정렬)를 먼저 명문화할 것. 규모 M.
- **[P1·M] T2 잔여**: 중분류 "상위 요약", 3개 미만 리프 합치기, "인기 산정 방식" 공개 페이지(`how-ranking-works/page.tsx` 에 분류 인기 설명 없음), `unstable_cache(60초)`(`src/app` 에서 `unstable_cache` grep 0건 → 분류 카드가 요청마다 집계). 근거 PROGRESS.md:33.
- **[P1·L] 알림·댓글 투표·개념글 구현 0.** 모델만 있고(schema.prisma:311·331) 라우트·UI 없음(`src` 에서 `commentVote`·`notification` grep 0건). 게시판 P1 이 흡수(PROGRESS.md:36·39·40). 알림 3종·헤더 배지·90일 정리 포함.
- **[P1·L] `Item.sources` 필드·각주 렌더 없음.** `EDITABLE_FIELDS` 에 `sources` 없음(wiki.ts:8~17), Item 컬럼 없음. 현재 `sources` 는 콘텐츠 JSON 검증에만 존재(content-check.ts:85~105). 콘텐츠 `facts` 전환의 선행.
- **[P2·M] 게시판 `Post`·`PostVote`·추천 답변(P1~P3) 스키마도 없음** — W48 월~수 (PROGRESS.md:36~38).

### 보안·운영
- **[P0·M] 신고 처리 경로 없음 (10-24 이후 변화 없음).** `Report` 는 쌓이기만(schema.prisma:420), 처리 UI·`Sanction` 없음. 결정 대기(ref-security Q7). 최소안: 목록+`isRemoved` 토글+기록.
- **[P1·S] `vid` 쿠키에 `Secure` 없음·서명 없음**(src/app/api/views/route.ts:45). HttpOnly·SameSite 는 있음. HMAC 서명은 환경변수 신설 필요(사용자 결정, 11-13 보고 4). 위조 시 한도 우회 가능하나 점수 영향은 해시 단위 중복 제거 수준.
- **[P1·S] cron 인증이 `CRON_SECRET` 단일**(src/lib/api.ts:25). 미설정 시 동작 확인 필요: ROADMAP W43-1 은 "필수화"라 했음 — 라우트 테스트 없음(`tests/` 에 cron·views 라우트 테스트 없음, `views.test.ts` 는 순수 함수 수준 추정). 확인 후 테스트 추가.
- **[P1·M] 라우트 테스트 공백 확대**: edit·revert·items·reports·views·cron 라우트(되돌리기, 보호 403, 409, 한도) 무테스트. `tests/` 에 `me-route`·`vote-route` 뿐.
- 이월 유지: 처리방침·약관 페이지 없음(P0·S 최소안), SQLite 백업 자동화 부재(P1·M, `scripts/` 금지 → 사용자), CSP `'unsafe-inline'`(P1·낮음).

### 프론트·디자인
- **[P1·L] `ink` 치환(97곳) 지연**: 브리지로 보이기는 하나 W47 K·D 0건. 라이트 토글·가드 2번·`useOptimistic`(src 에 사용 0건)은 W48. 디자인 가드 테스트(`tests/design-tokens.test.ts`)는 있음 → 치환 단위를 파일 그룹으로 쪼개 소규모 커밋 권장(예: `theme/[slug]/page.tsx` 25곳 먼저).
- **[P1·S] 접근성 자동 점검 없음**(10-24 항목 유지). 라이트 토글 도입 시 대비 가드와 함께.
- **[P2·M] Playwright 시각 회귀 없음**(W46-4 → W48, 의존성 설치 허용·시드 DB 선행).

### 무인 운영·프로세스 부채
- **[P1·S] Bash 거부 재발**: 11-09·11-10 월·화 구현 0건(11-13 회고). 원인 기록 없음 → 허용 목록 변경 이력을 남길 것(사용자).
- **[P1·S] 안티의 `content/*.json` 쓰기 차단** — 대화형 Claude 가 옮기는 현 방식 유지/해제 결정 필요(11-13 보고 3).
- **[P1·S] 크레모아 인용 대조 불일치**: 11-14 facts 의 `인용[1] NOT_FOUND`(camping-2.json 크레모아 판매가·재입고 인용 2건)는 JS 렌더 의심 — 이미 안티가 재고 정정함. 다음 점검에서 실측 재확인.
- 낡은 가격(다나와 3건)·가격 재확인 주기: 이월.

## 격차 분석 2026-10-24 — 로드맵 안의 미완 (참고, 중복 등재 아님)
- W44 잔여 5개(4a·1·2·3·4b/c)가 모두 미착수 — PROGRESS.md:14~19. 코드 근거: `ink` 브리지가 아직 살아 있고(tailwind.config.ts:9) `text/bg/border-ink` 류 78곳·22개 파일이 남음(`src/app/**`, `src/components/**`). 라이트 테마 변수 없음(globals.css:8~10 다크 값만).
- 문서 보호 수준 없음: `src/lib/protection.ts` 파일 부재, edit/revert 라우트에 403 분기 없음(`src/app/api/items/[id]/edit/route.ts:44` 부근은 isRemoved 만 검사).
- 갤러리 통합은 리다이렉트만 완료(`src/app/gallery/[slug]/page.tsx:1~8`). 탭·정렬·티어 필터·인포박스 없음.

## 격차 분석 2026-10-24 — 새로 찾은 항목
### 보안·운영
- **[P0·M] 신고→제재 경로가 없다.** `Report` 는 쌓기만 하고(prisma/schema.prisma:327~339) 처리 화면·API·`Sanction`/`AuditLog` 모델이 없다. `Item.isRemoved`(schema.prisma:177)를 세팅하는 코드도 없다(grep: 읽기 전용 사용만, `scoring-service.ts:60`, `recent/page.tsx:23` 등). 스팸·권리침해 신고가 들어와도 조치 수단이 DB 직접 수정뿐. ref-security.md §3.4~3.5. 로드맵 W45-4 를 앞당길지 결정 필요(최소안: 신고 목록 + `isRemoved` 토글 + 기록 1줄, S~M).
- **[P0·S] 개인정보 처리방침·약관·저작권/임시조치 안내 페이지 없음.** `src/app` 에 해당 라우트 없음, 로그인(OAuth)으로 개인정보를 수집 중(`src/lib/auth.ts`). ref-security.md §4. 로드맵은 W46-3 이나 공개 운영 전 필요 → 정적 페이지 최소안만 앞당기기 권장(S).
- **[P1·M] SQLite 백업 자동화 부재.** 절차는 문서뿐(`DEPLOY_NAS.md:111~124`), 컨테이너/스크립트에는 없음(`docker-compose.yml:5` 는 문서 참조만). `scripts/` 수정 금지 영역이라 사용자 결정 필요. 복구 리허설 기록도 없음(ref-security.md §2.9).
- **[P1·M] CSP 에 `'unsafe-inline'`**(next.config.mjs:19~20). nonce 도입은 코드 주석에서도 후속 과제로 표시. 사용자 입력 마크다운은 raw HTML 금지라 위험은 낮음 → 낮은 우선.
- **[P1·S] 레이트 리밋이 DB 카운트 방식**(`src/lib/abuse.ts:5~21`, `countSince` api.ts:31). 쓰기 API 에만 적용. 로그인 시도·검색(`/api/search`)·GET 은 제한 없음(ref-security.md §2.3 대조). 읽기 폭주는 리버스 프록시(NAS) 단에서 제한하는 안 검토.
- **[P2·M] 다계정 투표 조작 방어는 몰림 플래그뿐**(`abuse.ts:23~25` 검토 큐 적재 목적). 계정 연령/기여 가중은 `trust.ts` 에 있으나 신규 계정 투표 가중 0 규칙의 테스트가 `tests/vote-route.test.ts` 에서 확인되지 않음 → 확인 후 테스트 보강(S).

### 백엔드·데이터
- **[P1·L] 출처/각주 필드화(W46-1 선행 조사)**: `EDITABLE_FIELDS` 에 `sources`·`tags` 없음(`src/lib/wiki.ts:8~17`), `Item` 에도 컬럼 없음(schema.prisma:150~191). 콘텐츠 `facts` 전환(아래)의 전제. 비파괴 변경(컬럼 추가)만 필요.
- **[P1·M] 알림·댓글 투표·개념글 모델 없음**(schema.prisma 모델 목록에 `Notification`·`CommentVote` 부재). W45-1·2 의존, 일정만 확인.
- **[P2·S] 테스트 공백**: 라우트 테스트가 `me`·`vote` 뿐(`tests/me-route.test.ts`, `tests/vote-route.test.ts`). edit/revert/items/reports 라우트 테스트 없음(되돌리기·충돌 409·레이트 리밋 경로). 보호 수준(W44-1) 구현 시 같이 추가.
- **[P2·S] 수동 되돌리기 해시 감지 커버리지**: `contentHash` 인덱스는 있음(schema.prisma:213). 정규화 규칙 변경 시 과거 해시 무효화 위험 → 정규화 버전 필드 또는 문서화 필요.

### 프론트·디자인
- **[P1·S] 접근성 기본 점검 미실시**: ref-frontend.md §4.3 요구(포커스 링, 대비, aria) 대비 자동 점검 없음. `ink` 치환(W44-4) 이후 대비 가드 테스트와 같이 처리.
- **[P2·M] Playwright 시각 회귀 없음**(`package.json` 의존성에 playwright 부재). W46-4.
- **[P2·S] `tsconfig.tsbuildinfo`·`scripts/__pycache__/*.pyc` 가 git 추적 중**(git ls-files 확인). `.gitignore` 에 추가하고 추적 해제 필요(rm 금지 규칙이라 `git rm --cached` 는 사용자 결정).

### 무인 운영(프로세스 부채)
- **[P0·사용자 결정] 무인 구현 세션이 Bash 거부로 막힘** — 10-23 dev 보고 "사용자 결정 필요 1". 이번 세션도 파일 읽기 이후 Bash 가 거부되어 **커밋 불가**. W44 잔여 5개가 같은 이유로 지연. 권한 범위(`git`·`tsc`·`vitest`·`build`)를 정하지 않으면 로드맵이 계속 밀림.
- **[P1·S] 낡은 가격 노출**: 다나와 가격 3건 미반영(10-23 dev 보고). 수동 반영 또는 Gemini 재개 필요.

## 기능 (기존)
- [W42 진행] 마이페이지 `/me` + Karma 진행도 — `docs/design/2026-W42-mypage-karma.md`
- ~~기여 이벤트 로그(`ContributionEvent`)~~ → W43-3 로 완료 (schema.prisma:219). 남은 것: 문서 삭제·롤백 후에도 이력이 보존되는지 `backfill-contributions.ts` 와 함께 확인(S)
- Q&A 글쓰기 폼 (AGENT_HANDOVER 제안 항목) — P2·M

## 콘텐츠·운영 (기존)
- 본문을 `facts:[{sentence, source, quote}]` 로 조립하는 구조 전환 — P1·M. 현재 자유 서술(`content/camping.json`)에서 반복된 지표 우회의 근본 대책. W46-2 와 동일, `sources` 필드화가 선행.
- `content:check` 가격 검사: 다나와 URL 이 있으면 `price:danawa` 조회값과 1% 이내·`status OK` 확인 — P1·S (`src/lib/content-check.ts`, `scripts/danawa-price.ts`)
- 가격 재확인 주기(예: 주 1회)와 다나와 약관 확인 — P1·S
- 자동 실행 전용 Antigravity 대화 분리 (사용자 채팅과 `ai` 응답 섞임 방지) — P2·S
- `tools/ai-cli` 브랜치 보존, `content:verify` 통합(선택) — P2·S

## 12-28 안티 리뷰에서 올린 것 (대화형 Claude)
- ~~P2 `clientIp` 공용 헬퍼~~ → 12-28 완료(1809020, `views.ts`). **남음**: 위조 가능한 `x-forwarded-for` 대신 신뢰 프록시가 덮어쓰는 헤더 우선은 배포 방식 확정 뒤(`views.ts` `clientIp` 한 곳만 고치면 된다).
- P2 `/search` 한도 초과가 HTTP 200 이다(서버 컴포넌트라 상태 코드를 못 바꿈). 크롤러·모니터링 구분이 필요하면 route handler 로 분리.
- P2 계정 탈퇴·삭제 기능 없음(`docs/legal/privacy-draft.md` 5절), `Account` OAuth 토큰 최소 저장 검토.
- P3 `MobileNav` `useEffect` 닫힘·바깥 클릭·Esc 는 DOM 이벤트 테스트가 없다(정적 마크업만 검사).

## 12-31 구현 세션(W54-3·4)에서 올린 것
- P2 팔로우 한도(`src/lib/follow-limit.ts:4`)는 프로세스 메모리 창이라 재시작·다중 인스턴스에서 초기화/비공유된다. W54-6 `ActionLog` 가 들어오면 `kind=FOLLOW` 로 옮긴다.
- P3 `src/lib/api.ts` 는 `sources.ts`→`ItemForm`(클라이언트)로 번들되어 서버 전용 코드(`node:*`)를 둘 수 없다. `httpUrl` 만 클라이언트가 쓰므로 분리하면 `api.ts` 를 서버 전용으로 둘 수 있다.
