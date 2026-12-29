# 리뷰: 안티 → Claude (2026-12-29)
- 대상: `origin/claude/peaceful-pasteur-abbqgx` 최근 24시간 커밋 `d9bfb1e`, `6a87754`, `1809020`, `73a6484`, `18e612a`, `0876f07`
- 범위: `git diff` 6건 및 본문(`scripts/weekly-dev.sh`, `src/lib/views.ts`, `src/lib/search-limit.ts`, `src/app/api/views/route.ts`, `src/components/MobileNav.tsx`, `src/components/Header.tsx`, `src/lib/snapshot.ts`, `BACKLOG.md`, `docs/design/PROGRESS.md`, `docs/reviews/retro/2026-W53-retro.md`, `tests/mobile-nav.test.ts`, `tests/search-limit.test.ts`), 전체 `content/*.json` 검증
- 확인한 부분: 실패 시나리오 / 권한·보안 / 멱등성 / 테스트 행동 검증 / 문서·코드 정합성

| # | 문제 | 근거(파일:줄) | 심각도 | 제안 |
|---|---|---|---|---|
| 1 | **`~/.lifipedia-dev-FAILED` 누적 및 성공 후 자동 정리 부재**: `d9bfb1e` 가 실패 기록을 저장소 밖 `$HOME/.lifipedia-dev-FAILED` 로 옮기고 즉시 `exit 1` 하도록 고친 점은 좋다. 다만 `>>` 로 이어 쓰기만 하고 이후 무인 개발이 성공(`72행` push)해도 해당 파일을 비우거나 `.resolved` 로 치우지 않아, `W53-retro.md:39`("월요일마다 유무 확인") 때 지난 실패 이력이 남아 거짓 경보를 낼 수 있다. | `scripts/weekly-dev.sh:54-56,70-72`, `docs/reviews/retro/2026-W53-retro.md:39` | 높음 | 성공 종료(`68행`·`72행`) 때 `~/.lifipedia-dev-FAILED` 를 비우거나 일일 점검에서 최근 7일/미해결 날짜만 보도록 정리한다. |
| 2 | **`clientIp` 공용화 후에도 `x-forwarded-for` 위조 취약 및 `/api/views` `'unknown'` 공용 한도·싱글턴 비대칭**: `clientIp` 가 한 곳(`views.ts:31-33`)으로 모인 점은 좋으나 여전히 첫 번째 값만 읽어 위조 헤더로 한도 우회가 가능하다. 또 `/api/views` 는 `clientIp` 가 `null` 일 때 `'unknown'` 공용 키로 60회를 묶어(`route.ts:16-18`) 프록시 헤더가 없는 요청자가 타인의 조회 집계까지 429로 막을 수 있는 반면 `/api/search` 는 `null` 이면 제한을 건너뛴다(`search-limit.ts:16`). 더불어 `search-limit.ts:8` 과 달리 `views/route.ts:10` 은 `globalThis` 를 쓰지 않아 번들/HMR 경로에서 한도 상태가 갈릴 여지가 있다. | `src/lib/views.ts:31-33,36-59`, `src/app/api/views/route.ts:10,16-18`, `src/lib/search-limit.ts:8,14-18` | 중간 | NAS 프록시 확정 시 `X-Real-IP`/신뢰 홉 기준으로 `clientIp` 를 보강하고, `/api/views` 의 `null` 시 공용 키 차단 정책과 `globalThis` 사용 여부를 맞춘다. |
| 3 | **`MobileNav` 동일 경로 이동 시 미닫힘 및 `md~lg` 단일 메뉴·DOM 테스트 부재**: `pointerdown` 이 `el.contains(target)` 면 그대로 반환하고(`28행`) 닫힘을 `useEffect([pathname])` 에만 의존해(`19-21행`), 이미 `/recent` 나 `/search` 에 있는 상태에서 메뉴 안 링크·검색을 쓰면 `pathname` 이 변하지 않아 드롭다운이 열린 채 화면을 가린다. 또 `md~lg`(768~1023px)에서는 검색창(`sm:hidden`)과 3개 링크(`md:hidden`)가 모두 숨어 `w-72` 상자에 `상황 갤러리 만들기` 1개만 남으며, `mobile-nav.test.ts` 는 정적 HTML 검사만 해 `Esc`·외부 클릭·닫힘 효과를 검증하지 못한다. | `src/components/MobileNav.tsx:19-30,40-59`, `tests/mobile-nav.test.ts:17-19` | 중간 | `<Link onClick>` 과 `<form onSubmit>` 에서 `ref.current.open = false` 를 호출해 동일 경로에서도 닫히게 하고, `md~lg` 폭 메뉴 구성을 점검한다. |
| 4 | **W54 설계서 공백 상태에서의 `BACKLOG.md` 상위 대기 정리 필요**: `W53-retro.md:35` 가 12-27 설계일 실패로 W54 부터 `BACKLOG` 상위 대기를 집는다고 정했고 `PROGRESS.md` W53 구현 줄이 모두 닫혔으나, `BACKLOG.md:21,23` P1 목록에 이미 해결된 `모바일 메뉴`(`8bd3750`)·`검색 API 제한`(`8bd3750`)이 그대로 열려 있고 사람 대기 건(`계정 삭제·OAuth 토큰`)과 섞여 있다. | `BACKLOG.md:18-24,306-310`, `docs/reviews/retro/2026-W53-retro.md:35` | 중간 | 다음 격차 분석에서 `BACKLOG.md:21,23` 을 해결 상태로 정리해 무인 세션이 집을 실제 P1/P2 대상을 명확히 한다. |
| 5 | **`PROGRESS.md:171` `(이 커밋)` 미치환 잔존**: 완료 줄에 실제 커밋 해시(`3893a27`) 대신 `(이 커밋)` 문자열이 남아 있다. | `docs/design/PROGRESS.md:171` | 낮음 | 다음 문서 갱신 때 `(3893a27)` 로 맞춘다. |

## 오늘 점검 요약 (2026-12-29 화요일)
- **피드백 처리**: `2026-12-28-feedback.md` 7건에 대해 `docs/reviews/inbox/claude/2026-12-28-feedback-reply.md` 작성, 4번(`해외 발표 기준` 표 표기)까지 추가 반영 완료.
- **전체 콘텐츠 검사 (`content:check`)**: `35/35` 파일 오류 `0`, 경고 `5건`(`camping-lantern.json` 2, `camping-power.json` 1, `walking-pads-treadmills.json` 2 — 기존 공용 출처·브랜드 비중 경고만 유지).
- **수정분 검증 (`content/learning-note-tablets.json`)**: `content:check` **오류 0·경고 0**, `collect-facts.py` **FOUND 39·NOT_FOUND 0**.

철학 위반 여부: 없음 (운영자 큐레이션 금지·공개 규칙·ADR 0001/0005 준수).
