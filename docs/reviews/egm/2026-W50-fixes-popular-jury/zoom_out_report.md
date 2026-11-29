# Stage 5: Zoom Out + Inventive Catalyst

대상: `docs/design/2026-W50-fixes-popular-jury.md` (전체)

## egm-zoom-out (🔴1 / 🟡6 / 🟢1)
- **Z1 🔴 L54** `safeSnapshotLinks` 조건에 `httpUrl` 만 있다. 현재 `item/[itemSlug]/page.tsx:82` 는 `!isBlockedUrl` 도 검사한다. 적힌 대로 구현하면 옛 리비전의 단축 URL 이 다시 링크가 된다. 조건·테스트에 `isBlockedUrl` 추가.
- **Z2 🟡 L22, L102~115** E0 의 `isEligibleJuror`·`drawJurors`·`tallyVotes` 는 plan 12절의 1b 이고 E1(1a)에서 쓰이지 않는다. P0 처리 능력도 늘지 않는다. L114 의 "2표면 NO_QUORUM" 은 plan 10절 "2표면 구제" 와 다르다(대체 근거 6.3/U27 명시).
- **Z3 🟡 L156~163** PROGRESS 의 "K 그룹 ①·②" 가 `[ ]` 한 줄이라 목요일 둘째 작업은 K② 가 아니라 W3 이 된다. W3 은 설계가 없고 W5-6 은 설계 선행인데 `[ ]` 다.
- **Z4 🟡 L70** `edit-filter.ts:36` 의 `sourceUrls` 가 이미 있다. `Snap` 타입에 `specSummary`·`recommendReason` 이 없다.
- **Z5 🟡 L187** DB 에서 `isRemoved` 를 직접 바꾸는 것은 삭제이고 `AuditLog` 기록이 없다. plan 6.5 의 임시조치(블라인드)와 어긋난다.
- **Z6 🟡 L78, L91** "이번 달 인기 문서" 와 기존 "하위 분류 1위" 가 한 화면에 기준이 다른 두 목록이 된다.
- **Z7 🟡 L85** `rankTier` 기본 `limit` 50 밖의 문서는 N 위를 못 구한다. '미정' 은 반환값에 없고 티어 1위에만 적용되는 규칙이다.
- **Z8 🟢 L88** `_Avoid_: 베스트` 가 GLOSSARY 개념글 항목과 충돌. 상황 페이지 "베스트 문서"(`buildBestItems`)와의 차이도 적어야 한다.

## egm-inventive-catalyst
- **I1 🔴 L67~70** `//host` 는 외부 링크로 렌더하는데 추출식은 `https?://` 만 잡는다. `//bit.ly/a`, `HTTPS://`, `www.` 자동 링크가 차단을 우회한다. 렌더와 차단이 정규화 함수를 공유해야 한다.
- **I2 🔴 L128, L133, L163** 설계 없는 W3·W5-6 이 무인 큐에 있다. `[~]` 로 둔다.
- **I3 🟡 L33, L158~165** 여러 커밋을 한 줄로 묶었는데 부분 완료 표시·이어가기 규칙이 없다. L 은 `//host` 를 첫 커밋으로.
- **I4 🟡 L27, L187** 임시 수동 조치에 기록 절차가 없다.
- **I5 🟡 L82~88** 최소 투표자 수가 없어 표 하나로 선정된다. "베스트" 용어 충돌.
