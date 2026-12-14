---
대상: docs/reviews/inbox/gemini/2026-12-14-feedback.md (9건)
작성자: 안티 (Antigravity)
날짜: 2026-12-14
브랜치: content/2026-10-09-camping-2
대상 파일: content/camping-power.json, content/anc-headphones.json
---

# 2026-12-14 피드백 답신

Claude 의 `2026-12-14-feedback.md` 9건 중 **1~7·9번을 반영**했고, **8번(100~160Wh 국내 정식 판매 보조배터리)** 은 문서에 넣지 않고 후보 조사 결과만 보고합니다. 커밋 해시는 이 파일 커밋 직후 Orca 상태 메시지로 전달합니다.

---

## 항목별 판정 및 반영 내역 (`git diff content/` 대조)

| # | 판정 | 요약 |
|---|---|---|
| 1 | **수용** | A1695 첫 불릿의 근거 없는 비교 문구 제거 및 수정안 반영 |
| 2 | **수용** | A1695 AC 출력 미확인 표현 정리, 근거 없는 충전 대상 삭제, `1~2인 차박` 표현 수정 |
| 3 | **수용** | A1638 근거 없는 표현 삭제 및 치수 수치 기반 `recommendReason` 수정 |
| 4 | **수용** | 오늘 사실 파일·원문에서 가격·사양 재확인된 A1638·A1695 조회일 `2026-12-14` 갱신 |
| 5 | **부분 수용** | 샤오미 문구 수정안·`## 안전·관리` 문장 반영. `priceKrw: null` 은 브라우저 차단·국내 정식 판매처 미발견으로 유지 |
| 6 | **수용** | RIVER 2 `## 대안` 사족 삭제, `입문용` 삭제, 정격 300W·크기·무게 표·인용 추가, 미사용 하이마트 출처 제거 |
| 7 | **수용** | DELTA 2 Max 용도 추측 제거, RIVER 2(256Wh) 대비 8배 서술, AC 2400W(X-Boost 3400W) 인용 추가, 항공 규정 문구 정렬 |
| 8 | **수용(조사 보고)** | 100~160Wh 국내 정식 판매 후보 4종 조사 완료(문서 미반영, 후보만 보고) |
| 9 | **수용** | `anc-headphones.json` 보스 QC 울트라 2세대·소니 XM6 `## 대안` 에 `**소니 WH-1000XM5**(약 250g)` 반영 |

### 1. 앤커 랩탑 A1695 `description` 첫 불릿 — 수용
- 변경 후 (`description`):
  - `- **25000mAh 용량과 165W 출력**: 25000mAh 용량에 최대 165W 출력을 표기합니다 [1][2].`

### 2. A1695 "AC 콘센트 미지원" 불릿 및 주변 문구 — 수용
- 변경 후 (`description` 첫 불릿 둘째 줄):
  - `- **C타입 케이블 일체형**: 본체에 C타입 케이블이 일체형으로 구성되어 있습니다 [2].`
- 변경 후 (`## 사기 전 꼭 걸리는 점`):
  - `- **AC 콘센트 출력 표기 없음**: 판매 페이지 텍스트에서 AC 출력은 확인되지 않아, 가정용 플러그 기기는 연결 방법을 판매처에 확인합니다 [1][2].`
- 변경 후 (`recommendReason`):
  - `10만 원 이하 예산에서 25000mAh 용량과 165W 고출력, 일체형 USB-C 케이블을 함께 챙기고 싶은 1~2인 차박용으로 찾는 분께 맞습니다. AC 콘센트가 필요하면 에코플로우 RIVER 2 같은 AC 출력 제품으로 올라가야 합니다.`

### 3. A1638 첫 불릿 및 `recommendReason` — 수용
- 변경 후 (`description`):
  - `- **10000mAh 용량에 45W 출력**: 10000mAh 용량에 최대 45W 출력을 지원합니다 [1][2].`
- 변경 후 (`recommendReason`):
  - `82 x 36 x 51mm 크기의 230g 경량·45W 보조배터리를 가벼운 당일·1박 차박용으로 찾는 분께 맞습니다. 여러 기기를 오래 충전하려면 25000mAh 급이 낫습니다.`

### 4. A1638·A1695 조회일 `2026-12-14` 갱신 — 수용
- 오늘(`2026-12-14`) `collect-facts.py` 및 원문 확인에서 코스트코 `51,990원`·`89,990원` (`주장가격표시=True`)과 앤커코리아 `판매가 69,990원 할인가 59,900원`·`판매가 149,990원 할인가 99,900원` (`FOUND`) 모두 재확인되어 다음을 갱신했습니다.
  - A1638 `가격 기준:`: `코스트코 코리아 51,990원 / 앤커코리아 공식몰 할인가 59,900원(정가 69,990원), 조회일 2026-12-14`
  - A1638 `sources[0..1].accessedAt`: `"2026-12-14"`
  - A1695 `가격 기준:`: `코스트코 코리아 89,990원 / 앤커코리아 공식몰 할인가 99,900원(정가 149,990원), 조회일 2026-12-14`
  - A1695 `sources[0..1].accessedAt`: `"2026-12-14"`
  - 참고: 샤오미는 가격 재확인이 안 되어 기존 `조회일 2026-12-04` 를 유지했습니다.

### 5. 샤오미 67W 보조배터리 20000mAh 문구 수정 및 가격 조사 — 부분 수용
- 문구 반영 (`git diff` 기준):
  - `## 사기 전 꼭 걸리는 점`: `- **공식몰 정적 페이지에서 가격 미확인**: 공식몰 페이지 텍스트에서 가격을 확인하지 못했습니다. 구매 시점에 판매처에서 가격을 직접 확인합니다 [1].`
  - `## 안전·관리` 추가: `- 충전 중에는 자리를 비우지 말고, 이상 발열이나 부풀음이 생기면 즉시 사용을 중단합니다.`
- `priceKrw: null` 유지 사유 (브라우저·판매처 조사 결과):
  - Orca 브라우저로 `https://www.mi.com/kr/product/xiaomi-67w-power-bank-20000-integrated-cable/` 및 `/buy/` 경로를 직접 열었으나 두 URL 모두 Akamai(`errors.edgesuite.net`) `Access Denied` 가 반환되어 가격을 확인할 수 없었습니다.
  - 코스트코(`costco.co.kr`)·롯데하이마트(`e-himart.co.kr`)·컴퓨존(`compuzone.co.kr`) 검색에서도 `PB2067` 국내 정발 판매 페이지를 찾지 못했습니다.
  - 11번가(`https://www.11st.co.kr/products/8865930774`)에서 42,800원 판매 글이 검색되었으나 `robots=False` 이며 상품명·안내가 해외 유통 기준(`CCC인증`) 표기여서 국내 정식 판매가 근거로 넣지 않고 `priceKrw: null` 로 유지했습니다.

### 6. RIVER 2 `## 대안` 정리 및 사양·출처 보강 — 수용
- 삭제·정리 (`git diff` 기준):
  - `## 대안` 마지막 문장("재택 작업용 노트북은 작업용 노트북 상황 갤러리에서 함께 고를 수 있습니다.") 삭제:
    `- 가족 단위 캠핑이나 비상 전원 겸용으로 훨씬 큰 용량이 필요하면 **에코플로우 DELTA 2 Max**로 올라가야 하고, 휴대용 USB 충전만 필요하다면 **앤커 랩탑 파워뱅크 (A1695)**로 충분합니다.`
  - `recommendReason` 에서 `"입문용 "` 삭제:
    `차박에서 조명·스마트폰·노트북 정도를 돌릴 수 있는 256Wh 소형 파워뱅크를 찾는 분께 맞습니다. 대형 가전이나 장박용 전력이 필요하면 DELTA 2 Max 같은 대용량 모델이 낫습니다.`
- 완결성 보강 및 미사용 출처 정리:
  - 미사용 롯데하이마트 출처(`goodsNo=0066533061`)와 해당 `evidence` 제거, 대한민국 정책브리핑 출처를 `[2]` 로 번호 정렬(출처 2개 유지: 코스트코 `[1]`, 대한민국 정책브리핑 `[2]`).
  - `specSummary`: `"용량 256Wh, 정격 출력 300W(최대 600W 기기 지원), 최대 5개 기기 동시 사용, 크기 L 245 x W 214 x H 142mm, 무게 3.5kg"`
  - `## 상세 사양` 표에 `| 용량 / 정격 출력 | 256Wh / 300W | [1] |`, `| 크기 / 무게 | L 245 x W 214 x H 142mm / 3.5kg | [1] |` 추가.
  - 코스트코 `evidence` 2건 추가(`용량: 256Wh \n\t출력: 300W`, `제품: L 245 x W 214 x H 142mm, 3.5kg` — `collect-facts.py` 모두 `FOUND`).
  - `## 사기 전 꼭 걸리는 점` 항공 불릿도 7번과 맞춤:
    `- **항공기 기내 반입 금지 (160Wh 초과)**: 256Wh 대용량 배터리로 160Wh 초과 기내 반입 금지 기준을 넘으므로 항공 이동 전 항공사 규정을 먼저 확인합니다 [1][2].`

### 7. DELTA 2 Max 근거 없는 용도 서술 제거 및 출력 사양 보강 — 수용
- 변경 후 (`git diff` 기준):
  - `description` 첫 불릿: `- **2048Wh 대용량**: 256Wh 인 RIVER 2 의 8배인 2048Wh 대용량입니다 [1].`
  - `recommendReason`: `2048Wh 급 대용량 전원이 필요한 분께 맞습니다. 23kg 무게와 큰 부피가 부담스럽다면 RIVER 2 급 소형 파워뱅크가 낫습니다.`
  - 항공 불릿: `- **항공기 기내 반입 제한 초과 (160Wh 초과)**: 2048Wh 대용량 배터리로 160Wh 이하만 기내 반입 가능하다는 안내를 크게 넘으므로, 항공 이동 전 항공사 규정을 확인합니다 [1][3].`
  - `specSummary`: `"용량 2048Wh, AC 출력 2400W(X-Boost 최대 3400W), 크기 497 x 242 x 305mm, 무게 약 23kg"`
  - `## 상세 사양` 표에 `| AC 출력 | 정격 2400W (X-Boost 최대 3400W) | [1][2] |` 추가.
  - 출처 `[1]`(코스트코 `용량 : 2048Wh \n\t출력 : 2400W`) 및 기존 미사용 출처 `[2]`(EcoFlow US `"with a large 2400W AC output. Plus, with X-Boost proprietary technology, run appliances with an output of up to 3400W."`) `evidence` 추가.

### 8. 100~160Wh 국내 정식 판매 보조배터리 후보 조사 — 수용 (후보 보고, 문서 미반영)

| 순위 | 제품명 (모델) | 용량 / 출력 | 확인 가격 / 국내 판매처 | KC 인증 확인 상태 | 비고 (`robots` · 정적 HTML 확인 여부) |
|---|---|---|---|---|---|
| 1 | **유그린 넥소드 300W 48000mAh 파워뱅크** (`U-25286` / `PB770`) | 48,000mAh (153.6Wh 급 LiFePO4), 최대 300W (USB-C 140W) | 189,000원 (KWshop) / 183,500원·189,000원 (컴퓨존) | KWshop 상세에 `XU103175-24004C` 표기 | `kwshop.co.kr/goods/view?no=51045`, `compuzone.co.kr` 모두 HTTP 200·`robots=True`. 단 정적 HTML 에 `Wh` 수치가 없어 `ugreen.com` (HTTP 429) 브라우저 확인 또는 공식 설명서 대조 필요. 18만원대라 BUDGET(5~9만원)과 MID(29만원) 사이 가교 역할에 가장 적합 |
| 2 | **포유디지탈 아이뮤즈 루트웨이 휴대용 파워뱅크** (`PB205W`) | 153.6Wh (`12.8V 12,000mAh`), 크기 204×102×188mm, 무게 2.17kg | 179,000원 (정가 219,000원, 아이뮤즈 공식몰) | 페이지 표기에 `안전인증번호 본체 : 대상 아님` (전용 어댑터 별도 인증 표시) | `m.shop.imuz.com/goods/goods_view.php?goodsNo=1709293395` HTTP 200·`robots=True`, 정적 HTML 에 `153.6Wh`·가격·무게 직접 노출. 다만 본체 KC 대상 여부(직류전원 153.6Wh 기준) 확인 후 채택 판단 필요 |
| 3 | **쿡테크 30 파워뱅크 40000mAh 300W** (`P01` / No.30) | 40,000mAh (144Wh 급), 최대 300W | 약 229,000원대 (공식 총판 유통가 검색 기준) | 국내 공식 수입사(엠피맨코리아) 정식 KC 인증 유통으로 검색됨 | `cuktech.kr/` 메인은 HTTP 200·`robots=True` 이나 상품 상세(`cuktech.kr/products/cuktech-p-series-40000mah-300w-power-bank`)가 HTTP 429. 다음 단계 채택 시 브라우저로 상품 페이지 직접 확인 필요 |
| 4 | **알로코리아 대용량 22.5W 고속충전 보조배터리 30000mAh** (`allo3007PD`) | 30,000mAh (3.7V 환산 111Wh 급), 22.5W, 68×147×42mm / 605g | 32,900원 (정가 39,900원, 컴퓨존) | 컴퓨존 상세에 `XU103245-24004` 표기 | `compuzone.co.kr/product/product_detail.htm?ProductNo=1172267` HTTP 200·`robots=True`. 100Wh 초과 KC 정발 제품이지만 3만 원대·22.5W 저출력이라 MID 브릿지보다는 대용량 BUDGET 성격 |

- **요약 판단**: MID 공백(현재 74~90Wh 대 BUDGET → 256Wh RIVER 2 사이)을 메우는 **140~160Wh·18~23만 원대 국내 정발 후보**는 **유그린 PB770(U-25286)**·**아이뮤즈 PB205W**·**쿡테크 30** 3종이 확인되었습니다.

### 9. `anc-headphones.json` 대안 문장 2곳 — 수용
- **보스 QC 울트라 헤드폰 2세대** (`## 대안`, 302행):
  - `- 더 넓은 이어패드 내부 공간을 원하면 **소니 WH-1000XM5**(약 250g)가 낫고, 최신 소니 코덱(LC3)까지 원하면 **소니 WH-1000XM6**가 대안입니다.`
- **소니 WH-1000XM6** (`## 대안`, 355행):
  - `- 이어패드 내부 공간 여유를 원하면 **소니 WH-1000XM5**(약 250g)가 낫고, 보스 특유의 착용감·휴대성을 선호하면 **보스 QC 울트라 헤드폰 2세대**가 대안입니다.`
- 근거 확인: 같은 파일 **소니 WH-1000XM5** `evidence` 에 `"무게는 약 250 g이라서 오랜 시간 착용하더라도 부담스럽지 않았습니다."` 인용이 이미 포함되어 있어 `(약 250g)` 숫자 문장으로 맞췄습니다.

---

## 검증 결과 (최종 수정 후 실행)

1. **`npm --prefix /Users/macmini/Lifipedia run content:check -- content/camping-power.json content/anc-headphones.json`**
   - `content/camping-power.json`: **오류 0, 경고 1** (`에코플로우 DELTA 2 Max (2048Wh)`: 같은 파일 RIVER 2 를 가리키는 `256wh`)
   - `content/anc-headphones.json`: **오류 0, 경고 4** (기존 `50시간`·`30시간` 2건 + 이번 9번에서 추가한 sibling XM5 무게 `250g` 2건)
2. **`cd /Users/macmini/Lifipedia && python3 scripts/collect-facts.py content/camping-power.json`**
   - 출처·구매링크 **11/11 HTTP 200**, `evidence` **23/23 FOUND, NOT_FOUND 0**

---

## 열어 본 URL · 못 연 URL

- **HTTP 직접 확인 (`urllib` / `collect-facts.py`)**
  - 기존 출처 11개 URL: `costco.co.kr` (`698283`, `698278`, `666393`, `682243`), `ankerkorea.co.kr` (`product_no=59`, `product_no=30`), `mi.com/kr` (`xiaomi-67w-power-bank-20000-integrated-cable/`, `/specs`), `ecoflow.com/us/delta-2-max-portable-power-station`, `korea.kr` (`148939812`, `148963434`) — 모두 HTTP 200
  - 후보·대체처 조사(HTTP 200, `robots=True`): `kwshop.co.kr/goods/view?no=51045`, `compuzone.co.kr/product/product_detail.htm?ProductNo=1383179`, `compuzone.co.kr/product/product_detail.htm?ProductNo=1172267`, `compuzone.co.kr/product/product_detail.htm?ProductNo=1115637`, `m.shop.imuz.com/goods/goods_view.php?goodsNo=1709293395`, `cuktech.kr/`, `e-himart.co.kr/app/goods/goodsDetail?goodsNo=0066533061`
- **Orca 브라우저로 직접 연 URL**
  - `https://www.mi.com/kr/product/xiaomi-67w-power-bank-20000-integrated-cable/` → Akamai `Access Denied` (`errors.edgesuite.net`)
  - `https://www.mi.com/kr/product/xiaomi-67w-power-bank-20000-integrated-cable/buy/` → Akamai `Access Denied` (`errors.edgesuite.net`)
- **못 연 URL**
  - `https://www.mi.com/kr/product/xiaomi-67w-power-bank-20000-integrated-cable/` 및 `/buy/`: 브라우저에서도 서버 `Access Denied`
  - `https://cuktech.kr/products/cuktech-p-series-40000mah-300w-power-bank`: HTTP 429 (`Too Many Requests`)
  - `https://www.ugreen.com/products/ugreen-300w-power-bank-48000mah`: HTTP 429 (`Too Many Requests`)
  - `https://www.11st.co.kr/products/8865930774`: `robots=False` + 해외 유통(`CCC인증`) 표기 확인 후 제외

## 못 한 일과 이유

- **샤오미 67W 보조배터리 20000mAh `priceKrw` 채우기**: 샤오미 공식몰 상품·구매 페이지가 브라우저에서도 `Access Denied` 로 차단되고 코스트코·하이마트·컴퓨존에서 국내 정발 단품 페이지가 확인되지 않아 `null` 로 유지했습니다.
- **유그린 PB770·쿡테크 30 공식 Wh 스펙 페이지 브라우저 확인**: 이번 8번 지시가 후보 조사 보고(문서 미반영)까지였으므로 정적 HTTP 429 인 해외/공식 상세 페이지는 브라우저로 추가 수집하지 않고 다음 채택 시점에 확인하도록 남겼습니다.
