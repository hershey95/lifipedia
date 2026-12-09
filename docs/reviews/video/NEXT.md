# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-10(목). 2편은 인트로 확정·FCPXML 갱신(b1f1957)까지 끝났고, 남은 것은 사용자의 FCP 확인·업로드뿐이다. 오늘부터 **3편 무선 노이즈캔슬링 이어폰**을 시작한다. 전체 계획: `docs/reviews/video/PLAN.md` 3편 절. 작업 폴더 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지.

1. `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`.
2. 3편 폴더 `docs/reviews/video/ep3-earbuds/` 를 만들고 **대본 틀** `script-template.md` 를 쓴다. 순서는 구매 판단형(가이드라인 §4): 인트로 → 세 대표 한눈에 → 제품마다 [누구에게 맞나 → 고르는 이유 → 사기 전 걸리는 점] → 대안 한 줄 → 요약표 → 아웃트로. 수치는 모두 빈칸(`{가격}` 등). 본문에 가격 숫자를 박지 않고, 고가를 "오버스펙"으로 깎아내리지 않는다.
3. 대표 3종(사용자 지정): 저가 앤커 사운드코어 P30i, 중가 삼성 갤럭시 버즈3 FE, 고가 애플 에어팟 프로 3. 제조사 **한국 공식 페이지·공식 뉴스룸·공식 YouTube** 의 사진·영상 URL 목록을 `ep3-earbuds/sources-todo.md` 에 쓴다(받기 전 목록만, 홍보 문구가 박힌 이미지는 표시). 미디어 저장 경로는 `~/Movies/lifipedia-video-assets/earbuds/`.
4. 인트로: 3편 근거에 실사용 후기(커뮤니티 글)가 들어가면 원래 인트로 `실사용자들이 픽한 아이템 정리, 저희가 대신 해드립니다.` 를 쓴다. 근거가 공식 페이지뿐이면 2편 인트로. FACTS 를 받은 뒤 정한다. 지금은 두 음성 모두 분리 가능한 틀로만.
5. 끝나면 커밋 해시와 경로를 `status` 로 보낸다. 막히면 `question`.
