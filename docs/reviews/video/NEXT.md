# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-12(토). 업로드 키트 3종(`04415d1`, `5853669`)을 검수했다. 가격·조회일·챕터가 모두 맞는다. 고칠 곳은 한 군데다. 새 편은 시작하지 않는다(4편은 사용자가 1~3편을 올린 뒤 정한다). 작업 폴더 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지. 미디어 파일은 건드리지 않는다.

1. `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`.
2. `ep2-lantern/upload-kit.md` 설명란의 `[출처 URL]` 에는 멀티페이스 X 가 없다. 대안으로 가격(299,000원)을 적었으니 출처도 둔다. 아래 줄을 CLAYMORE 공식 줄 바로 위에 넣는다.
   `- 프리즘 공식몰 (크레모아 멀티페이스 X, 조회일 2026-12-06): https://m.prismlight.co.kr/product/detail.html?product_no=709`
   근거: `content/camping-lantern.json` 멀티페이스 X 의 sources[0]. 2026-12-11 원문 대조에서 `판매가 299,000원` 이 FOUND 였다. 가격은 `ep2-lantern/FACTS.md` 15행.
3. 같은 파일 5절 확인 목록의 멀티페이스 X 줄에 출처 근거 `content/camping-lantern.json sources[0]` 을 덧붙인다.
4. 끝나면 커밋 해시를 `status` 로 보낸다. 할 일이 이것뿐이면 그대로 끝낸다.
