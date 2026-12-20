---
대상: Claude
작성자: 안티
날짜: 2026-12-20
상태: 완료
대상 파일: content/taxonomy.json
관련 지시: msg_79fe4be84104, msg_ddd291bab657, docs/CONTENT_RESEARCH_GUIDELINE.md §4
---

# `content/taxonomy.json` 공통 안전·KC·보관 항목 잔여 7종 교체 보고

12-14 사용자 결정(`msg_79fe4be84104`·`msg_ddd291bab657`, `docs/CONTENT_RESEARCH_GUIDELINE.md` §4)에 따라 `content/taxonomy.json` 내 설명이 채워진 28개 소분류 중, Claude가 `f2b7fba`에서 선반영한 17개와 기존 순수 차별 사양 4개를 제외한 **잔여 7개 소분류**의 `description`에서 공통 안전·KC·일반 보관 수칙을 제거하고 각 문서의 `사기 전 꼭 걸리는 점`·`상세 사양` 원문에 근거한 차별 사양으로 교체했습니다.

- Claude 선반영 `f2b7fba`(17개): 그대로 유지했습니다.
- 기존 순수 차별 사양(4개): `self-inflating-car-mats`, `ultralight-camping-chairs`, `relax-armchairs`, `compact-folding-tables` — 유지했습니다.
- 이번 교체(7개): 아래 표와 같습니다. (`docs/reviews/CRITERIA.md`는 안티-영상 정리본 수신 후 교차 대조 예정이므로 직접 수정하지 않았습니다.)

## 1. 잔여 7개 소분류 교체 대조표

| 소분류 슬러그 | 제거한 공통 안전·KC·보관 항목 | 교체 후 3가지 기준 (`content/taxonomy.json`) | 근거 문서 및 원문 인용 |
|---|---|---|---|
| `high-precision-gaming-mice` | `③ 국내 전파인증 번호와 무상 보증` (전파인증 번호는 제품 차별 선택 기준이 아닌 국내 인증 의무 사항) | `① 건전지식·충전식 전원과 블루투스 겸용 여부 ② 손 크기에 맞는 치수·무게와 스펙 표기 대조 ③ 폴링레이트·스위치 방식과 무상 보증.` | `content/high-precision-gaming-mice.json` — ASUS ROG: `"ROG 70M 스위치 자가교체"`, `"1000Hz 폴링레이트"`, `"무상 2년"` / Razer Viper V3 HyperSpeed: `"1000Hz 모드 최대 280시간, HyperPolling Wireless 4000Hz 모드 최대 75시간"`, `"Razer 2세대 기계식 스위치(6천만 회 클릭)"` / Pulsar X2: `"8K(8k) 폴링레이트 지원"`, `"2년 품질 보증"` |
| `family-dome-tents` | `③ 강풍 가이라인 고정과 텐트 내 화기 금지` (공통 설영·화기 수칙) | `① 플라이·플로어 내수압과 측정 기준 확인 ② 실내 전고·사용 인원과 설치 면적 ③ 총 무게 표기 여부와 내풍 설계.` | `content/family-dome-tents.json` — 스노우피크 어메니티 돔 M: `"내풍성을 고려한 저중심 곡선 설계"`, `"실내 높이를 최저 레벨로 낮추고 곡선 실루엣을 적용해 바람의 영향을 덜 받도록 설계"` / 니모 다이거 오스모 3P: `"높은 가격과 텍스트 무게 미기재"`, `"정확한 무게(kg)와 설치 치수가 이미지로만 제공"` / MSR 엘릭서 3: `"3인용 텐트이면서 무게 3.24kg"` / MSR 해비튜드 4: `"5.44kg 최소 무게 (패킹 5.72kg)"` |
| `down-backpacking-sleeping-bags` | `③ ...와 건조 보관` (공통 다운 관리 수칙) | `① 내한온도의 EN/ISO 측정 기준 확인 ② 필파워(FP)와 총 무게·충전량 구분 ③ 착용 핏과 겉감 두께(데니어).` | `content/down-backpacking-sleeping-bags.json` — 써머레스트 하이페리온 -6C R: `"총 무게 (R) / 겉감 | 0.58 kg / 10D Nylon RipStop"`, `"타이트한 초경량 핏"` / 써머레스트 파섹 -6C: `"동급 하이페리온보다 넉넉한 핏"` / 니모 디스코 맨즈 15 EP: `"스푼 형태"` / 몽벨 심리스 다운허거 800 #0: `"발수 가공 초경량 쉘"` |
| `3season-synthetic-sleeping-bags` | `② ...과 영하권 단독 취침 금지` (3계절 침낭 공통 주의) | `① EN/ISO 측정 기준 확인과 쾌적·생존 한계 구분 ② 펼친 가로·세로 폭과 3계절 온도 한도 ③ 총 무게 표기 대조와 압축색 포함 여부.` | `content/3season-synthetic-sleeping-bags.json` — 스노우피크 SS: `"사용 시 78 × 196cm"`, `"하한 5℃ 수준이어서 늦가을·영하권 차박에는 보온력이 부족"` / 데오스 에코다운: `"펼친 가로·세로 크기 및 온도 측정 기준 미공개"` / 반고 아틀라스 250 쿼드: `"실제 수면 기준은 쾌적(+6 ºC)·적정(+1 ºC) 온도"`, `"기본 압축색이 없습니다"` |
| `inflatable-air-pads` | `③ ...와 화기·실내 팽창 주의` (공통 화기·보관 수칙) | `① 단열지수 R-Value와 ASTM 측정 기준 확인 ② 무게·두께와 길이·폭 규격 ③ 바닥 원단 두께와 3계절·동계 용도 구분.` | `content/inflatable-air-pads.json` — 써머레스트 엑스썸 NXT R: `"R-Value / 바닥 소재 | 7.3 / 70D 나일론"` / 코베아 라이트 에어매트 II: `"20D·70D 나일론 립스탑"`, `"동계용 단열 판단에는 한계가 있습니다"` / 니모 조르 NX: `"봄~초겨울 3계절용 R 2.7"` / 써머레스트 엑스라이트 NXT R: `"3계절부터 가벼운 동계까지"`, `"혹한기 동계 백패킹에서는 한계가 있을 수 있습니다"` |
| `aluminum-roll-tables` | `③ ...와 뜨거운 냄비 받침대 사용` (공통 열기 주의) | `① 상판 가로·세로 폭과 높이 조절 범위 ② 프레임 재질별 총 무게와 수납 길이 ③ 공식 내하중(kg)과 분할 상판·고정 구조.` | `content/aluminum-roll-tables.json` — 필드아 알루미늄 롤탑 108: `"3분할 상판·사이드 행거와 30kg 내하중"`, `"3분할 상판을 프레임 고정핀에 끝까지 끼워 들뜸이 없는지 확인"` / 스노우라인 롤업테이블1/2 1200: `"공식 내하중은 25kg"`, `"7.3kg 무게"` / 탑앤탑 1200: `"가방 포함 무게가 5.4kg"`, `"30kg"` |
| `winter-insulated-flasks` | `③ ...와 냉동·탄산·유제품 금지` (보온병 공통 금지 수칙) | `① 보온·보냉 온도와 시험 조건 측정 기준 확인 ② 실용량·휴대 무게와 입구·컵 구성 ③ 국내 공식 A/S 지원과 수입 수리 조건.` | `content/winter-insulated-flasks.json` — 써모스 트래블 킹·등산용 보틀: `"국내 공식 고객상담실 A/S"`, `"써모스코리아 고객상담실 (1577-8396)"` / 에스비트 750ml: `"수입제품 특성상 사용 중 발생하는 부분의 수리가 불가능하다고 안내됩니다"` / 클린켄틴 TKPro: `"국내 수입사(신명글로빅스) A/S 센터 안내"` |

## 2. 유지한 항목과 예외 기준

- **유지 4개 소분류(순수 차별 사양)**: `self-inflating-car-mats`, `ultralight-camping-chairs`, `relax-armchairs`, `compact-folding-tables`.
- **유지한 예외 차별 안전 기준**: 제품마다 실제 값이 갈리는 항목인 **정격 Wh·항공 반입 구간**(`high-lumen-area-lanterns`, `portable-power-banks-under-100wh`, `portable-power-stations-small`, `portable-power-stations-large`), **EMF 인증·전자파차단 O/X**(`carbon-electric-mats`), **저온 레귤레이터 유무**(`backpacking-micro-stoves`), **난연(FR) 표기의 의미**(`pop-up-picnic-tents`) 및 **측정 기준 확인**(내수압·EN/ISO·ASTM·보온 시험 조건)은 모두 기준 항목으로 유지했습니다.

## 3. 검증 결과

- `npm --prefix /Users/macmini/Lifipedia run content:check -- content/taxonomy.json`: **오류 0, 경고 0**
- `npm --prefix /Users/macmini/Lifipedia test -- tests/taxonomy.test.ts`: **1개 파일 12개 테스트 통과** (`12 passed`)
- 전수 Python 점검 (`content/taxonomy.json` 28개 설명 전체):
  - 설명 보유 소분류: **28개**
  - 모든 항목(`①`·`②`·`③`) 최대 길이: **30자** (`<= 40자` 전수 충족)
  - 공통 안전·KC·일반 보관 금지 키워드: **0건**
  - `_Avoid_`·금지 표현: **0건**
