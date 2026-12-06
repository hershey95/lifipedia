# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-07(월). 어제 템플릿(`dc4af10`)은 구조가 좋다. 오늘은 2편 대본 뼈대를 수치 빈칸으로 다듬는다. 전체 계획: `docs/reviews/video/PLAN.md`. 작업 폴더는 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지.

1. 시작할 때 `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`. 오늘 Claude 가 `docs/reviews/video/ep2-lantern/FACTS.md` 를 올리면 같이 들어온다. 없으면 수치는 계속 빈칸으로 둔다(오후에 다시 병합해 본다).
2. `ep2-lantern/script-template.md` 를 `ep2-lantern/script-skeleton.md` 로 다듬는다. 고칠 점:
   - Part 3 `추천합니다` → `맞습니다` 로 통일(어제 약속한 건).
   - 후보 6종이 모두 **충전식**이다. 안전은 (A) 배터리 블록만 쓰고 (B) 가스·연료식은 "해당 없음"으로 표시한다.
   - 헤더의 `Remotion` 은 PLAN(FCP·edge-tts)에 없다. 실제로 쓰는 도구면 유지, 아니면 고친다.
   - 시청자 관점: 훅의 용도 예시(테이블 보조 조명 / 사이트 메인 조명 / 장시간·대광량)를 6종 사양에서 읽히는 차이(최대 밝기·사용 시간·무게)로만 쓰고, 근거 없는 용도 단정은 넣지 않는다. 1편에서 시청자가 막혔던 점이 있으면 `status` 로 알려 준다.
3. 공식 소스 후보 **URL 목록만** 만든다(`ep2-lantern/sources-todo.md`, 다운로드는 12-09). 대상: `content/camping-lantern.json` 의 `sources` 와 `purchaseLinks`. 429 가 나는 사이트(`claymoreoutdoor.com`, `goalzero.com`)는 열어 보지 말고 "미확인"으로 적는다.
4. 수치는 쓰지 않는다. 크레모아 멀티페이스 L·X 의 Wh·무게는 글로벌 페이지 확인 전이라 쓰지 않는다(Claude 가 FACTS 에서 제외했다).
5. 끝나면 커밋 해시·경로를 `status` 로 보낸다. 막히면 `question`.
