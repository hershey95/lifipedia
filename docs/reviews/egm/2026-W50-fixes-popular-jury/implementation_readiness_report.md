# Stage 9: Implementation Readiness (L29~177)

검토자: egm-implementation-readiness, egm-codebase-details, egm-style (모두 completed). 리뷰 루프 **1라운드만**, 설계서 수정 금지로 해소 단계는 건너뜀. 수렴 미확인.

판정: **구현 준비 미달** (A 범위, K 완료 확인).

## egm-implementation-readiness
- **ir-1-1 🔴 L119~122, L177** `grep -c "ink"` 는 `link`/`Link` 에도 걸려 0 이 될 수 없다. 그룹 ①·② 파일 목록이 설계서에 없다(`2026-W44-protection-gallery.md:212` 의 분류명뿐).
- **ir-1-2 🔴 L43~44** "테마" 치환 목록 불완전(cd-1-1 과 같음). 문구별로 분류/상황 중 무엇인지도 없다.
- **ir-1-3 🟡 L104~114** `isEligibleJuror` 의 입력 필드, `CaseStatus`·`Outcome` 값, `penaltyStep` 반환형, `REMOVE` 입력 처리 미정. THEME 의 `REMOVE` 불가(`plan-reward-jury.md:130`) 테스트 없음.
- **ir-1-4 🟡 L84~85** `pickMonthlyPopular` 입력 필드와 "미정" 판정 기준 없음.
- **ir-1-5 🟡 PROGRESS:97~98** K 전체+가드+삭제 한 줄, "7절 표" 줄이 `[ ]` 로 남아 무인 세션이 집을 수 있다.
- **ir-1-6 🟡 L40, L56~57, L170~177** `safeDecode` 위치, lifecycle 테스트 파일, 문구·K 파일 경로 미확정.

## egm-codebase-details
- **cd-1-1 🔴 L44, L171** 목록에서 빠진 곳: `api/items/[id]/edit/route.ts:50`, `revert/route.ts:45`, `vote/route.ts:34`, `api/themes/[slug]/follow/route.ts:20`, `api/themes/route.ts:62,65`, `lib/tier.ts:45`, `[tier]/page.tsx:53`, `edit/page.tsx:24`, `item/new/page.tsx:21-22`, `themes/page.tsx:8,15-17,43,63`, `themes/new/page.tsx:5,12,14`, `me/page.tsx:195`, `recent/page.tsx:93`, `rankings/page.tsx:9`, `u/[id]/page.tsx:57`, `how-ranking-works/page.tsx:97`, `ProposeThemeForm.tsx:42,60`, `SearchBox.tsx:21`, `ItemForm.tsx:256`, `MarkdownEditor.tsx:29,38`. (grep "테마": 36파일 97줄, 주석·안 쓰는 컴포넌트 포함)
- **cd-1-2 🟡 L70, L173** `Snap` 에 `specSummary`·`recommendReason` 없음, 차단 문구가 "구매 링크" 고정. `api/items/route.ts:44` 의 문서 생성 동작도 바뀐다. 분류·상황 갤러리 설명(`api/themes/route.ts:46`)·bio(`api/me/route.ts:22`)·게시판 제목 포함 여부 없음.
- **cd-1-3 🟡 L84~90** `asOf` 입력 없음(30일 테스트가 결정적이지 않음). 기존 쿼리는 `tier`·`type` 을 안 읽음. "미정" = `breakdown.isProvisional`(`ranking.ts:114`)인지 명시 필요. `createdAt: Date` 는 `unstable_cache` 를 거치면 문자열.
- **cd-1-4 🟡 L57~58, L99, L172** "401(또는…)", "201(또는…)" 확정 필요. `isSuspended` 는 `vi.mock` 안에 고정(`tests/comment-vote-route.test.ts:20`). `tests/wiki-markdown.test.ts` 가 표에 없음.
- **cd-1-5 🟢 L41** "12곳" 은 줄 수(호출 15회). `httpUrl` 을 가져오면 `next/server` import 가 순수 lib 에 딸려 온다.
- **cd-1-6 🟢 L34** `**/*.db` 로는 `*.db-journal`·`*.db.bak` 이 안 걸린다.

## egm-style
- **st-1-1 🟡 L57, L99** "또는 지금 코드가 돌려주는 코드" 가 두 가지로 읽힌다.
- **st-1-2 🟡 L65~72** `linkKind` 테스트 표에 기대값이 없다(`/\evil` 은 external/unsafe 미정).
- **st-1-3 🟡 L45, L121** 컴포넌트 삭제 승인을 어디서 확인하는지, 기록 없음=미승인인지 없다.
- **st-1-4 🟢 L74** "before 의 URL 집합" 이 필드별인지 합집합인지 불분명.
