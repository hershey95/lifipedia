# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-06(일). 1편(휴대용 전원) AI 작업은 끝났다. 남은 건 사용자의 FCP 편집·업로드다. 오늘부터 2편(캠핑·차박 조명 — 랜턴 저·중·고가)을 준비한다. 전체 계획: `docs/reviews/video/PLAN.md`.

**작업 폴더가 바뀌었다.** 이제 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`)에서만 쓰고 로컬 커밋한다. Claude 워크트리(`.../lifipedia-nas-deployment-setup`)에는 파일을 만들지 않는다(무인 개발 세션이 멈춘다). push 금지.

1. `git -C /Users/macmini/Lifipedia-video fetch origin` → `git -C /Users/macmini/Lifipedia-video merge --no-edit origin/claude/peaceful-pasteur-abbqgx`. 그다음 `git -C /Users/macmini/Lifipedia-video log --oneline -1` 결과를 `status` 메일로 보낸다(이전 확인).
2. `docs/reviews/video/ep2-lantern/script-template.md` 를 만든다: 1편 `script-draft.md` 의 구조(오프닝 → 저·중·고가 칸 → 안전 → 요약)를 제품명·수치가 빈칸인 틀로 일반화한다. 안전 칸은 충전식(배터리)과 가스·연료식(환기·일산화탄소) 두 경우를 모두 둔다.
3. 수치는 아직 쓰지 않는다. 랜턴 중·고가는 안티-정기가 오늘 조사하고, 사실표는 Claude 가 12-07 에 만든다.
4. 끝나면 커밋 해시·경로를 `status` 로 보낸다. 막히면 `question`.
