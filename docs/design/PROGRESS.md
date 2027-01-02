# 로드맵 진행 상태 (무인 개발 세션이 갱신한다)
`docs/design/ROADMAP.md` 의 작업 번호와 1:1. 상태: `[ ]` 대기, `[x]` 완료(커밋 해시), `[~]` 보류(이유). 무인 세션은 위에서부터 첫 `[ ]` 를 집는다.

## W43 (10/12~10/18)
- [x] 1 SQLite 확정 (8372b6d)
- [x] 2 보안 헤더·레이트 리밋 (812e2b4)
- [x] 3 기여 원장·되돌리기 API (dfe585d, eec349a, 5c694d3)
- [x] 4 ink 브리지 (87e0726)
- [~] 5 마크다운 렌더·목차 완료(af66789, 252cd45), 인포박스는 W44-3 에 합친다
- [x] 6 /recent (8f94f61)

## W44 (10/19~10/25)
설계서: `docs/design/2026-W44-protection-gallery.md` (8.1 요일표 순서로 집는다. 번호는 ROADMAP 과 같다)
- [x] 5 (490db33, 게이트는 사람이 확인) 버그 3건 — 월: `/gallery` 308 리다이렉트로 FollowButton 해결, 투표 트랜잭션 + 버튼 busy, 몰림 신고 `USER` 1건 (설계 7절)
- [~] 4a·1·2·3·4b·4c — 미착수, **W45 로 이월**(무인 세션 Bash 권한 문제, `reviews/retro/2026-W44-retro.md`). 아래 W45 섹션에서 집는다

## W45 (10/26~11/1)
설계서: `docs/design/2026-W45-comment-vote-notify.md` (8.1 작업 큐 순서로 집는다. A = W44 이월, 설계는 W44 설계서 절 번호)
- [x] A-4a 토큰 정의 + 스키마 한 번에 (c8c6651) — **`db:push` 는 미적용**(무인 금지 사항, 사람이 실행해야 함). 라이트는 `data-theme="light"` 로만 켬
- [x] A-1 문서 보호 수준 `protection.ts` + edit/revert 403 + 화면 (fdbe618) — 빌드 prerender 는 DB 미동기화로 실패, 컴파일·타입은 통과
- [x] A-2 분류 `/themes?category=` + 주시목록 `/recent?scope=following` (cbcfc31) — 화 (W44 4절)
- [x] A-3 갤러리 통합 `/theme/[slug]?tab=` + 문서 인포박스 (8b21b9e) — 수 (W44 5절). 최근 변경은 측면 대신 하단 섹션. `/gallery` 308·링크 교체는 이미 완료 상태였음
- [~] B·C·A-4b·4c·D — 미착수, **W47 로 이월**. 10-28 이후 구현 보고(dev.md) 없음
- [~] W45-3 `useOptimistic` — W48 로 (W47 설계서 9절 #4)
- [~] W45-4 신고 처리·제재 — 검토자 결정 대기 (W45 설계서 7.2)

## W46 (11/2~11/8)
- [~] 구현 세션 기록 없음, 설계서 미작성. W46-1 은 W47 로, W46-2·3·4 는 W48 로 (W47 설계서 2절·7절)

## W47 (11/9~11/15)
설계서: `docs/design/2026-W47-community-sources.md` (8.1 작업 큐 순서로 집는다). 실패해도 그날 `dev.md` 를 남긴다.
- [x] T1 (fce36ef) 스키마 `Theme.kind`·`SituationCategory` + `taxonomy.ts` 순수 함수(`planReassignment` 포함). **`db:push` 미적용(사람)**. 실행 래퍼 스크립트는 `scripts/` 수정 금지라 미작성 — 사람이 `planReassignment` 로 2줄 래퍼를 만들거나 `scripts/` 허용 필요
- [~] T2 (db0c22e) `popularity.ts`(+테스트)·분류 페이지 경로·하위 분류 칩 완료. **남음**: 중분류의 하위 리프 1위 모음("상위 요약"), 문서 3개 미만 리프 합치기, "인기 산정 방식" 공개 페이지, `unstable_cache(60초)` 연결 — T3 와 함께 집는다
- [x] T3 (f1db17a) 상황 페이지 인기순 분류 카드(`situation.ts` `buildSituationCards`) + 시드 검증 `parseTaxonomySeed`. **남음**: `taxonomy.json` import 실행 래퍼(`scripts/` 금지, 사람) · `content:check` 연결 · 시드 파일 자체(`content/taxonomy.json` 없음)
- [x] V1 (커밋 해시는 dev.md 참조) 조회 지표 `PageView`/`ViewMark` 스키마(추가만) + `views.ts` + `POST /api/views` + 표식 2일 정리(cron). **남음**: 페이지에서 호출하는 클라이언트 컴포넌트, 인기 점수에 조회 항 연결, `db:push`(사람)
- [~] P1·P2·P3 게시판 — **W48 로** (아래 W48 섹션)
- [~] B (W45-2) 댓글 투표 — P1 에 흡수, W48 남는 날 ②
- [~] C (W45-1) 알림 3종 — W48 남는 날 ③
- [~] S (W46-1) 출처 구조 — W48 남는 날 ⑤
- [~] K·D `ink` 치환·삭제 — W48 남는 날 ⑥
- [x] 회고 `reviews/retro/2026-W47-retro.md` (4f470ef)
- T2·T3·V1 의 "남음"은 아래 W48 의 M1·M2 로 옮겼다.

## W48 (11/16~11/22)
설계서: `docs/design/2026-W48-board-taxonomy.md` (2절 표 순서로 집는다. 절 번호는 이 설계서 기준). G 가 안 되면 W48 의 `[x]` 전부에 "build 미확인"을 적는다.
- [~] G **사람만**: `dev.db` 백업 → `npm run db:push` → `npm run build` 확인 → `scripts/` 3건(collect-facts `items` 건너뛰기, 시드 import 래퍼, 재배치 래퍼) → `content/taxonomy.json` 가져오기 → Bash 허용 상태 한 줄 기록 (3절). 무인 세션은 집지 않는다
- [x] M1 (ecb9a5b, build 미확인: db:push 전이라 prerender P2021) 분류 마감 — 월: `content:check` 시드 분기, 상황 카드 `unstable_cache(60)`, `summarizeChildren`(상위 요약·3개 미만 합치기), `how-ranking-works#popularity`, 문구 "배치"·"문서" (5절)
- [x] M2 (0711c25, build 미확인) 조회 지표 연결 — 월(넘치면 화 오전): `ViewBeacon`, 인기의 조회 항, `vid` `Secure`(https 때), IP 한도기 정리, `views-route.test.ts` (6절)
- [x] P1 (fe7304a, build 미확인: db:push 전이라 prerender P2021. **`db:push` 2차(사람) 필요**) 게시판 — 화~수: `Post`·`PostVote`·`PostComment`·`PostCommentVote`·`AnswerItem` 스키마(추가만) + `comments.ts`·`board.ts` + 라우트 4개 + 게시판·글쓰기·글 상세. 끝나면 **`db:push` 2차(사람)** (7절)
- [x] P2 (2c550a3, build 미확인, P1 과 같은 `db:push` 2차에 포함) 답변 문서 첨부·집계·도움됨(기여 적립 없음) — 목 (8절)
- [x] 회고 `reviews/retro/2026-W48-retro.md` (11-20) — 금 (금요일 회고 세션만 집는다. 구현 세션은 건너뛰고 남는 날 ①부터)
- [x] 남는 날 ① P3 베스트 문서·답변 없는 질문 (de637ab, build 미확인: db:push 전이라 prerender P2021) (9절 1)
- [x] 남는 날 ② B 토론 댓글 투표·개념글 (4acb566, build 미확인) (9절 2, W45 4.3~4.6). **남음**: 4.5 갤러리 토론 탭 `best=1` 개념글 필터(`feed.ts`), 개념글 알림(C)
- [~] 남는 날 ③~⑥ (C·`useOptimistic`·S·K) — **W49 큐로 옮김**(아래 W49 섹션, W1~W4 다음). 첫 `[ ]` 규칙은 그대로 따르므로, 11/19(목) 구현 세션은 W49 W1 부터 집는다
- [~] 4b 팔레트·가드 2번·4c 토글 — 육안 확인(사람)과 K 선행 (2절 막힌 것)
- [~] W46-2 `facts`·`content:import` — `scripts/` 허용과 S 선행
- [~] W46-3 처리방침·약관·계정 삭제 — 운영자 사실 4가지
- [~] W46-4 Playwright — 의존성 설치 허용 + 시드 DB
- [~] W45-4 신고 처리·제재 — 검토자 결정

## W49 (11/23~11/29)
설계서: `docs/design/2026-W49-wiki-features.md` (6절 순서로 집는다. 위키백과 기능 전수조사, 11/18 사용자 지시). **일요일 설계 세션: 이 섹션과 설계서는 이미 있다. 새 W49 문서를 만들지 말고 순서만 조정한다.** W1~W4 는 새 스키마를 만들지 않는다. 하지만 build 는 G(`db:push`) 전까지 기존 페이지의 `P2021` 로 실패한다. 이 실패는 "build 미확인"으로 적고, 원인을 찾느라 시간을 쓰지 않는다.
**11-22 조정**: 순서는 설계서 **10절**을 따른다(10.3 요일표). R 추가, G 분리, S·K 는 W50 으로 확정.
- [x] G-사람 (2026-11-27 확인) 개발 DB `prisma/dev.db` 에 게시판·알림까지의 테이블이 있고 `npm run build` exit 0(HEAD). 언제 누가 반영했는지는 확인하지 못했다. 그동안의 "build 미확인: P2021" 은 무인 스크립트가 **빈 임시 DB** 를 쓴 탓이었고 같은 날 고쳤다. 컬럼 단위 비교와 화면 육안 확인은 아직
- [~] G-대화형 **대화형 Claude 만**(`scripts/` 수정): ① `collect-facts.py` `KeyError: 'items'`(`taxonomy.json` 건너뛰기) ② 시드 import·재배치 래퍼 ③ `taxonomy.json` 키 변환 ④ 무인 Bash 허용 상태 한 줄 기록. 무인 세션은 집지 않는다. 12-06: ② 완료(`scripts/import-taxonomy.ts`, 분류 169·배치 142). ③ 은 W51 G1 이 `normalizeTaxonomySeed` 로 푼다(파일은 그대로)
- [x] W1 (65922ab, build 미확인: P2021) 리비전 비교 `history?from=&to=` · 고정 링크 `?rev=N` · 되돌리기 버튼 (6절 W1)
- [x] W2 (b82d38d, build 미확인: P2021) 위키링크 해석: 빨간 링크·동명 문서·역링크 (6절 W2)
- [x] (b1819bd, build 미확인: P2021) R-1 W1·W2 수용 수정: `?rev=` 폴백·리졸버 `ACTIVE`·`missing=1`·역링크 세 필드·삭제 문서 history 404·되돌리기 버튼 보호 수준·`min-w-0`·`테마` 문구 (10.4, 11-20 답신) — 월
- [x] (18c2b6f, build 미확인: P2021) R-2 B 수용 + 분류 갤러리 토론 탭 `best=1`: 고아 `parentId`·`conceptAt` 원자화·`feed.ts` `best` (10.4, 11-19 답신, W45 4.5) — 월
- [x] (c6be282, build 미확인: P2021) W3 기여할 거리 `/contribute` + 토막 문서 (6절 W3) — 월~화. 목록 3종(토막·만들어 주세요·리비전 1개). **남음**: 90일 미편집·답변 없는 추천 요청·나가는 링크 없음 → W50
- [x] (039892a, cc91a06, aab6cc3, build 미확인: P2021) C 알림 3종 (W45 5절, 10.5) — 화~수, **W49 마감**. 순수 함수·생성 지점 3곳·`/notifications`·헤더 배지·모두 읽음·cron 90일 정리. 되돌리기 라우트 알림은 라우트 테스트 없음
- [x] (427d174, b5fc43a, 552c322, build 미확인: P2021) W4 편집 필터(가격 급변·대량 삭제·차단 도메인) + 계산형 변경 태그 + `?rev=` 다른 URL 필드 점검(회고 4절 #6) (6절 W4). **남음**: 11/25 위키 리서치 산출물이 없어 설계 기본값 사용, 차단 도메인 목록은 잠정. 규칙 공개 화면(3.6) 없음
- [x] (dbe5ad7, build 미확인: P2021) `useOptimistic` 투표 버튼 (W48 설계서 9절 4, 10.5). 컴포넌트는 `VoteButtons`·`BoardVoteButtons` 둘이고, 댓글 투표는 후자를 같이 쓴다
- [x] (5d35570, 92fe60c, 068148c, e5deccc, 245b91c, b70eea0, 58bf39f, build 미확인: P2021) W5 작은 것 묶음: 편집 임시 저장·`/random`·문서 정보·새 문서 필터·기여 목록 (6절 W5 1~5). **남음**: 6 보호 중 문서 목록 → W50 (`loadProtection` 이 문서마다 `rankTier` 를 불러 일괄 쿼리 설계가 먼저)
- [x] 회고 `reviews/retro/2026-W49-retro.md` (11-27) — 금
- [~] 신고 처리(W45-4) — 사용자 결정 (a) 환경변수 (b) 규칙 계산형 (c) 보류. 설계서 0절 거름망 1 과 부딪쳐 결정 전에는 착수하지 않는다(10.1 #6)
  - 2026-11-25 결정: (b) 규칙 계산형 = 무작위 배심원(ADR 0004, `plan-reward-jury.md` 6절). G 뒤 "기여 보상 1단계"로 착수

## W50 (11/30~12/6)
설계서: `docs/design/2026-W50-fixes-popular-jury.md` (3절 요일표 순서로 집는다. 절 번호는 이 설계서 기준). 11-27 대화형 점검의 항목을 모두 담았고, 바꾼 것(L 추가, A 범위 확대, E 를 E0·E1 로 분할, E0 을 K 앞으로, E1·S·K 나머지는 W51)의 이유는 설계서 1절에 있다. **"build 미확인" 규칙은 없앴다**(0절). 하루 2작업, 커밋마다 `tsc`·`vitest`. 무인 세션은 `[~]` 와 "대화형만"·"사람만" 줄을 집지 않는다.
- [x] (653f266, 53d1af4, eb3c206) A 수용해 둔 수정 (+ A0 `.dockerignore` 에 `**/*.db`·`.env.*` 추가, 2.1, 별도 커밋. `weekly-dev.sh` 가 `[ ]` 줄 수로 하루 2개를 세므로 한 줄로 합쳤다)(점검 보고 11-26, 코드에서 확인): `decodeURIComponent` 를 `safeDecode` 로(잘못된 `%` 주소에서 500, theme·item·gallery 라우트) · `search/page.tsx` 의 "테마" 문구를 "분류 갤러리"/"상황 갤러리"로 · `Header.tsx` 알림 배지 `text-[10px]` → `text-xs`. **범위 확대**: "테마" 문구는 사용 중인 화면 전체(2.2 목록, 안 쓰는 컴포넌트 5개 제외) — 월
- [x] (7f25cdb, a90e88b, 57e93ae, 02991f5) B 수용해 둔 수정 2: 알림 "모두 읽음" 조건을 전체 미읽음 수 기준으로 · 되돌림·lifecycle 알림 라우트 테스트 · `?rev=` 의 `safeLinks` 검증 테스트 · 투표 라우트 테스트(댓글 투표: 제재 403·119/120 경계·답글 개념글 제외, 2.3) — 월
- [x] (5c64b6a, e99315d, 8739db8, aff8c28) L 링크 안전: `//host`·`#` 링크 분류(`linkKind`) · 본문 링크 차단 도메인(문서 필드 + 게시판·토론 생성 라우트) · 편집 필터 규칙 공개 문단 · 되돌리기 422 (2.4) — 화. S 의 선행
- [x] (0b7ae62) C 중·대분류 티어별 "이번 달 인기 문서" (`plan-reward-jury.md` 7.1, 스키마 없음, 조회수 미포함, "1위"라고 쓰지 않는다) (2.5) — 화
- [x] (c5f85a9) D 신고 사유 "AI 생성" 추가: `api/reports/route.ts` 의 zod 목록과 `ReportButton.tsx` (스키마 없음. 판정 흐름은 E) + `reports-route` 테스트 (2.6) — 수
- [x] (3479011) E0 `src/lib/jury-rules.ts` 순수 함수 1a 분만: `shouldOpenCase`·`penaltyStep`·`shouldBanReporter` 와 `CaseStatus`·`Outcome` 타입(자격·추첨·집계는 1b) — 스키마 없음 (2.7) — 수
- [x] (4cdf15f, tsc·vitest 415·build 통과, 육안 미확인) K 그룹 ① `ink` 치환 (2.8 파일 목록) — 목. 안 쓰는 컴포넌트 5개: 삭제 승인 2026-12-02, 대화형 세션이 삭제함
- [x] (faa3e45, tsc·vitest 415·build 통과, 육안 미확인) K 그룹 ② `ink` 치환 (2.8 파일 목록) — 목. ③·④·가드 1번·K-삭제는 W51
- [~] E 기여 보상 1a: 운영자 판정·블라인드·제재 (`plan-reward-jury.md` 12절) — 스키마 추가. 코드·테스트는 임시 DB 로 할 수 있고, `dev.db` 반영(`db:push`)만 사람. **= E1, W51 첫 칸**(설계서 2.9). 사용자 결정 1 확정(2026-12-06): **E1 구현 커밋 직후 사람이 `db:push`**. 무인 세션은 스키마·코드·테스트를 임시 DB 로 끝내고 보고서 '사용자 결정 필요'에 "db:push 대기"를 적는다(직접 반영 금지). W50 남는 칸에서는 집지 않으므로 `[~]` 로 둔다. **→ W51 섹션 E1-1·E1-2·E1-3**
- [~] V 첫 화면 점검 — **대화형·사람만**. G-대화형 ②③ 선행, 기준 DB 는 이 워크트리 `.env` 의 DB (2.10)
- [~] W3 목록 3종(90일 미편집·답변 없는 추천 요청·나가는 링크 없음) — W51 (2.9, 설계가 없어 W50 에서 집지 않는다). **→ W51 섹션 남는 칸 ②**
- [x] F 분류 갤러리 기본 화면 티어별 1위만 (2026-11-27 사용자 확인, tsc·vitest 361·build 통과, 화면 육안 확인 안 함)

- 11-27 메모: `inbox/claude/2026-11-23-owner-decisions-handoff.md` 의 자동 숨김안·라이선스 확정안은 구현 근거가 아니다(`inbox/gemini/2026-11-27-content-review.md` 5항)
- 12-02 갱신: 라이선스(본문 CC BY-SA 4.0, 데이터 CC BY 4.0)는 사용자가 승인을 확인했다. 화면·약관 고지는 아직 안 했다. 자동 숨김안은 여전히 근거가 아니다.
- 12-02: `collect-facts.py` 는 dcinside 를 요청하지 않는다(`SKIP_ROBOTS`). 그 인용은 사람이 확인한다.
- 12-02 확인: `dev.db` 갤러리 19개가 모두 상황 갤러리이고 문서 17개(4개 갤러리)가 거기에 속한다. 분류 갤러리 0개. 
- 12-02 사용자 결정(ADR 0005, **12-06 ADR 0006 으로 대체: 문서·순위는 소분류, 상황은 배치**): 상황 갤러리도 문서를 가진다. `api/items` 는 막지 않고 문서도 옮기지 않는다(11-30 보고 결정 1, 12-01 점검 결정 3 종결). 보상 2단계 전에 상황 갤러리 기여의 분배 규칙을 정한다.

11-22 에 W49 에서 확정 이월한 것:
- [~] S 출처 구조 (W47 5절) — 스키마 추가(`dev.db` 반영은 사람). **W51, L 뒤**(설계서 2.9). **→ W51 섹션 S-1·S-2**
- [~] K `ink` 치환 105곳 + 가드 1번 → D 삭제 (W47 6절) — 파일 그룹별 커밋. W50 은 위 "K 그룹 ①"·"②"만, 나머지는 W51. 여기서 D 는 `ink` 삭제다(W50 D 와 다름, 설계서는 K-삭제라 부른다). **→ W51 섹션 K③④, 가드 1번·K-삭제는 사람 육안 확인 뒤**
- [~] W49 W5 중 못 한 것, W49 설계서 7절 표 — W5-6 보호 중 문서 목록은 W51(일괄 쿼리 설계 선행). 7절 표는 W51 설계 세션이 고른다. **→ W51 섹션 남는 칸 ③. 7절 표는 W51 에서 고르지 않음(W51 설계서 2.10)**

12-06 화면 확인(대화형 Claude, `next dev` 1440px·820px)에서 나온 것 — **사용자가 W51 에 넣으라고 지시(2026-12-06)**. W51 설계 세션이 순서를 정해 W51 섹션에 `[ ]` 로 옮긴다. 모두 스키마 없음. **12-06 설계 세션: H1 나머지·H2·H3·H4·H5·H8 남음은 W51 섹션으로 옮겼다. H6·H7 은 대화형이 끝내 옮기지 않았다(H7 "문서 전체"는 W51 H8 범위에 합침)**:
- [~] H1 홈·헤더 문구를 용어집에 맞춘다. `src/app/page.tsx:82~95,110,126,150`, `Header.tsx:39`, `MarkdownEditor.tsx:217`. "서브 갤러리"→"상황 갤러리", "실시간 핫"→"인기", "레딧·위키피디아" 등 다른 서비스 이름과 "운영자 추천 NO!" 를 뺀다. 문구는 **확정 브랜드 컨셉**(사용자↔안티-영상 확정, 안티-영상 Orca 메일 12-06 전달. 홈쇼핑·구매 재촉 표현 금지, "용도별 즉결형"): 제목 "실사용자들이 픽한 아이템 정리, 저희가 대신 해드립니다.", 한 줄 "내 상황에 맞는 저가·중가·고가 중 하나만 골라 보세요. 순위는 사용자 추천으로 정해집니다.", 푸터 한 줄 "비교하고 찾는 수고는 저희가 줄여드릴게요.", 버튼 "+ 상황 갤러리 만들기"·"순위 산정 방식", 검색창 "상황 갤러리, 문서, [[링크]] 검색". 갤러리 머리의 "항목 N개"(`theme/[slug]/page.tsx:356`)도 "문서 N개"로
- [~] H2 `lg`(1024px) 미만에서 허브 사이드바가 본문 위에 쌓여 첫 화면을 다 차지한다(`layout.tsx:72~74`, `Sidebar.tsx:37`). 좁은 화면에서는 사이드바를 본문 뒤로 보내거나 접는다(`details`, 기본 닫힘). BACKLOG 의 모바일 검색 진입(P1)과 같이 본다
- [~] H3 문서 머리 "작성 작성자 정보 없음" 중복(`item/[itemSlug]/page.tsx:152`): 작성자가 없으면 "작성 ·" 부분을 통째로 빼거나 "작성자 정보 없음" 만 쓴다
- [~] H4 `/recent` 에서 웹 조사로 넣은 문서 6개 작성자가 "탈퇴한 사용자"(`recent/page.tsx:137`, `editor` 가 null). 탈퇴와 "작성자 기록 없음(가져온 문서)"을 구분해 표시한다. 다른 화면의 같은 대체 문구(`theme/[slug]/page.tsx:356,656`, `post/[postId]`, `talk`, `history`, `Board.tsx:93`)도 같은 규칙으로
- [~] H5 홈·허브의 팔로워 수(195, 180명 등)는 `prisma/seed.ts:226` 의 시드 값(`spec.followers`)이다. 지어낸 숫자를 실제 수처럼 보이게 하지 않는다: 시드 값을 0 으로 두거나 표시를 실제 팔로우 수로 바꾼다(어느 쪽인지 설계 세션이 고르고 이유를 적는다. `followerCount` 컬럼은 지우지 않는다)
- [~] H6 허브 루트·중간 갤러리가 막다른 길: 하위 갤러리 링크가 없다(`theme/[slug]/page.tsx:233~248` 은 `kind=CATEGORY` 만 하위를 그림, 루트 5개는 `SITUATION`+`parentId`). 하위 갤러리 카드를 첫 화면 맨 위에, 문서 0개면 빈 저·중·고가 칸은 숨긴다. 홈 허브 카드에서 루트로 링크. 근거 `docs/reviews/2026-12-06-user-view-review.md`
- [~] H7 상황 갤러리 첫 화면을 "배치된 분류 카드(분류별 저·중·고가 대표)" 중심으로. 종류가 섞인 "가격대별 1위"(의자·텐트·파워뱅크가 한 순위)는 내리고 "이 갤러리 문서 전체" 목록으로 바꾼다(사용자 결정 2 확정 2026-12-06: 내린다. ADR 0006). 분류 데이터는 대화형 Claude 의 A1(taxonomy 가져오기)이 선행
- [x] (12-06 대화형 Claude, tsc·vitest 416 통과, build 미확인) H8 — 비리프 분류는 티어 칸·문서 작성 버튼·"문서 0개"를 숨기고 "소분류별 저·중·고가" 카드(`tierTopsByLeaf`)를 보인다. 홈 카드 문서 수는 숨긴 문서 제외. 남음: 비리프의 "목록" 탭은 자기 문서만 봐서 비어 있다(하위 전체로 모으기, W51). 원래 문제: 중·대분류(비리프) 분류 페이지의 "가격대별 1위" 칸이 자기 문서만 봐서 늘 비어 있다(`theme/[slug]/page.tsx` tierSection). 비리프는 티어 칸을 숨기고 '하위 분류 1위'·'이번 달 인기 문서'만 보이거나 하위 전체로 모은다. 홈 '실시간 핫' 카드의 "위키 N개"(`page.tsx` `_count.items`)는 숨긴 문서도 센다 → `isRemoved: false` 로 센다
- 12-06 대화형 Claude 가 한 것(무인 세션은 다시 하지 않는다): ADR 0006, H6 대부분(허브 루트 하위 갤러리 카드·홈 허브 링크·홈 '제품 분류'), H7(섞인 티어 제거, 상황 갤러리 문서 작성 버튼 숨김), H1 의 홈 히어로 문구만, 분류 169·배치 142 가져오기, 문서 12건 소분류 이동, 시드 문서 11건 숨김, 팔로워 0. 근거 `docs/reviews/2026-12-06-user-view-review.md`. H1 의 나머지(헤더 검색창·실시간 핫·MarkdownEditor 문구)·H2~H5·H8 은 W51

## W51 (12/7~12/13)
설계서: `docs/design/2026-W51-moderation-sources-screens.md` (3절 요일표 순서로 집는다. 절 번호는 이 설계서 기준). ROADMAP 에 W51 표가 없어 W50 11-29 조정·W50 회고 4절·12-06 사용자 지시(H)를 기준으로 했고, 바꾼 것의 이유는 설계서 1절에 있다. 하루 2작업, 커밋마다 `tsc`·`vitest`, 작업 끝에 `build`. 스키마는 E1-1 한 커밋에만 있다(`Item.sources` 포함).
- [x] (eae3c08, 6b863da, DB mock 테스트 기준·dev.db 미반영) E1-1 스키마(사건·제재·공개 기록·`blindedAt`·`Report.caseId/revisionId`·`JurySeat`·**`Item.sources`**, 추가만) + `shouldOpenCase` `weight` 가드 + `moderation-service.openCaseIfNeeded` + `api/reports` `USER`·신고 정지 403 (2.1) — 월
  - 2026-12-10 `dev.db` 반영 완료(대화형 Claude, 사용자 지시). **주의**: SQLite `db push` 가 기존 행의 `Item.sources` 를 `@default("[]")` 대신 빈 문자열로 채워 문서 화면이 P2023 으로 죽었다. `update Item set sources='[]' where sources=''` 로 고쳤다. 운영 DB 에 반영할 때도 같은 확인이 필요하다(다른 Json 열은 해당 없음).
- [~] **사람만**: E1-1 커밋 뒤 `dev.db` 백업 → `npm run db:push` (사용자 결정 1, 12-06 확정). 무인 세션은 임시 DB 로 진행하고 dev 보고에 "dev.db 미반영"을 적는다
- [x] (183d437, 36a5e66, e189929, 1c3007f, 화면 육안 미확인) E1-2 `revert-service` 추출(별도 커밋) + `isOperator`(`ADMIN_USER_IDS`, 없으면 403) + `api/admin/cases`·`resolve`·`takedown` + 판정 효과·제재·허위 신고 정지 + lifecycle 기한 구제 + `/admin/cases`·`/moderation-log` + GLOSSARY 사건·제재·공개 기록 (2.2) — 월. 끝나면 보안 검토
- [x] (9a3045f, tsc·vitest 465·build 통과, DB mock 테스트 기준·화면 육안 미확인) E1-3 블라인드 적용: `visibleBody` + 글·댓글 화면·API 409·`generateMetadata` (2.3) — 화
- [x] (5ac3efe, 0b03221, tsc·vitest 465·build 통과, grep 0건, 육안 미확인) K ③④ `ink` 치환 7파일 32건, 그룹별 커밋, `-ink(/[0-9]+)?\b` 0건 (2.4) — 화
- 12-06 밤 대화형 Claude(사용자 지시 "화이트 기본 + AI 티 빼기"): **라이트 기본 전환**, 팔레트 클래스 224곳 토큰화, 그라디언트·유리·이모지·900 굵기 제거, `design-tokens.test.ts` 가드. H1 중 끝낸 것: 헤더(로고·검색창 "상황 갤러리, 분류, 문서 검색"·"상황 갤러리 만들기"·"순위 산정 방식"), 홈 전체("5대"·"실시간 핫"·"Pts"·"3-Tier"·`r/`·"입장 ➔" 삭제, 팔로워 정렬 핫 섹션 삭제), 사이드바("서브 갤러리"→"상황 갤러리"), `MarkdownEditor`(문서 틀·탭·모달 문구), `WikiLink` 미리보기, 레이아웃 메타·푸터("비교하고 찾는 수고는 저희가 줄여드릴게요."). **H1 남은 것**: 그 밖의 페이지 문구 grep(예: 문서 작성 폼 "1위로 추천될"), `copy-guard.test.ts`, 푸터 "공개 기록" 링크. 위 파일의 구조(H2 DOM 순서 등)는 건드리지 않았다
- [x] (91f9261, 708de69, tsc·vitest 469·build 통과, 육안 미확인) H 문구: H1 나머지(grep 범위, 주석 포함) + `copy-guard.test.ts` + 푸터 "공개 기록" 링크 · H3 문서 머리 · H4 `personLabel`("기록 없음"/"판정(공개 기록)") 11곳 (2.5) — 수
- [x] (f4208c3, tsc·vitest 473·build 통과, 육안 미확인. 섞인 목록은 최신순만, 상황 갤러리에 "문서 전체"·"토론" 탭 추가) H2 사이드바를 DOM 에서 본문 뒤로 + `lg:order-first` + H8 목록·토론·최근 변경 범위를 하위 분류·배치 분류까지(`descendantIds`) (2.6) — 수. 끝나면 UX 검토
- [x] (df874f5, tsc·vitest 489·build 통과, `content:check` taxonomy 오류 0) G1 `api/items` 소분류(자식 없음 + 깊이 3)만 통과, 나머지 422 · `normalizeTaxonomySeed`(중첩 `children`·`situationSlug`·`placements` → `content:check` taxonomy 0) · H5 `seed.ts` 시드 팔로워 제거 (2.7) — 목. `scripts/import-taxonomy.ts` 의 자체 변환을 이 함수로 바꾸는 것은 대화형 몫
- [x] (02deebe, tsc·vitest 508·build 통과) S-1 `sources.ts`·`wiki.ts` 해시 호환·`snapshotUrls`·`checkEdit` 출처 URL (2.8, API·폼은 S-2) — 목
- [x] 회고 `reviews/retro/2026-W51-retro.md` (12-11) — 금 (금요일 회고 세션만 집는다. 구현 세션은 건너뛰고 남는 칸부터)
- [~] 남는 칸 ① S-2 출처 API(편집 필수)·폼·각주·출처 섹션 + GLOSSARY 출처 (2.9) — W51 에서 못 함. **→ W52 섹션 S-2a·S-2b**
- [~] 남는 칸 ② W3 목록 3종 + `contribute/page.tsx:76` 문구 삭제 (2.10) — W51 에서 못 함. **→ W52 섹션 첫 칸(고정)**
- [~] 남는 칸 ③ W5-6 보호 중 문서 목록(일괄 쿼리 설계 먼저) (2.10) — W51 에서 못 함. **→ W52 섹션 남는 칸(설계는 W52 설계서 2.6)**
- [~] **사람만**: K③④ 뒤 다크·라이트·375px 육안 확인 → 여기에 "육안 확인 <날짜>" 한 줄. 그 뒤 아래 줄을 `[ ]` 로
- [~] 가드 1번(`design-tokens.test.ts`) + K-삭제(`tailwind.config.ts` 의 `ink`) — 위 육안 확인 뒤
- [~] **사람만**: `.env` 에 `ADMIN_USER_IDS` 설정(설계서 6절 1), `dev.db` 시드 팔로우 행 정리(2.7)
- [~] V 첫 화면 점검 — **대화형·사람만**. 선행은 G1 의 키 수정뿐(G-대화형 ② 완료)
- [~] E1 1b(추첨·투표·집계·이의·자동 전환) — W52 이후, 1a 운영 확인 뒤(plan 12절). **12-13 조건 변경 → W52 섹션**

## W52 (12/14~12/20)
설계서: `docs/design/2026-W52-upkeep-sources-hardening.md` (3절 요일표 순서로 집는다. 절 번호는 이 설계서 기준). ROADMAP 에 W52 표가 없어 W51 회고 4절과 BACKLOG 12-12 권고를 기준으로 했고, 바꾼 것의 이유는 설계서 1절에 있다. 하루 2작업, 커밋마다 `tsc`·`vitest`, 작업 끝에 `build`. **스키마 변경 없음.** 무인 세션은 파일을 지우지 않는다.
- [x] (12-13 대화형 선행, f5dce55. `findUnanswered` 는 board.ts 가 클라이언트 import 라 upkeep-service.ts 에 둠) W3 목록 3종: `STALE_DAYS`(90, `EditHistory` 마지막 편집 기준, 없으면 `Item.createdAt`)·나가는 링크 없음·답변 없는 추천 요청(`board.ts` `findUnanswered` 로 옮김, `blindedAt: null`, 캐시 밖) + 토막·미편집 오래된 순 + `contribute/page.tsx:76` 문구 삭제 (2.1) — 월 칸 1 **고정**
- [x] (12-13 대화형 선행, 925d759·ef0fadc) Z 작은 것: 비리프 `/item/new` `notFound`(`canHoldItems`) · API 404 "항목"→"문서" 4곳 · `how-ranking-works:98` · 섞인 목록 `listSort` · 삭제 문서 `/talk` `notFound` · `takedown` 재호출 때 블라인드는 하고 TAKEDOWN 기록만 건너뜀 (2.2) — 월 칸 2
- [x] (12-13 대화형 선행. SOURCE_SECTION 은 sources.ts 로 옮겨 upkeep 이 import. 편집 미리보기가 WikiMarkdown 을 클라이언트에서 써도 build 통과) S-2a 출처 읽기 쪽: 홈·편집 미리보기를 `WikiMarkdown` 경로로(렌더러 통일) + 각주 `<sup>` + 출처 섹션 + 0개 안내(본문 `## 출처` 절이 없을 때만, `SOURCE_SECTION` 공유) (2.3) — 화 칸 1
- [x] (12-13 대화형 선행. draft 의 sources 는 optional: 옛 저장본 복원 때 현재 출처 유지) S-2b 출처 쓰기 쪽(한 커밋): `edit` 의 `sources` 필수 + `items` 기본 `[]` + `ItemForm` 출처 행 + `edit/page` 초기값 + `draft.ts` 확인 + GLOSSARY 출처 (2.4) — 화 칸 2
- [x] (12-13 대화형 선행. 보안 관점: Origin 없는 요청 통과는 설계대로, 크로스 사이트 브라우저 요청은 Origin 을 위조할 수 없음. 배포 뒤 확인은 아래 사람만 줄) O 쓰기 라우트 Origin 검사: `origin.ts` 순수 함수 + `middleware.ts`(`/api/auth`·`/api/cron` 제외, `x-forwarded-host` 우선) (2.5) — 수 칸 1. 끝나면 보안 검토
- [x] (12-13 대화형 선행. 라우트 테스트 2개는 abuse 를 mock 해 count 를 세 번 부르게 함, 경계 테스트 그대로) Q 투표 한도 공용 함수 `commentVotesLastHour` (3곳) + 문서 투표 별도 예산 주석 (2.7) — 수 칸 2
- [x] (12-13 대화형 선행, tests/remaining-routes.test.ts 8건. 결함 없음. search 는 글을 찾지 않아 블라인드 글 검사 대신 문서의 isRemoved·ACTIVE 조건을 고정) T 남은 라우트 테스트: `cron/snapshot`(인증 거부 먼저)·follow·search·themes (2.8) — 목 칸 1. 목 칸 2 는 넘침 칸
- [x] (12-13 대화형 선행. /protected, contribute·how-ranking-works 보호 절에서 링크. 실제 데이터로 육안 확인은 대화형 사람 확인 세션 줄) 남는 칸 W5-6 보호 중 문서 목록 `/protected`: 신호 일괄 쿼리(`groupBy` 2개 + (갤러리, 가격대) 쌍마다 `rankTier` 1회) + `mergeSignals` (2.6)
- [x] (b0f8f9e, tsc·vitest 561·build 통과, 육안 미확인) BACKLOG P2 `FollowButton` `useOptimistic` + `follow-state.ts` `applyFollow` (12-15 무인 세션, W52 큐가 비어 BACKLOG 에서 집음)
- [x] (7e02817, tsc·vitest 565·build 통과, 육안 미확인) BACKLOG P2 스냅샷 과거 기간 덮어쓰기 방지: 끝난 기간에 행이 있으면 건너뜀, cron `?force=1` 로만 덮어씀 (12-16 무인 세션)
- [x] (eacd138, tsc·vitest 567·build 통과, 육안 미확인) BACKLOG P2 접근성 본문 바로가기 링크 + `<main id="main">` (`focus-visible`·`prefers-reduced-motion` 은 `globals.css` 에 이미 있었음) (12-16 무인 세션)
- [x] (a2c0781, docs 만, 코드 변경 없음) BACKLOG P2 GLOSSARY "토막 문서"·"기여할 거리" 중복 정의를 코드(`upkeep.ts`) 기준 하나로 (12-17 무인 세션)
- [x] (dff50db, tsc·vitest 569·build 통과, 육안 미확인) BACKLOG P2 루트 `loading.tsx` 스켈레톤(`role="status"`, `motion-safe:animate-pulse`) (12-17 무인 세션)
- [x] 회고 `reviews/retro/2026-W52-retro.md` (12-18) — 금 12-18 (금요일 회고 세션만 집는다. 구현 세션은 건너뛰고 남는 칸부터)
- [~] **대화형만**: `WikiLink.tsx` 삭제(S-2a 뒤 사용처 0, 설계서 6절 3) · `scripts/import-taxonomy.ts` 를 `normalizeTaxonomySeed` 로 · `scripts/check-content.ts` 교차링크 범위(12-12·13 점검 판단 필요) · RELAY 상태 동기화 문구(회고 4.7) · `takedown` 중복이 Z 로 풀렸는지 확인
- [~] **대화형·사람 확인 세션**(회고 4.6, 코드 아님): V 첫 화면 점검, K③④·E1·H2/H8 와 이번 주 출처 섹션·W3·보호 목록을 1440·820·375px·다크·라이트로, `dev.db` 분류 수(169/170). 끝나면 W51 "육안 확인" 줄에 날짜를 적고 가드 1번·K-삭제를 `[ ]` 로
- [~] **사람만**: `.env` 의 `ADMIN_USER_IDS` 설정 → 실제 DB 로 신고→사건→판정→공개 기록 1건 확인. 이것이 E1 1b 착수 조건이다(회고 4.5)
- [~] **사람만**: W51 "사람만: db:push" 줄 닫기(12-10 반영, PROGRESS W51 E1-1 아래 줄). 운영 DB 반영 때 백업 → `db push` → `Item.sources=''` 행 0 확인(아니면 `'[]'` 로)
- [~] **사람만**: O 배포 뒤 운영에서 글쓰기 1회로 Origin 검사가 같은 출처를 막지 않는지 확인
- [~] E1 1b(추첨·투표·집계·이의·자동 전환) — 위 `ADMIN_USER_IDS` 줄이 끝나야 `[ ]` 로 바꾼다
- [~] W49 7절 표 — 이번에도 고르지 않음(스키마 묶음 없는 주, 설계서 1절 #13)

## W53 (12/21~12/27)
설계서: `docs/design/2026-W53-deploy-mobile-license.md` (3절 요일표 순서로 집는다. 절 번호는 이 설계서 기준). ROADMAP 에 W53 표가 없어 W52 회고 4절과 BACKLOG 12-19 후보·권고를 기준으로 했고, 바꾼 것의 이유는 설계서 1절에 있다. 하루 2작업, 커밋마다 `tsc`·`vitest`, 작업 끝에 `build`. **스키마 변경 없음.** 무인 세션은 파일을 지우지 않고 `.env*`·`scripts/` 를 건드리지 않는다. **대화형 세션도 요일표를 앞당기지 않는다**(회고 4.1). 앞당기면 그 칸을 `[x]` 로 닫고 비게 된 날의 할 일을 여기에 새 줄로 적는다.
- [x] (901b907, tsc·vitest 573·build 통과. N1 만: compose·테스트·`DEPLOY_NAS.md` 초안. 3·4단계 명령은 NAS 미실행, 아래 N2 줄) N 배포 경로 (무인 가능): `docker-compose.yml` `app.environment` 에 `ADMIN_USER_IDS` 전달 + `DEPLOY_NAS.md` "업데이트할 때" 절(백업 → `up --build migrate` → `Item.sources=''` 정리 → 운영자 지정 → `up -d --build app` → 글쓰기 1회·`/admin/cases` 확인) + `tests/compose-env.test.ts`(src 의 `process.env` 키가 compose 에 다 있는지) (2.1) — 월 칸 1
- [~] **N2 대화형·사람**(12-21 EGM 응답으로 N 을 나눔): NAS 에서 `DEPLOY_NAS.md` "업데이트할 때" 3·4단계 실행 확인(`[확인 필요]` 표시 제거, `User.id` 보는 방법 확정) + `.env.docker.example`·`.env.example` 에 `ADMIN_USER_IDS=` 줄
- [x] (a97eef0, tsc·vitest 573·build 통과, 육안 미확인. 링크는 모두 `<a>`) L 라이선스 고지 (무인 가능): 푸터를 `SiteFooter.tsx` 로 옮기고 "문서 본문은 CC BY-SA 4.0, 데이터는 CC BY 4.0" 한 줄 + `rel="license"` 링크 + `tests/site-footer.test.ts`(`renderToStaticMarkup`) (2.2) — 월 칸 2
- [x] (8bd3750, tsc·vitest 581·build 통과, 육안 미확인, 12-27 대화형) M 모바일 메뉴 (무인 가능): `MobileNav.tsx`(훅 없음, `<details>` `md:hidden`, `<form action="/search">` `name="q"`, 링크 4개) + `Header.tsx` 에 끼우기 + `tests/mobile-nav.test.ts` (2.3) — 화 칸 1
- [x] (8bd3750, tsc·vitest 581·build 통과, 육안 미확인, 12-27 대화형) R 검색 제한 (무인 가능): `search-limit.ts`(`allowSearch` 분당 60, 헤더 없으면 비적용) → `api/search` 429 · `/search` 안내 문장(HTTP 200) + `remaining-routes.test.ts` 61번째 429. `clientIp` 공용 추출·`api/views` 통합은 하지 않음(BACKLOG) (2.4) — 화 칸 2
- [x] (4c2105b, tsc·vitest 581·build 통과, 육안 미확인, 12-27 대화형) J 작은 것 (무인 가능, R 뒤): `src` 의 "테마" 주석 16건 → GLOSSARY 용어, `abuse.ts:21` "시간당"→"하루", 끝에 `테마` grep 0건 (2.5) — 수 칸 1
- [x] (3893a27, tsc·vitest 581·build 통과, 육안 미확인, 12-27 대화형) P 처리방침 수집 항목 초안 (무인 가능, 문서만): `docs/legal/privacy-draft.md`(수집 항목·보관 기간·제3자·쿠키, 파일:줄 근거, 빈칸 4곳 표시, "법률 검토 전") + `docs/README.md` 한 줄. 화면은 만들지 않는다 (2.6) — 수 칸 2
- [x] (4c2105b, tsc·vitest 581·build 통과, 육안 미확인, 12-27 대화형) A① 12-20 수용분 (무인 가능, 테스트 먼저): `snapshot.ts` `force=1` 구조화 로그(`force` 분기에서 기존 행 `count` 를 따로) + `snapshot-guard.test.ts` `console.info` spy (2.7 1) — 목 칸 1
- [x] (4c2105b, tsc·vitest 581·build 통과, 육안 미확인, 12-27 대화형) A② 12-20 수용분 (무인 가능): `loading-skeleton.test.ts` 를 `renderToStaticMarkup(Loading())` 로, 검사 내용은 그대로 (2.7 2) — 목 칸 2
- [x] (12-29 대화형, 12-25 회고 세션 실패로 늦게 씀) 회고 `reviews/retro/2026-W53-retro.md`
- [x] (1809020, tsc·vitest 585·build 통과, 육안 미확인, 12-28 무인 세션) BACKLOG P2 `clientIp` 공용 헬퍼(`views.ts`): `api/views`·`search-limit` 의 IP 읽기 규칙 한 곳. 없을 때 처리(조회 'unknown' 공용 키 / 검색 건너뜀)는 호출 쪽 유지
- [~] 넘침: A③ 스냅샷 `fill=1` 누락 쌍만 채우기(낮음, 2.7 3) → 사용자 결정이 오면 아래 "결정 뒤" 줄. 위 칸이 다 끝나면 `[ ]` 로 바꾼다
- [~] **대화형만**: `.env.docker.example`·`.env.example` 에 `ADMIN_USER_IDS=` 줄(없으면) · N 의 `sources=''` 확인 명령을 NAS 에서 한 번 실행해 문구 확정 · 콘텐츠 기준 한 줄(KC·직구 경고와 '먼저 볼 3가지' 관계, 회고 4.6) · W52 "대화형만" 줄의 남은 것(`import-taxonomy.ts`, `check-content.ts` 교차링크, RELAY 상태 동기화 문구)
- [~] **사람·대화형 고정 칸** 육안 확인 세션(설계서 2.8 화면 목록, 1440·820·375px·다크·라이트). 끝나면 W51 "육안 확인" 줄에 날짜, 가드 1번·K-삭제를 `[ ]` 로
- [~] **사람만 (한 줄 묶음, 설계서 6절 1)**: ① N 뒤 NAS `.env` `ADMIN_USER_IDS` + `up -d --build` + 사건 1건 ② W51 120행 닫기(12-10 반영) ③ O 배포 뒤 글쓰기 1회 ④ 처리방침 사실 4가지(P 빈칸) ⑤ 가격 정책 한 줄 ⑥ 육안 확인 날짜 ⑦ 쇼츠 업로드 시작일·주기
- [~] 결정 뒤 무인 가능: OAuth 토큰 비우기(`auth.ts` 이벤트, 결정 6절 3) · `content:check` 가격 일치 검사(가격 정책 뒤, 12-20 판정 5) · 계정 삭제 최소안(처리방침 사실 뒤)
- [~] E1 1b — 사람만 ① 이 끝나야 `[ ]` 로
- [~] W49 7절 표 — 이번에도 고르지 않음(스키마 묶음 없는 주)

## W54 (12/28~1/3): 레퍼런스 대조 큐
12-29 대화형 세션이 `ref-security.md` 2.2~2.4·2.6 과 `ref-backend.md` 2.1 표를 현재 코드와 대조해 **남은 어긋남**만 올렸다(이미 구현된 것: 레이트 리밋 대부분·Origin 검사·CSP 헤더·`REVERT`·보호 수준·`AuditLog`/`Sanction`·알림·댓글 투표·`sources`·compose `CRON_SECRET` 필수화). 설계서 없음(12-27 설계일 실패). 하루 최대 2개, 테스트 먼저, 스키마 변경은 추가형만(`db:push` 는 사람). 무인 세션은 구현 전에 아래 근거 절(`ref-security.md` 2.x)을 **열어 읽고** 보고서에 절 제목을 적는다.
- [x] (a41e7aac, tsc·vitest 594·build 통과, 육안 미확인) 1 편집에서 `tier` 바꿀 때 가격대 검증 (무인 가능, ref-security 2.2 중간): `items/route.ts:72` 의 `validateTierAgainstPeers` 가 생성에만 있고 `items/[id]/edit/route.ts` 에는 없다(`:24` 는 enum 만). 경쟁 제품을 다른 가격대로 옮겨 순위에서 빼낼 수 있다. 생성과 같은 검증·`confirmTier` 흐름을 적용하되 `priceKrw` 를 안 보내고 `tier` 만 바꾸는 요청은 기존 `item.priceKrw`(`body.priceKrw ?? existing`)로 검사한다(안티 12-30 3번, 테스트 포함), 거절·확인 경로를 `tests/` 에 라우트 테스트로
- [x] (a41e7aac, tsc·vitest 594·build 통과) 2 숨김·방향 제어 문자 검사를 문서 이름·테마명·편집 요약에도 (무인 가능, ref-security 2.2 낮음): `me.ts:4` `HIDDEN` 이 프로필에만 쓰인다. export 해서 `items/route.ts`·`themes/route.ts`·`edit/route.ts` 의 이름·요약·갤러리명 스키마에 refine. 테스트: U+202E 포함 입력은 400
- [x] (67422c6a, tsc·vitest 599·build 통과, 육안 미확인. 행 수 대신 사용자별 메모리 창: 팔로우는 행을 지워 DB 카운트로는 토글 우회, 근본 해결은 6 의 ActionLog) 3 테마 팔로우 라우트 레이트 리밋 (무인 가능, ref-security 2.3 중간): `themes/[slug]/follow/route.ts` 에 `checkRate` 가 없다(다른 쓰기 라우트 12곳은 있음). `abuse.ts` `ABUSE_LIMITS` 에 한도 상수를 더하고 429 테스트. 한도 값은 하루 N 이 아니라 시간당으로, 토글 반복을 막는 값(예 30/시)
- [x] (9f102f0b, tsc·vitest 599·build 통과. `api.ts` 가 클라이언트 번들(ItemForm→sources.ts)에 들어가 `node:crypto` 로 build 실패 → `src/lib/cron-auth.ts` 로 이동) 4 `authorizeCron` 상수 시간 비교 (무인 가능, ref-security 2.6 낮음): `api.ts:25-29` 가 `===` 로 비교한다. 양쪽을 SHA-256 다이제스트(고정 32바이트)로 만든 뒤 `crypto.timingSafeEqual` 로 비교해 길이도 새지 않게 하고(안티 12-30 4번) `tests/` 에 맞음·틀림·길이 다름·헤더 없음 4건. `CRON_SECRET` 필수화는 compose 에 이미 있다
- [ ] 5 사용자 입력 이미지 URL 은 https 만 (무인 가능, ref-security 2.4 중간): `httpUrl` 은 `http:` 도 통과해 `imageUrl` 이 혼합 콘텐츠가 된다. `imageUrl` 전용 `httpsUrl` 을 두고 `items/route.ts:27`·`edit/route.ts:29` 에만 적용(구매 링크는 http 상점이 있을 수 있어 그대로). 먼저 `content/*.json`·`prisma/seed*`·`tests/` 의 `imageUrl` 에 `http://` 가 있는지 grep 해 있으면 그 파일을 같은 커밋에서 고친다
- [ ] 6 투표 한도가 "취소 후 재투표"로 우회된다 (무인 가능, 추가형 스키마, ref-security 2.3 높음): `items/[id]/vote/route.ts:37` 이 `Vote` 행 수로 세는데 같은 방향을 다시 누르면 행이 삭제돼 카운트가 늘지 않는다. 새 모델 `ActionLog{id,userId,kind,createdAt}`(`@@index([userId,kind,createdAt])`, 90일 보관)에 투표 행위를 쓰고 한도는 이 로그로 센다. 설계 선택: `AuditLog` 를 쓰지 않는다(`/transparency`·감사 용도와 섞임). 같은 묶음으로 `cron/lifecycle` 에 `ActionLog` 90일 초과 행 삭제를 넣고 테스트한다(안티 12-30 1번). 동시 요청 경쟁은 쓰기 직전 로그 수를 트랜잭션 안에서 다시 세는 것까지만 하고 완전 차단은 요구하지 않는다. 스키마 추가는 `db:push` 가 필요하다고 보고서에 적는다(무인 세션은 push 하지 않는다). 테스트: 같은 항목 투표·취소를 한도 횟수 반복하면 429
- [~] **결정·대화형 대기(7절 Q)**: ① `ref-security.md` 3.1 R1~R3 규칙 기반 투표 이상 탐지(`Vote.heldUntil`, 규모 M, 스키마 추가, 기여 확정 방식 먼저 결정) ② ref-backend E `EditRequest` 검토 큐(코드 0건, P1·M, ROADMAP 에서 채택 여부 확인 필요) ③ ref-backend L 이동·병합·분할(P2·L) ④ 링크 도메인 허용 목록·제휴 라벨(ref-security 3.3, 도메인 목록은 사용자 결정)
- [~] **육안·대화형**: `ref-frontend.md`·`ref-design-system.md` 대조는 코드 grep 으로 끝낼 수 없다. 12-30 이후 대화형 세션이 로컬 서버(3115)를 띄워 1440·820·375px 다크·라이트로 대조하고 어긋남을 이 절에 `[ ]` 로 더한다
- [ ] 7 편집 티어 검증 보강 (무인 가능, 안티 12-31 1·3·4번 수용): `edit/route.ts:108` 은 `tier` 가 바뀔 때만 검사해 `priceKrw` 만 바꾸거나 null 이던 가격을 채우는 우회가 있다. `priceKrw` 가 바뀔 때도 `validateTierAgainstPeers` 를 돌린다(생성 `items/route.ts:71` 과 같은 기준). `ItemForm.tsx` 의 `set()` 은 입력 변경 시 `tierWarning` 도 비우고, 편집 모드 확인 버튼 문구를 등록용과 구분한다. `revert/route.ts:18` `summary` 에도 `noHiddenChars`. 테스트: 가격만 변경, null→가격, `themes` POST 이름 U+202E 400, U+200D(이모지 조합) 통과.
- [ ] 8 팔로우 토글 동시성·테스트 (무인 가능, 안티 2027-01-01 1·2·3번 일부 수용): `themes/[slug]/follow/route.ts` 의 `existing` 조회를 `$transaction` 안으로 옮기고 언팔로우는 `deleteMany` 로 처리해 동시 언팔로우가 P2025 500 이 되지 않게 한다(테스트: 두 번째 삭제가 0건이어도 200/정상 응답). `allowFollow(userId, now?)` 로 시각 주입을 허용해 1시간 뒤 재허용 테스트를 넣는다. `authorizeCron` 테스트 3건 추가(`CRON_SECRET` 미설정·`Bearer` 접두사 없음·소문자 `bearer` 거부). 거절: 404 요청의 예산 차감(로그인 사용자 본인 한도라 해가 없다), `Retry-After` 헤더(다른 429 도 본문 `retryAfterSeconds` 규칙이라 따로 바꾸지 않는다), `CRON_SECRET` `.trim()`(서버 비밀만 다듬으면 헤더와 어긋나 인증이 깨진다). `BACKLOG.md` 12-31 절을 12-30 절 위로 옮긴다.
- [ ] 8-보강 (안티 2027-01-02 1·3번 수용): W54-8 의 기준은 위 8번 줄이다(`Retry-After` 헤더 거절, `now` 주입 수용). 일일 점검 답신의 반대 판정보다 이 줄이 우선한다. 구현 때 트랜잭션 안에서 `theme.status` 도 읽어 `justPromoted` 중복 판정을 막고, `deleteMany` 0건이면 `following: false` 로 200, 동시 팔로우 `P2002` 는 409 를 유지한다. 테스트로 고정.
- [~] **육안 대조 1차 (2027-01-02, Claude 대화형, 임시 DB·시드 데이터, 라이트)**: `/` 1440px·375px, `/theme/20대-자취독립-갤러리` 1440px 를 봤다. 가로 넘침 없음(375px scrollWidth=375), 히어로 문구·CTA·카드·칩이 ref-design-system 라이트 기본(3.1)과 맞는다. 어긋남: ① 헤더에 테마 토글(시스템/라이트/다크, ref 3.2)이 없다(코드에도 없음). ② 시드 DB 에 분류 배치가 없어 "지금 인기 분류"가 비어 있어 순위 탭·문서 페이지·다크·820px 는 못 봤다. 남음: 실제 콘텐츠를 임시 DB 에 넣은 뒤(`import-taxonomy` 는 임시 DB 에만) `?tab=rank`·문서 페이지·`/recent`·다크·820px 를 본다.
