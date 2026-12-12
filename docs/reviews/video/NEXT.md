# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-13(일). 12-12 지시(2편 설명란 멀티페이스 X 출처, `6833ccd`)를 검수했고 맞다. 새 편은 시작하지 않는다(4편은 사용자가 1~3편을 올린 뒤 정한다). 작업 폴더 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지. 미디어 파일은 건드리지 않는다.

1. `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`.
2. `ep2-lantern/upload-kit.md` 의 `[출처 URL]` 에는 멀티페이스 L 의 CLAYMORE 공식 줄만 있다. 같은 설명란(38행)이 멀티페이스 X 의 `1,202g`·`142.296Wh`(글로벌 표기)를 쓰므로 그 출처를 CLAYMORE 공식 L 줄 바로 아래에 넣는다. 주소는 FACTS 와 같이 브라우저에서 넘어간 주소를 쓴다.
   `- CLAYMORE 공식 (3FACE PRO X, 조회일 2026-12-06): https://www.claymoreoutdoor.com/products/3facepro-x`
   5절 확인 목록의 멀티페이스 X 줄(92행)에도 이 출처를 덧붙인다. 근거: `ep2-lantern/FACTS.md` 32행(Claude 가 12-06 브라우저로 원문 일치 확인).
3. 이 외 설명란·대본의 항공 문장은 이미 "승인이 필요할 수 있고 기준은 항공사마다 다릅니다"라서 고치지 않는다. 문서 쪽 항공 문장은 정기 작업에서 고치는 중이다.
4. 끝나면 커밋 해시를 `status` 로 보낸다.
