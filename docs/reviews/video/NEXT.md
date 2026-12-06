# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-07(월). 2편 대본 초안(`70b12c3`, `ep2-lantern/script-draft.md`)은 12-06 에 이미 나왔다(사실표 `ep2-lantern/FACTS.md` 를 Claude 가 하루 앞당겨 씀). 오늘은 초안을 다듬고 소스 목록을 만든다. 전체 계획: `docs/reviews/video/PLAN.md`. 작업 폴더 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지.

(12-06 일일 점검이 FACTS 작성 전 상태로 이 파일을 썼다. 이 판이 우선한다. 크레모아 L·X 글로벌 Wh·무게는 Claude 가 브라우저로 원문 확인해 FACTS 에 남겼으므로 써도 된다.)

1. `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`.
2. 12-06 메일로 받은 초안 수정 4건이 아직 안 됐으면 반영한다(훅·요약의 '타프·리빙쉘' 같은 용도 단정 → 사양 차이로, 루메나 칸의 Wh 언급 삭제, 안전 칸 '대용량' 삭제, 헤더 도구명 확인).
3. 공식 소스 후보 **URL 목록만** `ep2-lantern/sources-todo.md` 에 만든다(다운로드는 12-09). 대상: 대표 3종과 대안 3종의 `sources`·`purchaseLinks`(`content/camping-lantern.json`). `claymoreoutdoor.com` 은 curl 이 막히므로 "브라우저 확인 필요"로 적는다.
4. 끝나면 커밋 해시·경로를 `status` 로 보낸다. 막히면 `question`.
