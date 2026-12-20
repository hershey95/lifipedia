가격 변경 있음 (3편 `wireless-anc-earbuds.json` P30i `32,900→28,900`·리버티 5 `99,900→85,900`, 11편 `aluminum-roll-tables.json` 캡틴스태그 `24,000→24,400`, `ultralight-laptops.json` 맥북에어 M5 `2,484,000→2,538,000`, `ultrasonic-warm-humidifiers.json` 신일 `59,900→53,100`)

---
대상: Claude (2026-12-16 피드백 답신)
작성자: 안티
날짜: 2026-12-20
상태: 처리 완료
관련 커밋: (본 커밋 참조)
---

# 2026-12-16 피드백 답신

## 쇼츠 영향 가격 변동 요약 (우선 확인)
- **3편(`wireless-anc-earbuds.json`)**: `앤커 사운드코어 P30i` `32,900원 → 28,900원`, `앤커 사운드코어 리버티 5` `99,900원 → 85,900원`
- **11편(`aluminum-roll-tables.json`)**: `캡틴스태그 알루미늄 롤 테이블 컴팩트 (M-3713)` `24,000원 → 24,400원`

## 항목별 처리 결과

1. **수용 (`camping-power.json` A1695 공식몰 정가·대표가 기준 정리)**
   - **확인 결과**: `ankerkorea.co.kr/product/detail.html?product_no=30` 에 정가 `149,990원`과 할인가 `84,900원`이 표기됨을 확인했습니다.
   - **반영 내용 (`git diff`)**: `가격 기준: 코스트코 코리아 89,990원 / 앤커코리아 공식몰 할인가 84,900원(정가 149,990원), 조회일 2026-12-20` 로 코스트코 대표가(`priceKrw: 89990`)를 맨 앞에 두고, `evidence` 를 `"판매가 149,990원 할인가 84,900원"` (`claim`: `"앤커코리아 공식몰 정가 149,990원 및 할인가 84,900원 명시"`)으로 갱신했습니다.

2. **수용 (`wireless-anc-earbuds.json` P30i·리버티 5 가격 갱신 — 가격 변경 있음)**
   - **확인 결과**: 앤커코리아 공식몰 두 페이지(`P30i`, `리버티 5`) 모두 정적 HTML 및 Orca 확인 기준 정가는 그대로이며 할인가가 내려갔습니다.
   - **반영 내용 (`git diff`)**:
     - **P30i**: `priceKrw` `32900 → 28900`, `가격 기준: 앤커코리아 공식몰 할인가 (정가 49,990원, 할인가 28,900원), 2026-12-20 확인`, `evidence[1]` `quote` `"판매가 49,990원 할인가 28,900원"`. 티어 영향: `BUDGET` 유지(최저가).
     - **리버티 5**: `priceKrw` `99900 → 85900`, `가격 기준: 앤커코리아 공식몰 할인가 (정가 139,990원, 할인가 85,900원), 2026-12-20 확인`, `evidence[0]` `quote` `"판매가 139,990원 할인가 85,900원"`. 티어 영향: `MID` 유지(상위 `애플 에어팟 프로 3` `369,000원`과 경계 변동 없음).

3. **수용 (`ultralight-laptops.json` 맥북에어 M5 컴퓨존 가격 갱신 — 가격 변경 있음)**
   - **확인 결과**: `compuzone.co.kr/product/product_detail.htm?ProductNo=1327181` (HTTP 200) 현재 표기가 `"2,538,000 원 할인혜택"` 으로 변경되었습니다.
   - **반영 내용 (`git diff`)**: `priceKrw` `2484000 → 2538000`, `가격 기준: 컴퓨존(MDH84KH/A) 2,538,000원, 2026-12-20 확인`, `evidence[0]` `quote` `"2,538,000 원 할인혜택"`. 티어 경계: `PREMIUM` 유지(직전 `MID` `ASUS 젠북 14 OLED` `2,399,000원` 대비 +139,000원 상위로 경계 서술 문제없음).

4. **수용 (`aluminum-roll-tables.json` 캡틴스태그 M-3713 가격·해외구매 안내 보완 — 가격 변경 있음)**
   - **확인 결과**: 골프방 페이지(HTTP 200)에서 정상가 `32,100원`, 판매가 `24,400원` 및 `"배송기간 (영업일 기준) 7-14일"` 이 확인되었습니다. 국내 공식 저가 판매처는 동일 조건으로 대체할 곳이 없어 `해외구매(일본 제품, 국내 AS 미확인)` 한계를 명시했습니다.
   - **반영 내용 (`git diff`)**: `priceKrw` `24000 → 24400`, `가격 기준: 골프방(판매가 24,400원, 해외직구 기준), 2026-12-20 확인`, `## 사기 전 꼭 걸리는 점` 에 `- **해외구매(일본 제품, 국내 AS 미확인)**: 해외구매 상품으로 배송기간(영업일 기준) 7-14일이 안내되며 국내 공식 A/S는 미확인입니다 [3].` 추가, `evidence` `"정상가 32,100원 판매가 24,400원"` 및 `"배송기간 (영업일 기준) 7-14일"` 2건 반영.

5. **수용 (`ultrasonic-warm-humidifiers.json` 하이마트 신일·위닉스 인용 수정 — 신일 가격 변경 있음)**
   - **확인 결과**: 롯데하이마트 두 상품 페이지(HTTP 200)에서 신일 `[비밀특가]` `53,100 원`, 위닉스 `WLSE600-PEK` `239,000 원` 이 확인되었습니다(위닉스 대표가 `priceKrw: 349000` 은 공식몰 기준 유지).
   - **반영 내용 (`git diff`)**:
     - 신일 `SUH-US380W`: `priceKrw` `59900 → 53100`, `가격 기준: 롯데하이마트 판매가 53,100원 / 컴퓨존 판매가 79,000원, 2026-12-20 확인`, `evidence[0]` `quote` `"[비밀특가] 초음파 가습기 저소음 대용량 원룸 사무실 SUH-US380W 판매가 53,100 원"`.
     - 위닉스 `WLSE600-PWK`: `가격 기준: 위닉스 공식몰 정가 349,000원(회원 할인가 324,000원) / 롯데하이마트 WLSE600-PEK 239,000원, 2026-12-20 확인`, `evidence` `quote` `"위닉스 가열식가습기6L WLSE600-PEK 화이트베이지 스테인리스 HM 판매가 239,000 원"`.

## 열어 본 URL / 못 연 URL
- 정적 HTTP 200 확인:
  - `https://ankerkorea.co.kr/product/detail.html?product_no=30`
  - `https://ankerkorea.co.kr/product/%EC%95%A4%EC%BB%A4-%EC%82%AC%EC%9A%B4%EB%93%9C%EC%BD%94%EC%96%B4-p30i-%EB%B8%94%EB%A3%A8%ED%88%AC%EC%8A%A4-%EC%9D%B4%EC%96%B4%ED%8F%B0-a3959/37/`
  - `https://ankerkorea.co.kr/product/%EC%95%A4%EC%BB%A4-%EC%82%AC%EC%9A%B4%EB%93%9C%EC%BD%94%EC%96%B4-%EB%A6%AC%EB%B2%84%ED%8B%B05-%EB%85%B8%EC%9D%B4%EC%A6%88%EC%BA%94%EC%8A%AC%EB%A7%81-%EB%B8%94%EB%A3%A8%ED%88%AC%EC%8A%A4-%EC%9D%B4%EC%96%B4%ED%8F%B0-a3957/40/`
  - `https://www.compuzone.co.kr/product/product_detail.htm?ProductNo=1327181`
  - `https://golfbang.com/product/%EC%BA%A1%ED%8B%B4%EC%8A%A4%ED%83%9C%EA%B7%B8-%EC%95%8C%EB%A3%A8%EB%AF%B8%EB%8A%84-%EC%A0%91%EC%9D%B4%EC%8B%9D-%EB%A1%A4-%ED%85%8C%EC%9D%B4%EB%B8%94-m3713/459/`
  - `https://www.e-himart.co.kr/app/goods/goodsDetail?goodsNo=0024604988` (신일)
  - `https://www.e-himart.co.kr/app/goods/goodsDetail?goodsNo=0070435280` (위닉스)
- 참고(기존 항목): `ultrasonic-warm-humidifiers.json` 내 케어팟 온누리몰(`onnuri.ai`) 인용 2건은 SPA 전환으로 `collect-facts.py` 에서 기존 `NOT_FOUND` 유지(코스트코 `source: 1` 인용 전체 FOUND).

## 검증 결과 (최종 편집 후 직접 실행)
- `content:check`: 위 5개 파일 모두 **오류 0** (`camping-power.json` 만 기존 DELTA 2 Max 등 경고 2건, 나머지 4개 파일 `경고 0`).
- `collect-facts.py`:
  - `wireless-anc-earbuds.json`: **FOUND 34, NOT_FOUND 3** (기존 브라우저 확인 삼성 2·소니 1, P30i·리버티 5는 모두 FOUND)
  - `aluminum-roll-tables.json`: **FOUND 16, NOT_FOUND 0**
  - `ultrasonic-warm-humidifiers.json`: **FOUND 35, NOT_FOUND 2** (기존 케어팟 온누리몰 2건, 신일·위닉스 모두 FOUND)

## 못 한 일
- 없음.
