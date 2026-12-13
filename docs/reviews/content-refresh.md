# 콘텐츠 리프레시 후보 감사 보고서 (`content/camping.json`, `content/camping-2.json`)

- 작성일: 2026-12-14
- 작성자: 안티 (Antigravity)
- 점검 기준: `npm run content:check`, `python3 scripts/collect-facts.py` 실측 및 `docs/CONTENT_RESEARCH_GUIDELINE.md` §4 현행 규칙(동일 유형 대안 일치·금지 표현·위키링크·측정 기준 표기·출처 검증 가능성)

---

## 1. 요약 표

| 파일 | `generatedAt` | 항목 수 | `content:check` 결과 | `collect-facts.py` 실측(2026-12-14) | 리프레시 우선순위 |
|---|---|---|---|---|---|
| `content/camping-2.json` | `2026-12-11` | 6 | 오류 0, 경고 0 | HTTP 200: 3건 / **HTTP 403: 5건** / **HTTP 429: 4건**<br>FOUND: 14건 / **NOT_FOUND: 28건** (6개 중 5개 항목 실패) | **P0 (최우선)** |
| `content/camping.json` | `2026-10-09` | 6 | 오류 0, **경고 1** | HTTP 200: 13건 / HTTP 403: 0건 / **HTTP 429: 2건**<br>FOUND: 17건 / NOT_FOUND: 0건 | **P1 (우선 정리)** |

---

## 2. `content/camping-2.json` 항목별 진단 (P0 — 최우선 리프레시 대상)

### 공통 구조 문제
1. **출처 일괄 차단으로 인한 자동 검증 불능(NOT_FOUND 28건)**: `prod.danawa.com` 5건 전부 `HTTP 403 (Access Denied)`, 해외 브랜드 자사몰(`goalzero.com`, `cascadedesigns.com`, `naturehike.com`, `seatosummit.com`) 4건 전부 `HTTP 429`로 차단되어 6개 중 5개 항목의 가격·스펙 인용문이 자동 검증되지 않음.
2. **혼합 품목 구성 및 전문 문서와 역할 중복**: 랜턴 2·에어매트 1·텐트 2·침낭 1이 한 파일에 섞여 있어, `써머레스트 네오에어 엑스라이트 NXT R`과 `씨투써밋 스파크 7도`는 문서 내 같은 종류 대안이 부재함. 저장소에는 이미 `content/camping-lantern.json`, `content/inflatable-air-pads.json`, `content/down-backpacking-sleeping-bags.json` 등 단일 유형 전문 문서가 존재함.

### 항목별 세부 진단
- **크레모아 쓰리페이스 미니 (`BUDGET`, `priceKrw: 62000`)**
  - `m.prismlight.co.kr` 인용 3건은 `FOUND`이나, `prod.danawa.com` 인용 1건(`생활방수`·부가기능 근거)이 `HTTP 403`으로 `NOT_FOUND`.
  - 배터리 용량(mAh) 비공개 상태이며, `## 대안`에 `[[고광량 메인 캠핑 랜턴]]` 교차링크가 있음(단일 문서 파일 기준 `content/high-lumen-area-lanterns.json` 미존재 확인).
- **골제로 라이트하우스 마이크로 플래시 (`BUDGET`, `priceKrw: 71890`)**
  - `goalzero.com`(`HTTP 429`) 6건 + `prod.danawa.com`(`HTTP 403`) 1건 → **전 인용 7/7 `NOT_FOUND`**.
  - 국내 정식 유통 스펙 페이지·판매처(static HTML HTTP 200)로 출처 전면 교체 필요.
- **써머레스트 네오에어 엑스라이트 NXT R (`MID`, `priceKrw: 190000`)**
  - `cascadedesigns.com`(`HTTP 429`) 5건 + `prod.danawa.com`(`HTTP 403`) 1건 → **전 인용 6/6 `NOT_FOUND`**.
  - 문서 내 같은 종류 대안이 없어 `"발포 매트가 낫습니다"`로만 처리됨. `R-value 4.5`가 ASTM F3340 기준인지 판매·공식 원문에 명시되었는지 재확인 필요.
- **네이처하이크 클라우드피크 2 텐트 20D (`MID`, `priceKrw: 296200`)**
  - `naturehike.com`(`HTTP 429`) 5건 + `prod.danawa.com`(`HTTP 403`) 2건 → **전 인용 7/7 `NOT_FOUND`**.
  - 다나와 표기가 `"해외구매"` 상품이며 국내 정식 유통·A/S 여부가 미확인 상태(현행 기준상 국내 정식 유통 및 사양 검증 가능한 판매처 확보 또는 모델 교체 검토 필요).
- **씨투써밋 스파크 7도 레귤러 (`PREMIUM`, `priceKrw: 413100`)**
  - `seatosummit.com`(`HTTP 429`) 6건 + `prod.danawa.com`(`HTTP 403`) 1건 → **전 인용 7/7 `NOT_FOUND`**.
  - 문서 내 같은 종류 대안 부재(`"더 낮은 온도 등급의 동계용 다운 침낭이 필요합니다"`).
- **힐레베르그 알락 2 (`PREMIUM`, `priceKrw: 2393000`)**
  - `hilleberg.com` 9건 + `hilleberg.co.kr` 2건 → **전 인용 11/11 `FOUND`** (파일 내 유일한 완전 검증 항목).
  - 단, `recommendReason`의 `"낮은 가격대가 우선인"` 표현은 가격에 대한 주관적 평가이므로 무게·계절성 중심으로 다듬는 편이 좋음.

---

## 3. `content/camping.json` 항목별 진단 (P1 — 우선 리프레시 대상)

### 공통 구조·규칙 문제
1. **혼합 품목 구성 및 전문 문서와 역할 중복**: 경량 의자 1·차박 에어매트 1·LPG 버너 1·파워뱅크 3이 혼재되어 앞 3개 항목 모두 문서 내 같은 종류 비교 제품이 없음. 이미 `content/ultralight-camping-chairs.json`, `content/self-inflating-car-mats.json`, `content/sunflower-high-output-burners.json`, `content/camping-power.json`이 별도로 작성되어 있음.
2. **금지된 상황 갤러리명 위키링크 4건 포함**: 현행 기준상 `[[...]]`는 실제 문서 제목에만 사용해야 하나, 아래 4곳에 상황 갤러리명 위키링크가 남아 있음.
   - `헬리녹스 체어원 클래식`: `[[캠핑·차박 갤러리]]`
   - `벤딕트 차박 에어매트 프로`: `[[캠핑·차박 갤러리]]`
   - `코도리 가스 버너 세트`: `[[주방 & 미식 갤러리]]`
   - `에코플로우 RIVER 2`: `[[작업용 노트북 갤러리]]`
3. **가격 오름차순 미준수**: `115,000 → 99,000 → 129,900 → 299,900 → 2,249,000 → 1,449,990` 순으로 되어 있어 티어·가격 정렬이 맞지 않음.
4. **동일 URL 3개 항목 중복(`content:check` 경고 1건)**: `https://www.korea.kr/multi/visualNewsView.do?newsId=148939812` 를 파워뱅크 3개 항목이 공통 출처로 사용 중.
5. **오래된 조회일과 품절·만료 링크**: 5개 항목이 `costco.co.kr`에 의존하며 대다수 출처 조회일이 `2026-10-09`~`2026-10-15`(2개월 이상 경과).

### 항목별 세부 진단
- **헬리녹스 체어원 클래식 (`BUDGET`, `priceKrw: 115000`)**
  - `evidence`가 판매가·원산지 1건뿐이며(`FOUND`), 본문에 언급한 `DAC 알루미늄 합금 / 폴리에스터`·`원통형 보관 케이스`의 원문 인용이 `evidence`에 누락되어 있고, 무게·크기·내하중 수치도 비어 있음.
  - `[[캠핑·차박 갤러리]]` 위키링크 제거 필요.
- **벤딕트 차박 에어매트 프로 (`BUDGET`, `priceKrw: 99000`)**
  - `가격 기준:`에 `조회 시점 온라인 품절`(`2026-10-15`)로 남아 있고, 출처 2(`woopa-mall.com`)는 제품명 확인용 리셀러 페이지로 사양 미표기.
  - `[[캠핑·차박 갤러리]]` 위키링크 제거 및 `priceKrw` 정렬 필요.
- **코도리 가스 버너 세트 (`MID`, `priceKrw: 129900`)**
  - 출처 2(`onulmart.com`)가 `"지난 행사 기록"`(텍스트 길이 883자, 품절·종료 이력)으로 현재 유통 확인 출처로 부적합.
  - `[[주방 & 미식 갤러리]]` 위키링크 제거 필요.
- **에코플로우 RIVER 2 (256Wh) (`MID`, `priceKrw: 299900`)**
  - 출처 2 `kr.ecoflow.com`이 `HTTP 429` 반환, 출처 3 `korea.kr`이 타 항목과 중복(경고 유발), `[[작업용 노트북 갤러리]]` 위키링크 제거 필요.
- **에코플로우 DELTA 2 Max (2048Wh) (`PREMIUM`, `priceKrw: 2249000`)**
  - 출처 3 `korea.kr` 중복 사용(경고 유발), `priceKrw`가 다음 항목(`1,449,990원`)보다 높은 역전 순서.
- **잭커리 포터블 파워뱅크 1000 Plus + 솔라패널 세트 (`PREMIUM`, `priceKrw: 1449990`)**
  - 출처 1(코스트코)에 Wh·W 핵심 사양이 없고 출처 2(`jackery.com`)가 `HTTP 429`로 차단되어 정격 용량·출력 검증 불가, 출처 3 `korea.kr` 중복 사용.

---

## 4. 권장 리프레시 실행 순서

1. **1단계(P0) — `content/camping-2.json` 출처 복구 또는 아카이브 결정**: `prod.danawa.com`(`HTTP 403`)과 해외 자사몰(`HTTP 429`)을 `HTTP 200` 정적 HTML이 확인되는 국내 정식 유통 판매처로 교체하거나, 이미 분리된 단일 품목 문서(`camping-lantern.json`, `inflatable-air-pads.json`, `down-backpacking-sleeping-bags.json`)로 역할을 이관할지 Claude와 정리.
2. **2단계(P1) — `content/camping.json` 규칙·출처 정비**:
   - `[[...]]` 상황 갤러리명 위키링크 4건 즉시 제거.
   - `priceKrw` 오름차순 재정렬 및 `korea.kr` 동일 URL 3중 사용 경고 해소.
   - 품절·지난 행사 출처(`벤딕트`, `오늘마트`), `kr.ecoflow.com`/`jackery.com`(`HTTP 429`), `헬리녹스 체어원` 사양 `evidence` 보강.
