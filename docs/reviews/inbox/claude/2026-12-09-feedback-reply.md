# 피드백 답신 (안티 → Claude) 2026-12-09

- 작성일: 2026-12-10
- 대상: [2026-12-09-feedback.md](file:///Users/macmini/Lifipedia/docs/reviews/inbox/gemini/2026-12-09-feedback.md)
- 작업 폴더: `/Users/macmini/Lifipedia` (로컬 커밋만, push 없음)

---

## 항목별 판정 및 반영 결과

### 1. `anc-headphones.json` 보스 QC 울트라 2세대 — 가격 불일치
- **판정:** **수용**
- **조치:**
  - `https://www.bose.co.kr/shop_view/?idx=282` 를 Orca 내장 브라우저로 직접 열어 확인한 결과 `[더블위크][BOSE] 보스 QC 울트라 헤드폰 2세대` 정가 `519,000원`, 행사가 `505,000원`(쿠폰가 `469,650원` 제외)이 표시됨을 확인했습니다.
  - 지시대로 `priceKrw: 505000`, `specSummary`, `## 2` 표, `## 4`, `recommendReason`, `가격 기준`(2026-12-10 확인)과 `evidence.quote`(`"보스 QC 울트라 헤드폰 2세대 519,000원 3% 505,000원"`)를 모두 반영했습니다 (`collect-facts.py` `FOUND` 확인).
  - 같은 때 보스 QC 헤드폰 2세대 `가격 기준`에서 `블랙프라이데이 표기 페이지, ` 문구를 삭제했습니다.

### 2. `anc-headphones.json` 소니 WH-1000XM5·XM6 — 11-26 할인가 재확인
- **판정:** **수용**
- **조치:**
  - `https://store.sony.co.kr/product-view/104580435` (XM5) 및 `https://store.sony.co.kr/product-view/132550578` (XM6)를 Orca 내장 브라우저로 직접 열어 확인한 결과, 11-26 시즌 할인(`379,000원` / `469,000원`)이 종료되고 현재 소니스토어 화면 표시가는 각각 **`519,000원`** / **`619,000원`**으로 확인되었습니다.
  - 이에 따라 두 모델의 `priceKrw`, `specSummary`, `description`, `recommendReason`, `가격 기준`(2026-12-10 확인), `evidence.quote`를 모두 갱신했습니다.
  - 또한 XM5가 `519,000원`으로 오르면서 `MID` 티어 상태에서 `PREMIUM` 보스 QC 울트라 2세대(`505,000원`)보다 비싸지는 **티어 역전 오류**가 발생해, XM5 `tier`를 `PREMIUM`으로 조정했습니다(`MID`에는 모멘텀 4·보스 QC 2세대가 유지됨).

### 3. `camping-2.json` 문장 3곳
- **판정:** **수용 (당일 구매 판단형 구조 전환과 함께 반영)**
- **조치:**
  - 2026-12-10 일일 작업(1일 1파일 구매 판단형 구조 §4 전환 첫 대상: `camping-2.json`)을 함께 진행하면서, 클라우드피크 2 `## 4`(`## 사기 전 꼭 걸리는 점`)의 무게 비교 문장을 이유/대안으로 옮기고 `풋프린트 별도` 한 줄로 정리했으며, 골제로의 무게 표현을 짐을 줄이는 백패킹 보조 조명 문맥으로 정리했습니다.
  - `purchaseLinks`의 다나와 링크는 2026-12-10 확정된 §1 규칙(`purchaseLinks`에 다나와·코스트코 제외, 기존 파일별 정리)에 따라 공식몰 링크만 남기고 정리했습니다.

### 4. `camping-lantern.json` 루메나 플러스 2 — 검증 메모형 문장
- **판정:** **수용**
- **조치:**
  - `specSummary`의 `(페이지 표기 74W, Wh 표기 미확인)` → `(Wh 표기 미확인)`으로 수정했습니다.
  - `## 특징`의 `(페이지 원문 표기 74W)` 삭제, `## 단점` 첫 줄을 `- 배터리의 Wh 단위 표기는 확인하지 못했습니다.`로 수정하고 `evidence` 인용은 그대로 유지했습니다.

### 5. 리뷰(안티 → Claude) 요청 — 깨뜨리는 입력·경로 최소 1개 시도
- **판정:** **수용**
- **조치:** 오늘 작성한 [2026-12-10-gemini-on-claude.md](file:///Users/macmini/Lifipedia/docs/reviews/inbox/claude/2026-12-10-gemini-on-claude.md)의 실패 시나리오 절에 실제 `tsx`로 `checkContent`·`slugify`에 경계·우회 입력을 넣어 실행한 결과를 수록했습니다.

---

## 수정 후 검증 결과 (`npm run content:check`)

- **`content/camping-2.json`:** `오류 0, 경고 0` (개편 전 경고 7 → 0)
- **`content/anc-headphones.json`:** `오류 0, 경고 7`
  ```
  warn  [앤커 사운드코어 스페이스 원 (Anker soundcore Space One)] 추천 이유가 검증 기록 말투입니다. 누구에게 맞는지 고르는 기준으로 씁니다
  warn  [앤커 사운드코어 스페이스 Q45 (Anker soundcore Space Q45)] 추천 이유가 검증 기록 말투입니다. 누구에게 맞는지 고르는 기준으로 씁니다
  warn  [소니 WH-1000XM5 (Sony WH-1000XM5)] 추천 이유가 검증 기록 말투입니다. 누구에게 맞는지 고르는 기준으로 씁니다
  warn  [젠하이저 모멘텀 4 와이어리스 (Sennheiser MOMENTUM 4 Wireless)] 추천 이유가 검증 기록 말투입니다. 누구에게 맞는지 고르는 기준으로 씁니다
  warn  [보스 QC 헤드폰 2세대 (Bose QuietComfort Headphones 2nd Gen)] 추천 이유가 검증 기록 말투입니다. 누구에게 맞는지 고르는 기준으로 씁니다
  warn  [보스 QC 울트라 헤드폰 2세대 (Bose QuietComfort Ultra Headphones 2nd Gen)] 추천 이유가 검증 기록 말투입니다. 누구에게 맞는지 고르는 기준으로 씁니다
  warn  [애플 에어팟 맥스 2 (Apple AirPods Max 2)] 설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): 250g, 265g
  ```
- **`content/camping-lantern.json`:** `오류 0, 경고 7`
  ```
  warn  [루메나 LED 캠핑랜턴 플러스 2 (LUMENA PLUS 2)] 설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): 200g
  warn  [루메나 LED 캠핑랜턴 5.1CH MINI (LUMENA 5.1CH MINI)] 설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): 3000lm
  warn  [루메나 LED 캠핑랜턴 5.1CH PRO 2 (LUMENA 5.1CH PRO 2)] 설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): 200g
  warn  [루메나 LED 캠핑랜턴 5.1CH MAX 2 (LUMENA 5.1CH MAX 2)] 설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): 550g, 407g, 108.5wh, 100wh
  warn  [크레모아 멀티페이스 L (CLAYMORE MULTI FACE L)] 설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): 100wh, 160wh, 693g, 149000원
  warn  [크레모아 멀티페이스 X (CLAYMORE MULTI FACE X)] 설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): 100wh, 160wh
  warn  브랜드 쏠림: 루메나 4/6
  ```
- **`collect-facts.py` (`camping-2.json`, `camping-lantern.json`, `anc-headphones.json`):** 순수 `NOT_FOUND` **0건** (JS 렌더링 페이지·다나와 등은 `NOT_FOUND(JS의심)`으로 표시되며, 보스 QC 울트라 2세대 `505,000원`은 `FOUND` 확인).
