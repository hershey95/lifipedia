# 오픈소스 리서치: 커뮤니티 기능 (2026-12-02)

범위: 투표·정렬(hot/best/Wilson), 트리 댓글, 신뢰 등급, 신고·제재, 알림, 스팸 방지. 우리 철학(운영자 큐레이션 없음, 신뢰도는 기여에서만, 재현 가능한 랭킹)과 `ROADMAP.md`·`PROGRESS.md`(W50, E0 완료·K 대기)를 먼저 읽었다. `docs/research/` 의 앞 두 파일(가격 11-18, 위키 11-25)과 겹치는 후보는 없다.

## 0. 먼저 볼 것
- **우리는 이미 Wilson·트리·개념글·배심 규칙이 있다**(`comments.ts`, `ranking.ts`, `jury-rules.ts`). 그래서 "새로 만들 것"보다 "빈 곳 메우기"만 골랐다.
- **Lemmy 의 `hot_rank` 는 `now()` 를 읽는다.** 같은 표·같은 글도 보는 시각마다 값이 달라서 재현 가능한 랭킹 원칙과 맞지 않는다. Lobsters 는 `now` 가 없는 식을 쓴다. → 아이디어 1
- **조사하지 못한 것**: 알림 설계(Discourse·Lobsters 의 알림 코드)와 Flarum·NodeBB·Forem 은 소스를 읽지 않았다(미확인). 스팸 방지는 Discourse `AutoSilence` 와 Lobsters 신고 자격만 읽었다.
- **방법의 한계**: 이번 세션 Bash 가 단순 명령 하나씩만 허용돼 `gh search repos` 로 넓게 찾지 않고 알려진 이름을 `gh repo view` 로 직접 조회했다.

## 1. 후보 표
2026-12-02 에 `gh repo view <저장소> --json ...` 로 확인한 값이다. LICENSE 는 API 값이고 `Other` 는 파일을 직접 읽어 판정했다.

| 저장소 | ★ | 라이선스 | 최근 push | 언어 | 읽은 것 |
|---|---|---|---|---|---|
| discourse/discourse | 48,147 | GPL-2.0 | 2026-12-02 | Ruby | `lib/trust_level.rb`, `lib/promotion.rb`, `app/models/trust_level3_requirements.rb`, `app/services/spam_rule/auto_silence.rb` |
| LemmyNet/lemmy | 14,697 | AGPL-3.0 | 2026-12-01 | Rust | `migrations/2023-10-23-184941_hot_rank_greatest_fix/up.sql` (이후 변경은 미확인) |
| lobsters/lobsters | 4,863 | API `Other` → `LICENSE` 파일은 BSD 3조항(저작권 고지 유지·이름 보증 금지) | 2026-12-01 | Ruby | `app/models/story.rb`, `comment.rb`, `user.rb` |
| flarum/framework | 6,774 | MIT | 2026-12-01 | PHP | 메타데이터만(미확인) |
| NodeBB/NodeBB | 15,256 | GPL-3.0 | 2026-12-01 | JavaScript | 메타데이터만(미확인) |
| forem/forem | 22,839 | AGPL-3.0 | 2026-12-01 | Ruby | 메타데이터만(미확인) |
| reddit-archive/reddit | 16,951 | API `Other`, 파일 미확인 | 2017-10-17 | Python | 읽지 않음. 8년 전 중단. 우리 `ranking.ts` 주석의 Wilson 출처가 같은 계열 |

## 2. 우리에게 적용할 아이디어

### 1) 게시판 글의 hot 정렬: `now` 없는 시간 가산식 (S)
- **무엇을**: 글 점수를 `부호 × log10(|표+1| + 댓글점수) + 작성시각/22시간` 으로 둔다. 최근 글일수록 값이 커서 순서가 시각에 따라 뒤집히지 않는다. 표가 10배면 글이 약 22시간 오래된 것과 같다.
- **보강 두 가지(Lobsters)**: 댓글 점수는 글의 표 수를 넘지 못하게 자른다(댓글만 많고 표가 적은 글 방지). 글쓴이 본인 댓글은 뺀다.
- **Lemmy 에서 가져올 교훈**: 점수가 음수일 때 바닥에 깔리지 않게 하고, 미래 시각 글은 점수 0 으로 처리해 시각 조작을 막는다(`up.sql` 주석).
- **출처**: https://github.com/lobsters/lobsters/blob/master/app/models/story.rb `calculated_hotness`(591~621행), `HOTNESS_WINDOW = 60*60*22`(265행). Lemmy 는 위 migration 파일.
- **어디에**: `src/lib/board.ts` 에 순수 함수 `hotScore({ score, commentPoints, createdAt })` 하나. 게시판 hot 정렬이 지금 어떻게 구현됐는지는 이번에 찾지 못했다(미확인; `feed.ts:38` 의 `hot` 은 `score desc` 이고 문서 점수는 표 시간 감쇠로 이미 시간을 반영한다). 문서(Item)에는 쓰지 않는다.
- **규모**: S (함수 + 테스트). 정렬 쿼리 연결은 별도.
- **철학 충돌**: 없음. 입력이 표·시각뿐이라 재현 가능하고 조회수는 안 쓴다(ADR 0001).

### 2) 신고 자격과 신고 가능 기간 (S)
- **무엇을**: 신고하려면 가입 기간뿐 아니라 기여 이력이 일정 이상이어야 한다. 게시판·토론 댓글은 작성 후 일정 기간 안에서만 신고 가능하다. 자기가 신고한 댓글의 하위에는 답글을 달 수 없다.
- **Lobsters 값**: 신규(가입 70일 미만)는 신고 불가, 댓글 신고는 karma 50 이상, 작성 14일 안·점수 −5 초과일 때만(`user.rb` `MIN_KARMA_TO_FLAG`·`NEW_USER_DAYS`·`can_flag?`, `comment.rb` `is_flaggable?`·`validate_commenter_hasnt_flagged_parent`). 신고 취소(me-too)로만 쌓인 신고는 검토 큐에서 뺀다(`mod_flagged` 스코프).
- **우리와 비교**: `jury-rules.ts` 는 가입 7일 + 신고자 3명 + 가중치 3.0 을 이미 요구한다(`shouldOpenCase`). Discourse `AutoSilence`(`should_autosilence?`)도 "서로 다른 신고자 수 + 점수 합" 두 조건이라 같은 구조다. 빠진 것은 **기여 자격**과 **기간 창**이다.
- **주의**: Lobsters 의 karma 는 저장된 카운터(`Keystore`)라 재현이 안 된다. 우리는 `ContributionEvent` 원장에서 파생해야 한다. 기간 창은 "AI 생성" 신고(오래된 문서도 대상)에는 쓰지 않는다.
- **출처**: 위 `user.rb`·`comment.rb`, https://github.com/discourse/discourse/blob/main/app/services/spam_rule/auto_silence.rb
- **어디에**: `src/lib/jury-rules.ts` 에 `canReport({ contributionCount, accountAgeDays, targetAgeDays, targetKind })`. `api/reports/route.ts` 가 부른다(현재 이 라우트에는 가입 기간 검사가 없다. grep 으로 확인).
- **규모**: S
- **철학 충돌**: 약함. 신뢰를 기여에서만 얻는 방향과 같지만, 신규가 못 하는 게 늘어난다. 임계값은 사용자 결정으로 두는 것이 맞다.

### 3) 배지 강등에 완충(히스테리시스)과 "서로 다른 문서·날" 조건 (S)
- **무엇을**: 승급 기준은 그대로 두되, 한 번 얻은 배지는 기준의 90% 아래로 내려가야 잃게 한다. 상위 배지(CURATOR·STEWARD)는 기여 수 외에 서로 다른 문서 수·서로 다른 날 수 하한을 둔다. 규칙은 코드 상수로만 바꾼다.
- **Discourse 근거**: TL3 는 `LOW_WATER_MARK = 0.9` 로 잃는 선을 낮추고(`requirements_lost?`), 받은 좋아요는 **서로 다른 사람 ≥ ceil(n/4)**·**서로 다른 날 ≥ ceil(n/3)** 을 요구한다(`num_likes_received_users`·`_days`). 페널티는 6개월이 지나면 세지 않는다(`FORGIVENESS_PERIOD`). 한 사람이 몰아서 올리는 것을 막는 장치다.
- **우리 상태**: `trust.ts` 의 `badgeFor` 는 기여 수만 본다. W43-3 규칙(문서당 하루 2건, 되돌려진 편집 제외)으로 수가 줄 수 있어서 경계에서 배지가 오르내릴 수 있다(코드 읽기로 추정, 재현은 안 함).
- **출처**: https://github.com/discourse/discourse/blob/main/app/models/trust_level3_requirements.rb , `lib/promotion.rb`(`can_downgrade_trust_level?`)
- **어디에**: `src/lib/trust.ts` `badgeFor`(현재 상태를 받는 오버로드) + `contribution-rules.ts`.
- **규모**: S. 배지는 투표 가중치(`voteWeightFor`)와 별개라서 랭킹 재현성에는 영향이 없다. 가중치는 투표 시점에 고정된다.
- **철학 충돌**: 없음. Discourse 의 수동 등급 고정(`manual_locked_trust_level`)과 그룹 부여는 가져오지 않는다.

### 4) 댓글 점수를 처음에는 숨기기 (S)
- **무엇을**: 작성 36시간이 안 됐고 점수가 −2~4 사이인 댓글은 점수를 보이지 않는다. 내가 신고한 댓글의 점수도 내게 숨긴다. 점수를 두고 벌이는 토론과 보복성 신고를 줄인다.
- **출처**: https://github.com/lobsters/lobsters/blob/master/app/models/comment.rb `show_score_to_user?`, `SCORE_RANGE_TO_HIDE`
- **어디에**: `src/lib/comments.ts` 에 `shouldShowScore({ createdAt, score, viewerFlagged, now })`. 화면은 `VoteButtons`·`BoardVoteButtons`.
- **주의**: 정렬(`bestScore`)은 숨긴 값도 그대로 쓴다. 숨기는 것은 표시뿐이다. `isConcept` 와 `useOptimistic` 낙관적 표시가 어긋나지 않는지 확인이 필요하다(미확인).
- **규모**: S
- **철학 충돌**: 약함. "랭킹 계산 공개"는 `how-ranking-works` 가 이미 하고 있고 이건 개별 숫자만 늦춘다.

### 5) 과열된 답글 줄에 속도 제한 (S~M)
- **무엇을**: 같은 줄(스레드)에서 연속 답글 간격을 `2분 + 신고 수 + 내 신고 수(분)` 으로 둔다. 신고가 쌓인 줄이 자동으로 식는다. 운영자가 개입하지 않는다.
- **출처**: https://github.com/lobsters/lobsters/blob/master/app/models/comment.rb `breaks_speed_limit?`. 같은 파일의 `MAX_DEPTH = 18` 은 "깊은 줄은 대개 말다툼"이라는 이유로 둔다(우리는 8, `COMMENT_RULES.MAX_DEPTH`).
- **어디에**: 순수 함수는 `src/lib/comments.ts`(입력: 신고 수, 최근 내 댓글 시각, `now`), 연결은 토론·게시판 댓글 생성 라우트의 레이트 리밋(`abuse.ts` `COMMENTS_PER_HOUR`) 옆.
- **규모**: 함수 S, 두 라우트 연결·메시지 M. 신고 데이터가 댓글 단위로 모이는지 확인이 먼저다(미확인).
- **철학 충돌**: 없음. 입력이 신고 수·시각이라 재현 가능하다.

## 3. 채택하지 않을 것과 이유
- **Discourse 의 신뢰 등급 입력(읽은 시간·방문 일수·본 글 수)**: 조회·체류를 신뢰로 바꾸는 것이라 ADR 0001(조회수는 점수에 안 넣는다)과 부딪친다.
- **Discourse 의 `manual_locked_trust_level`·그룹 부여·스태프 등급**: 운영자가 올려 주는 신뢰다. "신뢰도는 기여에서만"에 어긋난다.
- **Lobsters 의 초대 트리**(`invited_by_user`, 70일 신규·140일 멘토 기간): 신뢰가 기여가 아니라 초대에서 시작된다. 가입이 개방이어서 맞지 않는다.
- **Lobsters 의 moderator·hat·모더레이터 삭제(`delete_by_moderator`)**: 운영자 큐레이션이다. 우리는 무작위 배심(ADR 0004)이 대신한다.
- **Lobsters 의 `karma` 카운터**: 저장 카운터라 과거 시점을 다시 계산할 수 없다. 우리 `ContributionEvent` 원장으로 대신한다.
- **Lemmy 의 `hot_rank`(`now()` 의존)·주기 재계산 컬럼**: 재현성 문제(0절). 일정 시각에 갱신되는 저장 컬럼도 들이지 않는다.
- **Lobsters 의 Wilson z=1.2816(80%)**: 우리는 z=1.96(95%)이고 `how-ranking-works` 에 공개돼 있다. 바꿀 근거가 이번 조사에 없다.
- **알림 설계·Flarum·NodeBB·Forem**: 이번에 읽지 않았다(미확인). 채택·비채택 모두 판단하지 않는다.

## 4. 라이선스 판단
| 저장소 | 규칙 | 이번 사용 |
|---|---|---|
| Discourse (GPL-2.0) | **코드 복사 금지.** 설계 아이디어만 참고 | 아이디어 2·3. 승급·강등 구조와 임계 개념만 보고 우리 규칙으로 다시 썼다 |
| Lemmy (AGPL-3.0) | **코드 복사 금지.** 설계 아이디어만 참고 | 아이디어 1 의 음수·미래 시각 처리 개념만 |
| NodeBB (GPL-3.0), Forem (AGPL-3.0) | **코드 복사 금지** | 읽지 않음 |
| Lobsters (BSD 3조항, `LICENSE` 파일 확인) | **코드 참조 가능.** 복사·번역 시 저작권 고지와 조건 유지, 이름을 보증에 쓰지 않는다 | 아이디어 1·2·4·5. 식과 상수는 짧아서 새로 쓰는 쪽을 권한다. 그대로 옮기면 NOTICE 를 둔다 |
| Flarum (MIT) | 코드 참조 가능 | 읽지 않음 |
| reddit-archive (`Other`) | 파일 미확인. **참조하지 않는다** | 읽지 않음 |

Lobsters 가 인용한 Evan Miller 의 Wilson 식은 공개 수학이고 우리 `wilsonLowerBound` 가 이미 구현했다. Ruby 코드를 TypeScript 로 옮기는 것도 번역물이므로 위 BSD 조건이 따라온다.
