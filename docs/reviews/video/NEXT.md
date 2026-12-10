# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-11(금). 1·2·3편 모두 사용자의 FCP 확인·업로드만 남았다. 오늘은 새 편을 시작하지 않고, 사용자가 바로 붙여넣을 **업로드 키트**를 편마다 만든다. 작업 폴더 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지. 미디어 파일은 건드리지 않는다.

1. `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`.
2. 편마다 `upload-kit.md` 를 하나씩 쓴다: 1편 `docs/reviews/video/upload-kit.md`, 2편 `ep2-lantern/upload-kit.md`, 3편 `ep3-earbuds/upload-kit.md`. 항목은 아래 다섯 개다.
   - **제목 후보 3개**(롱폼)와 숏폼 제목 1개. "1위"·"최고" 같은 단정은 쓰지 않는다. 가격 숫자는 넣지 않는다.
   - **설명란 전문**: 두세 줄 요약 → 제품별 이름·가격·**조회일**·판매처(FACTS 의 값 그대로) → 출처 URL 목록 → 고정 고지 `사진·영상 저작권은 각 제조사` → `가격·재고는 수시로 바뀝니다`.
   - **챕터 타임코드**: 롱폼 FCPXML 의 실제 구간에서 뽑는다. 첫 줄은 `0:00`.
   - **태그** 10개 이하.
   - **확인 목록**: 숫자마다 FACTS.md 의 어느 줄과 맞췄는지 적는다.
3. 숫자는 각 편의 `FACTS*.md` 에 있는 것만 쓴다. FACTS 에 없는 값이 필요하면 빈칸 `{확인 필요}` 로 두고 `question` 으로 알린다.
4. 끝나면 커밋 해시와 세 파일의 경로를 `status` 로 보낸다.
