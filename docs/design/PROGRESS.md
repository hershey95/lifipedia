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
- [~] G-대화형 **대화형 Claude 만**(`scripts/` 수정): ① `collect-facts.py` `KeyError: 'items'`(`taxonomy.json` 건너뛰기) ② 시드 import·재배치 래퍼 ③ `taxonomy.json` 키 변환 ④ 무인 Bash 허용 상태 한 줄 기록. 무인 세션은 집지 않는다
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
- [~] E 기여 보상 1a: 운영자 판정·블라인드·제재 (`plan-reward-jury.md` 12절) — 스키마 추가. 코드·테스트는 임시 DB 로 할 수 있고, `dev.db` 반영(`db:push`)만 사람. **= E1, W51 첫 칸**(설계서 2.9). 사용자 결정 1 확정(2026-12-06): **E1 구현 커밋 직후 사람이 `db:push`**. 무인 세션은 스키마·코드·테스트를 임시 DB 로 끝내고 보고서 '사용자 결정 필요'에 "db:push 대기"를 적는다(직접 반영 금지). W50 남는 칸에서는 집지 않으므로 `[~]` 로 둔다. W51 설계 세션이 `[ ]` 로 되돌린다
- [~] V 첫 화면 점검 — **대화형·사람만**. G-대화형 ②③ 선행, 기준 DB 는 이 워크트리 `.env` 의 DB (2.10)
- [~] W3 목록 3종(90일 미편집·답변 없는 추천 요청·나가는 링크 없음) — W51 (2.9, 설계가 없어 W50 에서 집지 않는다)
- [x] F 분류 갤러리 기본 화면 티어별 1위만 (2026-11-27 사용자 확인, tsc·vitest 361·build 통과, 화면 육안 확인 안 함)

- 11-27 메모: `inbox/claude/2026-11-23-owner-decisions-handoff.md` 의 자동 숨김안·라이선스 확정안은 구현 근거가 아니다(`inbox/gemini/2026-11-27-content-review.md` 5항)
- 12-02 갱신: 라이선스(본문 CC BY-SA 4.0, 데이터 CC BY 4.0)는 사용자가 승인을 확인했다. 화면·약관 고지는 아직 안 했다. 자동 숨김안은 여전히 근거가 아니다.
- 12-02: `collect-facts.py` 는 dcinside 를 요청하지 않는다(`SKIP_ROBOTS`). 그 인용은 사람이 확인한다.
- 12-02 확인: `dev.db` 갤러리 19개가 모두 상황 갤러리이고 문서 17개(4개 갤러리)가 거기에 속한다. 분류 갤러리 0개. 
- 12-02 사용자 결정(ADR 0005): 상황 갤러리도 문서를 가진다. `api/items` 는 막지 않고 문서도 옮기지 않는다(11-30 보고 결정 1, 12-01 점검 결정 3 종결). 보상 2단계 전에 상황 갤러리 기여의 분배 규칙을 정한다.

11-22 에 W49 에서 확정 이월한 것:
- [~] S 출처 구조 (W47 5절) — 스키마 추가(`dev.db` 반영은 사람). **W51, L 뒤**(설계서 2.9). W51 설계 세션이 `[ ]` 로 되돌린다
- [~] K `ink` 치환 105곳 + 가드 1번 → D 삭제 (W47 6절) — 파일 그룹별 커밋. W50 은 위 "K 그룹 ①"·"②"만, 나머지는 W51. 여기서 D 는 `ink` 삭제다(W50 D 와 다름, 설계서는 K-삭제라 부른다)
- [~] W49 W5 중 못 한 것, W49 설계서 7절 표 — W5-6 보호 중 문서 목록은 W51(일괄 쿼리 설계 선행). 7절 표는 W51 설계 세션이 고른다
