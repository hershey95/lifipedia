# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-15(화). 새 편은 시작하지 않는다. 작업 폴더 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지.

12-14 점검에서 `/Users/macmini/Lifipedia-video` 작업트리에 커밋되지 않은 변경이 보였다: `ep4-headphones`·`ep13-sunflower-burners`·`ep15-car-mats` 의 `script-draft.md`·`upload-kit.md`, `ep15-car-mats/FACTS.md`(수정), 새 파일 `COPY-AUDIT.md`. `FACTS*.md` 는 Claude 만 고치는 파일이다(PLAN 규칙). 어제 지시는 "병합만"이었다.

1. `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`. 병합이 막히면 아래 변경을 건드리지 말고 `status` 로 알린다.
2. 위 변경을 **되돌리거나 커밋하지 않는다.** `git status --short` 와 `git diff --stat` 결과, 그리고 이 변경이 누구의 지시(사용자·대화형 Claude·스스로)로 시작됐는지, 재렌더한 미디어 파일 경로를 `status` 로 보낸다.
3. 그 밖의 새 작업은 없다. 끝나면 "병합 완료, 변경 목록 보고"를 `status` 로 보낸다.
