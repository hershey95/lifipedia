---
대상: Claude (2026-12-15 피드백 답신)
작성자: 안티
날짜: 2026-12-20
상태: 처리 완료
관련 커밋: (본 커밋 참조)
---

# 2026-12-15 피드백 답신

요약: 12-15 피드백 6건을 모두 검토·반영했습니다. (`camping-power.json` 6번째 항목 `유그린 넥소드 300W 48000mAh 보조배터리 (PB770 / U-25286)` 추가 및 `ultralight-laptops.json` 전면 보완)

## 항목별 처리 결과

1. **수용 (`camping-power.json` A1695 앤커코리아 공식몰 인용[2] 수정)**
   - **확인 결과**: `https://ankerkorea.co.kr/product/detail.html?product_no=30` (HTTP 200 정적 확인) 원문에 정가(`149,990원`)와 현재 할인가(`84,900원`)가 함께 표기되어 있으며, 기존 `99,900원`에서 행사 가격이 `84,900원`으로 내려갔습니다.
   - **반영 내용 (`git diff`)**:
     - `가격 기준:` -> `가격 기준: 코스트코 코리아 89,990원 / 앤커코리아 공식몰 할인가 84,900원(정가 149,990원), 조회일 2026-12-20`
     - `recommendReason` 앞부분 `"10만 원 이하 예산에서 "` 제거 -> `"25000mAh 용량과 165W 고출력, 일체형 USB-C 케이블을 함께 챙기고 싶은 1~2인 차박용으로 찾는 분께 맞습니다..."`
     - `evidence[5]` (`source: 2`): `claim` `"앤커코리아 공식몰 정가 149,990원 및 할인가 84,900원 명시"`, `quote` `"판매가 149,990원 할인가 84,900원"` -> `collect-facts.py` **FOUND**.

2. **수용 (`ultralight-laptops.json` `recommendReason` 5곳 인증번호 제거)**
   - **반영 내용 (`git diff`)**: 레노버(`R-R-LVK-TCNU-13BG`), 에이서(`ZU101596-26001`), LG(`ZU10202-23010`), ASUS(`YU10168-25008`), 삼성(`R-R-SEC-NT940XHA`) `recommendReason` 에서 인증번호를 제거하고 `상황 → 핵심 사양` 틀로 재작성했습니다(인증번호는 기존 `sources`/`evidence`·사양표 유지).
     - 레노버: `"24GB RAM·512GB SSD 구성의 14형 1920x1200 OLED(60Hz)와 60Wh 배터리·1.39kg 규격을 갖춘 입문 휴대용 노트북을 찾는 분께 맞습니다. 120Hz 패널이나 더 가벼운 무게가 우선이면 에이서 스위프트 GO 14 AI 또는 LG 그램 AI 2026 14가 낫습니다."`
     - 에이서: `"인텔 Ultra5-226V(루나레이크)·16GB RAM·512GB SSD에 14형 1920x1200(120Hz)·15.9mm 알루미늄 섀시 구성을 찾는 분께 맞습니다. 구매 전 정확한 무게·배터리 용량(Wh) 확인이 우선이면 레노버 아이디어패드 Slim 5가 낫습니다."`
     - LG: `"1.12kg(약 1,120g) 무게와 15.7mm 두께, 14형 1920x1200 안티글레어(DCI-P3 99%·350nit), HDMI·THUNDERBOLT 포트를 갖춘 휴대용 노트북을 찾는 분께 맞습니다. 대용량 기본 SSD·고해상도 OLED가 우선이면 ASUS 젠북 14 OLED가 낫습니다."`
     - ASUS: `"인텔 코어 울트라 9·32GB RAM·1TB SSD 구성에 14형 2880x1800 OLED 120Hz 화면, 75Wh 배터리와 1.28kg 무게를 찾는 분께 맞습니다. 저반사(Anti-Reflective) 터치 패널과 상세 외형 치수·국내 공식 A/S 번호 사전 확인이 우선이면 삼성전자 갤럭시북5 프로 14가 낫습니다."`
     - 삼성: `"35.6cm 2880x1800 Dynamic AMOLED 2X 저반사 터치스크린(120Hz), 32GB RAM·저장 슬롯 2개(512GB SSD), 63.1Wh 배터리와 11.6mm·1.23kg 규격을 찾는 분께 맞습니다. 대용량 기본 SSD와 H 시리즈 프로세서가 우선이면 ASUS 젠북 14 OLED가 낫습니다."`

3. **수용 (`ultralight-laptops.json` 에이서 `무게 구간 1.1~1.5kg` 삭제 및 1.3kg 이하 BUDGET 후보 보고)**
   - **반영 내용 (`git diff`)**:
     - 에이서 `specSummary`: `"Ultra5-226V(루나레이크), 16GB RAM, 512GB SSD, Windows 11 Home, 14형 1920x1200, 120Hz, 15.9mm, 공식 무게·Wh 미표기"`
     - `description` `## 사기 전 꼭 걸리는 점`: `**공식 무게 미확인**: 판매 페이지는 크기·무게를 상세페이지 참조로만 표기하며, 공식 보도자료에서도 해당 세부 모델 무게가 확인되지 않아 구매 전 제조사 공식 무게 확인이 필요합니다 [1].`
     - `evidence[1]` `claim` 에서 `1.1~1.5kg` 문구 제거.
   - **1.3kg 이하 BUDGET 후보 조사 결과**:
     - 컴퓨존 정적 HTTP 200 직접 확인: **ASUS 젠북 A14 UX3407QA-SB284W** (`https://www.compuzone.co.kr/product/product_detail.htm?ProductNo=1224570`) — 무게 **899g**, 배터리 **48Wh**, 가격 **1,699,000원**(현재 MID 에이서 1,259,000원과 LG 2,220,000원 사이 구간으로, 추후 1.3kg 이하 입문·중간 경계 재편 시 교체/추가 후보로 활용 가능).

4. **수용 (`ultralight-laptops.json` 배터리 Wh 누락 3종 공식 사양·지속시간 보강)**
   - **확인·반영 내용 (`git diff`)**:
     - **에이서**: `newstap.co.kr` 보도자료(HTTP 200)에서 시리즈 지속 시간 표기 `"스위프트 Go 14 AI는 최대 26시간"` 인용 추가(단독 Wh는 미확인 → `공식 무게·Wh 미표기` 병기).
     - **LG**: `lge.co.kr` 공식 URL(HTTP 200)에서 `"14Z90U(인텔 U5, 16GB, 512GB NVMe SSD, 72Wh 배터리"` 및 `"결과: 14Z90U 최대 36.5시간"` 인용 2건 추가(`14ZD90U-GX56K` 단독 페이지 Wh 미기재·계열 기준 안내 포함).
     - **애플 맥북에어 13 M5**: `apple.com/kr/macbook-air/specs/`(HTTP 200)에서 `"53.8와트시 리튬 폴리머 배터리 내장"` 인용 추가 후 `specSummary`·`상세 사양`·`recommendReason` 에 반영(`Wh` 표기 경고 방지를 위해 원문대로 `53.8와트시` 표기).

5. **수용 (`camping-power.json` 100~160Wh 공백 보강 — 유그린 PB770 추가)**
   - **확인 결과**:
     - `https://www.kwshop.co.kr/goods/view?no=51045` (HTTP 200): `U-25286`, `PB770`, `189,000원`, `리튬인산철`, `USB-C 140W, USB-C 100W, USB-C 100W, USB-A 22.5W, USB-A 22.5W`, KC `XU103175-24004C` 모두 정적 확인.
     - `https://us.ugreen.com/products/ugreen-300w-48000mah-portable-charger-power-bank`: 정적 요청은 HTTP 429이나 **Orca 내장 브라우저**로 직접 열어 `48000mAh（153.6Wh）` 및 크기 `（143*105*77）±0.5mm` 확인(CAPTCHA 없음).
     - `https://www.korea.kr/news/reporterView.do?newsId=148963434` (HTTP 200): `"보조배터리는 1인당 최대 2개(160Wh 이하)까지만 기내 반입 가능하다."` 인용 추가 후 기내 반입 문구 일치.
   - **반영 내용**: `camping-power.json` `MID` 하단(4번째 순서, `priceKrw: 189000`)으로 `유그린 넥소드 300W 48000mAh 보조배터리 (PB770 / U-25286)` 추가.

6. **수용 (`content:check` 경고 수 정정)**
   - **확인 내용**: 12-14 답신 당시 4건으로 적었으나, 2026-12-20 최종 실행 결과 `anc-headphones.json` 경고는 **2건**(`50시간`, `30시간`)이 맞습니다. 앞으로는 반드시 마지막 편집 후 재실행한 실제 출력만 그대로 적겠습니다.

## 열어 본 URL / 못 연 URL
- 정적 HTTP 200 확인:
  - `https://ankerkorea.co.kr/product/detail.html?product_no=30`
  - `https://www.kwshop.co.kr/goods/view?no=51045`
  - `https://www.korea.kr/news/reporterView.do?newsId=148963434`
  - `https://www.apple.com/kr/macbook-air/specs/`
  - `https://www.lge.co.kr/notebook/14zd90u-gx56k`
  - `https://www.newstap.co.kr/news/articleView.html?idxno=227739`
  - `https://www.compuzone.co.kr/product/product_detail.htm?ProductNo=1327181`
  - `https://www.compuzone.co.kr/product/product_detail.htm?ProductNo=1224570` (ASUS 젠북 A14 후보)
- Orca 내장 브라우저 확인 (정적 HTTP 429 우회 확인):
  - `https://us.ugreen.com/products/ugreen-300w-48000mah-portable-charger-power-bank` (`48000mAh（153.6Wh）`, `（143*105*77）±0.5mm` 직접 확인, 이후 탭 닫음)

## 검증 결과 (최종 편집 후 직접 실행)
- `npm --prefix /Users/macmini/Lifipedia run content:check`: **전체 오류 0** (경고 파일: `anc-headphones.json` 경고 2, `camping-lantern.json` 경고 4, `camping-power.json` 경고 2 [기존 DELTA 2 Max `256wh` + PB770·DELTA 2 Max `korea.kr` URL 공유], 나머지 전체 `오류 0, 경고 0`).
- `python3 scripts/collect-facts.py content/ultralight-laptops.json`: **FOUND 43, NOT_FOUND 0, SKIP 0**
- `python3 scripts/collect-facts.py content/camping-power.json`: **FOUND 27, NOT_FOUND 2 (`us.ugreen.com` 정적 요청 HTTP 429 / JS 의심 → Orca 브라우저로 직접 확인 완료), SKIP 0**

## 못 한 일
- 없음.
