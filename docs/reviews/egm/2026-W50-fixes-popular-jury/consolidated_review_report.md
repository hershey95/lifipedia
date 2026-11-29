# EGM 통합 리뷰: W50 설계서 (2026-11-29)

대상: `docs/design/2026-W50-fixes-popular-jury.md` · 설계서와 코드는 수정하지 않았다.

## 판정
**지금 상태로는 구현 준비 미달** (9단계 판정). 방향과 범위는 유지한다(8단계). B1~B3 는 월요일(11-30) 무인 세션 전에, B4~B6 은 해당 작업일 전에 설계서와 PROGRESS 에 반영해야 통과다. 이 보고서만으로는 무인 세션의 작업이 바뀌지 않는다.

## 실행 방식
- 5→6→7→8→9 단계, 검토자를 직접 띄움(synthesizer 없음). 검토자 10회 모두 completed.
- 7·9단계 리뷰 루프는 1라운드만. 수정 금지 지시로 해소 단계를 건너뛰었고 **수렴은 확인하지 않았다.**
- 설계서에 마크다운 링크가 없어 추가한 파일·URL 은 없다. GoldfishContext 는 지정한 4개 파일.
- 검토자가 밝힌 한계: 9단계 implementation-readiness 검토자는 GLOSSARY·ADR 을 읽지 않아 **9단계의 용어·ADR 정합성은 미확인**. codebase-details 와 8단계 zoom-out 은 요청한 도구 호출 한도를 넘겼다.
- 코드 대조: "직접" 표시는 내가 grep/Read 로 확인한 것. 나머지는 검토자 인용에 기댄다. 테스트·빌드는 돌리지 않았다.

## 🔴 Blocker (구현 전에 고친다)
| # | 내용 | 고칠 말 | 마감 | 확인 |
|---|---|---|---|---|
| B1 | `safeSnapshotLinks` 조건(L54)에 `isBlockedUrl` 이 없다. 적힌 대로 하면 지금 `item/[itemSlug]/page.tsx:82` 의 차단이 사라진다(보안 후퇴) | 조건·테스트에 `!isBlockedUrl` | 월 | 직접 |
| B2 | A 의 "테마" 목록(L44)이 "사용 중인 화면 전체" 보다 훨씬 좁다. `lib/tier.ts`·API 오류·`SearchBox`·`ItemForm`·`themes/page.tsx` 등 누락 | 목록 보완(9단계 cd-1-1). `lib/abuse`·`scoring-service`·`snapshot`·`theme-lifecycle`·`cron/lifecycle`·`api/search` 의 줄도 화면 문구인지 분류. 분류/상황 선택 규칙 명시 | 월 | 직접(파일 수만) |
| B3 | 무인 큐가 요일표와 다르다. 목 둘째 칸은 K② 가 아니라 설계 없는 W3(PROGRESS:90). PROGRESS:97(K 전체+삭제)·98 도 `[ ]` | K①·② 를 두 줄로, W3·97·98 은 `[~]`. 3절 "남는 칸" 도 맞춤 | 월 | 직접 |
| B4 | L 의 본문 차단이 우회된다: `//host`, `HTTPS://`, `www.` 자동 링크 | `sourceUrls`(`edit-filter.ts:36`, 이미 있음)를 넓혀 렌더와 차단이 같이 쓰고 테스트 추가. `//host` 수정이 첫 커밋 | 화 | 직접(정규식) |
| B5 | 되돌리기(`revert/route.ts:66~73`)는 `httpUrl` 만 봐서 차단 URL 이 다시 들어온다 | **되살아나는 차단 URL 만** 422. `checkEdit` 전체를 부르면 반달 복구가 confirm 에 걸린다 | 화 | 직접 |
| B6 | K 완료 확인 `grep -c "ink"`(L122)는 `link` 에 걸려 0 이 될 수 없다. 그룹 ①·② 파일 목록도 없다 | `ink` 클래스만 잡는 정규식과 파일 목록 | 목 | 패턴상 자명 |

## 🟡 Major
| # | 내용 | 마감 |
|---|---|---|
| M1 | L 대상·타입: `Snap` 확장, 차단 문구, 문서 생성에도 적용, 분류·상황 갤러리 설명·bio·게시판 제목 포함 여부, before 비교 단위, `linkKind` 기대값 표, `tests/wiki-markdown.test.ts` | 화 |
| M2 | C 계약: 입력 필드와 `asOf`, "미정" 기준(`isProvisional`)과 2·3위 적용, `rankTier` 50위 밖 표기, 캐시에 `Date` 넣지 않기 | 화 |
| M3 | C 조작 여지: 표 하나로 선정, 취소 후 재투표로 `createdAt` 갱신. 위험 절에 적는다 | 화 |
| M4 | C 용어·화면: "추천 합" → "추천 − 비추천 가중 합", `_Avoid_: 베스트` 가 GLOSSARY 와 충돌, 기존 "하위 분류 1위" 절과 나란히 놓이는 모순을 어떻게 할지 | 화 |
| M5 | E0 은 설계서만으로 구현 불가: 타입 값, 입력 필드, 집계·제재 규칙, 중복 신고자 처리, 횟수 off-by-one, 해제 제재 제외, 이의 사건 제외, THEME `REMOVE`, "2표 `NO_QUORUM`" 이 plan 10절을 대체함 | 수 |
| M6 | E0 은 1b 규칙까지 앞당긴다(E1=1a 에서 안 쓰임). 1a 에 필요한 것만 만들지 검토 | 수 |
| M7 | 6절 임시 조치: DB 직접 `isRemoved` 변경은 블라인드가 아니라 삭제이고 `AuditLog` 기록이 없다. 예외 명시와 기록 한 줄 | 주중 |
| M8 | 테스트의 "401/201(또는…)" 확정, `isSuspended` 가변 mock, lifecycle 테스트 파일·`safeDecode` 위치 확정 | 월·수 |
| M9 | 삭제 승인(컴포넌트 5개)을 어디에 기록하는지, 기록 없음=미승인 명시 | 목 |
| M10 | "토론" 라우트를 "게시판" 으로 부름(L70). L81 "같은 창 기준" 문장이 현황인지 지시인지 모호 | 화 |

## 🟢 Nit
- "신고 1a"·"(F)" 정의 없음, 작업 기호 "S" 가 크기 표기와 겹침, 코드 블록 언어 태그 없음.
- 결정 3~6 에 "답이 없을 때" 기본값 보완.
- `.dockerignore` 에 `**/*.db-journal` 추가, 실제 백업 파일명 확인.
- "12곳" 은 줄 수(호출 15회).

## 채택하지 않기를 권하는 지적 (작성자가 최종 판단)
| 지적 | 권고 | 이유 |
|---|---|---|
| 대안 검토·문제 정의 절 없음(design-1-2, structural-1-1·1-2, 원래 🔴) | Nit | 주간 작업 계획에는 과하다 |
| C 최소 투표자 상수 | 보류 | plan 7.1 변경이라 사용자 결정 사항. 광고를 붙이기 전에 재검토 |
| 추첨 PRNG 상세 규격, 부분 완료 상태 체계, 수동 조치 도구 | 거절 | 지금 필요한 근거가 없다 |
| 본문 URL 추출에 remark AST | 거절 | 정규식 확장으로 충분 |

## 추적표
ID 는 단계별 보고서 그대로다. `Z1`~`Z8`·`I1`~`I5`(5단계), `comp-1`~`comp-7`(6단계), `design-1-*`·`structural-1-*`·`style-1-*`(7단계), `Z8-1`(8단계의 새 지적, 5단계 `Z8` 과 다름), `ir-1-*`·`cd-1-*`·`st-1-*`(9단계).
| 항목 | 원 지적 |
|---|---|
| B1 | Z1 |
| B2 | ir-1-2, cd-1-1 |
| B3 | Z3, I2, comp-2, ir-1-5 |
| B4 | I1, design-1-4, Z4 |
| B5 | design-1-1 |
| B6 | ir-1-1, comp-3 |
| M1 | Z4, cd-1-2, cd-1-4, st-1-2, st-1-4, comp-4 |
| M2 | Z7, design-1-3, ir-1-4, cd-1-3 |
| M3 | I5, design-1-3, structural-1-3 |
| M4 | Z6, Z8, I5, style-1-1 |
| M5 | comp-1, design-1-5, design-1-6, ir-1-3, Z2 |
| M6 | Z2 |
| M7 | Z5, I4 (기록 한 줄만 채택, 도구는 거절) |
| M8 | cd-1-4, ir-1-6, st-1-1 |
| M9 | st-1-3 |
| M10 | style-1-2, style-1-3 |
| Nit | structural-1-4, style-1-4, comp-6, comp-7, cd-1-5, cd-1-6 |
| 강등(🔴→Nit) | design-1-2, structural-1-1 |
| 강등(🟡→Nit) | structural-1-2(주간 계획에는 과함), comp-5(구현 세션은 CLAUDE.md 에 따라 GLOSSARY 를 먼저 읽는다) |
| 거절 | I3, design-1-7 |
| 반영 경로 | Z8-1 (판정 절) |

## 단계별 보고서
`zoom_out_report.md`, `comprehension_report.md`, `critic_report.md`, `intermediate_zoom_out_report.md`, `implementation_readiness_report.md` (같은 폴더)
