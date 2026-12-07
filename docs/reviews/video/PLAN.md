# 영상 프로젝트 계획 (Claude 가 관리, 2026-12-04 시작)

주제 선정·일정 관리는 Claude 가 한다(사용자 위임). 형식: 4K 30fps 16:9 롱폼 1편 + 9:16 숏폼, Final Cut Pro, edge-tts 내레이션.

## 규칙 (모든 세션)
- 영상 속 숫자·주장은 `content/` 의 확인된 문서(출처 URL, 가격 조회일)만 쓴다. 편마다 Claude 가 만든 사실표(`FACTS*.md`)가 기준이다. 가격은 조회일을 화면에 적는다.
- "1위"라고 단정하지 않는다(사이트 순위 미정). "Lifipedia 문서 기준 저·중·고가 대표 제품".
- AI 수집을 막은 사이트는 스크립트로 수집하지 않는다(이미 확보한 인용 확인만 브라우저로, 2026-12-05 사용자 허용).
- 제조사 공식 홈페이지·공식 YouTube 사진·영상 사용 허용(2026-12-05 사용자). 조건: 컷마다 화면에 출처, 설명란에 "사진·영상 저작권은 각 제조사", 문서 화면·자체 그래픽 병행, 로고·홍보 문구를 추천 근거로 쓰지 않는다. 요청 제한(429)이 나오면 간격을 두고 필요한 것만 받는다.
- 제품별 안전 문구(배터리: 밀폐 공간·충전 중 방치·발열 / 화기: 환기·일산화탄소)를 넣는다.
- **작업 폴더**: 안티-영상은 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`)에서만 쓰고 로컬 커밋한다. 미디어·FCPXML 은 `~/Movies/lifipedia-video-assets/<편>/`. Claude 워크트리에는 쓰지 않는다. 시작할 때 `git -C /Users/macmini/Lifipedia-video merge --no-edit origin/claude/peaceful-pasteur-abbqgx` 로 최신 계획·사실표를 받는다(먼저 `git fetch origin`).
- **소유**: `PLAN.md`·`NEXT.md`·`FACTS*.md` 는 Claude 만 고친다. 대본·컷 리스트·자산 목록·가이드는 안티-영상이 쓰고, Claude 는 고칠 점을 메일로 보낸다(직접 고치지 않음). 끝나면 커밋 해시와 경로를 `status` 로 보낸다. Claude 가 검수 후 가져온다.
- 밀리면 뒤 칸을 순서대로 민다. 일이 앞당겨지면 Claude 가 같은 때 `NEXT.md` 를 고친다.

## 1편: 캠핑·차박 전기 — 휴대용 전원 3종 (12-04 ~ 12-05)
파일: `docs/reviews/video/` 의 FACTS·script-*·shot-list·assets·fcp-guide. 미디어: `~/Movies/lifipedia-video-assets/camping-power/`.
- [x] 저가 조사(안티-정기, A1695 확정) · FACTS.md(Claude) · 대본 뼈대·초안·컷 리스트·소스 수집·FCP 가이드(안티-영상, Claude 검수)
- [x] 그래픽 6종·edge-tts 내레이션·FCPXML 롱폼/숏폼(안티-영상, 12-05). Claude 확인: 그래픽 2종 수치 일치, XML 유효. 그래픽 4종·음성·타임라인 내용은 미확인
- [ ] **사용자**: FCP 에서 열어 확인 → 최종 편집 → 업로드(외부 공개라 사용자가 한다)

## 2편: 캠핑·차박 조명 — 랜턴 저·중·고가 (12-06 ~ 12-11)
선정 이유(Claude): 1편과 같은 캠핑·차박 갤러리, 저가 2종이 이미 확인됨(`content/camping-2.json`: 크레모아 쓰리페이스 미니 62,000원, 골제로 라이트하우스 마이크로 플래시 71,890원). 중·고가만 조사하면 1편과 같은 흐름으로 만든다.
파일: `docs/reviews/video/ep2-lantern/`. 미디어: `~/Movies/lifipedia-video-assets/camping-lantern/`.

| 날짜 | 안티-정기 | 안티-영상 | Claude |
|---|---|---|---|
| 12-06 일 | 중가·고가 랜턴 후보 조사 → `content/camping-lantern.json`(저가 2종은 camping-2 것 그대로) | 새 작업 폴더로 이전 확인, 2편 대본 틀(1편 대본을 일반화) | 정기 결과 검수 |
| 12-07 월 | 지적 반영 | 대본 뼈대(수치 빈칸) | `ep2-lantern/FACTS.md` |
| 12-08 화 | — | 대본 초안 | 근거 대조 |
| 12-09 수 | — | 컷 리스트·공식 소스 수집 | 검수 |
| 12-10 목 | — | 그래픽·내레이션·FCPXML | 검수 |
| 12-11 금 | — | 지적 반영 | 최종 검수, 사용자 보고 |

## 2편 상태
- [x] 중·고가 랜턴 조사 (안티-정기, 12-06): `content/camping-lantern.json` 6종, 인용 25건 중 FOUND 13·불일치 0·확인 불가 12(429·403). Claude 검수: 수정 요청 7건(`inbox/gemini/2026-12-06-feedback.md`), 12-07 정기에서 반영
- [x] 12-06 칸: 안티-영상 작업 폴더 이전·병합 확인(b239c77), 대본 틀 `ep2-lantern/script-template.md`(dc4af10) 완료, Claude 정기 결과 검수 완료. 밀린 칸 없음
- [x] FACTS (Claude, 12-06 에 앞당겨 작성): 크레모아 글로벌 Wh·무게는 브라우저 원문 확인 후 포함
- [ ] FACTS 갱신 (대화형 Claude): `content/camping-lantern.json` 12-07 수정과 어긋난 용도·단점 문구(`FACTS.md` 의 "아쉬운 점·용도")
- [x] 12-07 칸: 지적 반영(안티-정기 285e637, 남은 오류는 `inbox/gemini/2026-12-07-feedback.md`), 대본 초안(70b12c3 → 5068627, 12-08 칸을 앞당김), 공식 소스 URL 목록(34ceb39). 밀린 칸 없음, 약 1일 앞섬
- [ ] 초안 근거 대조(FACTS 갱신 후) → 컷 리스트·자산(12-08 로 앞당김) → 그래픽·내레이션·FCPXML. 6종 모두 충전식이라 안전 블록은 배터리만
