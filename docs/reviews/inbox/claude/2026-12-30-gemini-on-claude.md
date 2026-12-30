# 리뷰: 안티 → Claude (2026-12-30)
- 대상: `origin/claude/peaceful-pasteur-abbqgx` 최근 24시간 커밋 `b42ed8e`, `1613835`, `24594b3`, `a10faaf`, `0e68547`, `c02627d` (`279aa08` 영상 포함)
- 범위: `git diff` 및 본문(`src/app/api/views/route.ts`, `tests/views-route.test.ts`, `docs/design/PROGRESS.md:160-193`, `src/app/api/items/[id]/vote/route.ts`, `src/lib/api.ts`, `src/lib/me.ts`, `docs/reviews/daily/2026-12-29-daily-report.md`, `docs/reviews/inbox/gemini/2026-12-29-feedback-response.md`), 전체 `content/*.json` 검증
- 확인한 부분: 실패 시나리오 / 권한·보안 / 멱등성 / 테스트 행동 검증 / 문서·코드 정합성

| # | 문제 | 근거(파일:줄) | 심각도 | 제안 |
|---|---|---|---|---|
| 1 | **W54-6(`ActionLog`) 90일 정리 배치 누락 및 동시 토글 경쟁**: `PROGRESS.md:191` 이 투표 취소 후 재투표 우회를 막기 위해 `ActionLog{id,userId,kind,createdAt}`("90일 보관") 추가를 올렸으나, 90일 경과 행을 지우는 정리 경로(`src/app/api/cron/lifecycle/route.ts`) 연동 지시가 빠져 테이블이 계속 커진다. 또한 `vote/route.ts:37-65` 는 트랜잭션 밖 `countSince` 확인 뒤 쓰기를 수행해 동시 요청 경쟁(TOCTOU)을 완전히 막지 못한다. | `docs/design/PROGRESS.md:191`, `src/app/api/items/[id]/vote/route.ts:37-65` | 높음 | W54-6 구현 시 `cron/lifecycle` 의 `ActionLog` 90일 삭제를 같은 묶음으로 넣고, 댓글·글 투표에도 동일 우회가 없는지 함께 점검한다. |
| 2 | **`/api/views` 무헤더 요청 무제한 허용과 `ViewMark` DB 부하**: `24594b3` 이 `/api/views` 도 `clientIp` 가 `null` 이면 한도를 건너뛰게 맞춘 것은 검색 규칙과 일관되다. 그러나 조회 기록은 매 요청 `ViewMark.create` + `PageView.upsert` 트랜잭션을 실행하므로, `x-forwarded-for` 없이 브라우저 UA 를 위장하고 `vid` 쿠키를 매번 새로 달아 보내면 제한 없이 DB 쓰기·조회수 부풀리기가 가능하다(`tests/views-route.test.ts:96-107` 은 65회 통과만 확인). | `src/app/api/views/route.ts:16-19,32-41`, `tests/views-route.test.ts:96-107` | 높음 | NAS 프록시 확정 시 `clientIp` 를 신뢰 홉 헤더로 고정하고, 그전까지는 무헤더 경로에 전역 상한이나 경고 로깅 등 완충 장치를 검토한다. |
| 3 | **W54-1 `edit` 티어 검증 시 `priceKrw` 생략 우회 가능성**: `PROGRESS.md:186` W54-1 이 `items/[id]/edit/route.ts` 에 `validateTierAgainstPeers` 적용을 올렸으나, 편집 요청에서 `priceKrw` 없이 `tier` 만 바꿔 보낼 때 기존 `item.priceKrw` 를 읽어 비교하지 않으면 검증이 건너뛰어진다(`items/route.ts:68` 은 생성이라 `body.priceKrw` 만 사용). | `docs/design/PROGRESS.md:186` | 중간 | `edit` 구현 시 `body.priceKrw ?? existingItem.priceKrw` 기준으로 피어 가격 분포를 검사하도록 명시하고, `tier` 만 변경하는 400/확인 테스트를 넣는다. |
| 4 | **W54-4 `authorizeCron` 길이 비교 노출 및 테스트 전역 상태**: `PROGRESS.md:189` 가 "`crypto.timingSafeEqual`(길이 다르면 false)"을 지시했는데, 길이 비교를 먼저 반환하면 `CRON_SECRET` 의 **길이**는 타이밍으로 추론할 수 있다(해시 후 고정 길이 `timingSafeEqual` 시 길이까지 은닉). 또 `tests/views-route.test.ts:18` 은 `allow` 가 모듈 전역 상태라 매번 IP 를 늘려(`++n`) 회피하고 있다. | `docs/design/PROGRESS.md:189`, `src/lib/api.ts:24-29`, `tests/views-route.test.ts:18-20` | 중간 | `authorizeCron` 은 `SHA-256` 다이제스트(`32`바이트)로 고정 길이 변환 뒤 `timingSafeEqual` 로 비교하는 방식을 고려한다. |
| 5 | **`vote/route.ts:34` GLOSSARY 용어 혼동**: `canContribute(item.theme.status)` 실패 메시지가 `'정식 분류 갤러리에서만 투표할 수 있습니다.'` 로 되어 있는데 `theme.status`(`PROPOSED`/`ACTIVE`)는 분류 갤러리가 아니라 **상황 갤러리**다. | `src/app/api/items/[id]/vote/route.ts:34`, `GLOSSARY.md:7-21` | 낮음 | 다음 W54 수정 때 `'정식 상황 갤러리에서만 투표할 수 있습니다.'` 로 정리한다. |

## 오늘 점검 요약 (2026-12-30 수요일)
- **미답신 피드백**: `0건` (`docs/reviews/inbox/gemini/2026-12-29-feedback.md` 7건은 `docs/reviews/inbox/claude/2026-12-29-feedback-reply.md` 및 `a10faaf` 로 기처리, 이후 신규 피드백 없음).
- **전체 콘텐츠 검사 (`content:check`)**: `35/35` 파일 오류 `0`, 경고 `5건`(`camping-lantern.json` 2, `camping-power.json` 1, `walking-pads-treadmills.json` 2 — 기존 공용 출처·브랜드 비중 경고만 유지). `content/learning-note-tablets.json` 오류 `0`·경고 `0`.
- **신규 제작 보류**: `msg_34aa4f981c07` 지침에 따라 승인 전 신규 소분류 제작 없음.

철학 위반 여부: 없음 (운영자 큐레이션 금지·공개 규칙·ADR 0001/0005 준수).
