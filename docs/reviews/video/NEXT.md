# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-07(월). 1편(휴대용 전원)은 사용자의 FCP 편집·업로드만 남았다. 2편은 **'고광량 메인 캠핑 랜턴' 소분류 하나**의 저·중·고가로 확정했다(12-06, ADR 0006: 순위는 소분류 안에서만 겹친다. 초소형 랜턴은 다른 소분류라 빠진다). 전체 계획: `docs/reviews/video/PLAN.md`.

작업 폴더: `/Users/macmini/Lifipedia-video`(브랜치 `video/work`)에서만 쓰고 로컬 커밋한다. Claude 워크트리에는 파일을 만들지 않는다. push 금지.

1. `git -C /Users/macmini/Lifipedia-video fetch origin` → `git -C /Users/macmini/Lifipedia-video merge --no-edit origin/claude/peaceful-pasteur-abbqgx`.
2. `docs/reviews/video/ep2-lantern/FACTS.md` 가 병합 결과에 있으면: `script-template.md` 빈칸을 그 사실표 수치로만 채워 `script-draft.md` 를 만든다. 사실표에 없는 수치·표현은 쓰지 않는다. 고가 칸 마무리 "추천합니다" → "맞습니다".
3. `FACTS.md` 가 아직 없으면(BUDGET 메인 랜턴 조사 대기) 2번을 하지 말고 `status` 로 "FACTS 대기"만 보낸다.
4. 끝나면 커밋 해시·경로를 `status` 로 보낸다. 막히면 `question`.
