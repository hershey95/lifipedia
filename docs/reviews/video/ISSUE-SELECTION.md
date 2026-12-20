# 이슈 연계 쇼츠 선정 규칙 초안 (`ISSUE-SELECTION.md`)

> **작성일**: `2026-12-20`
> **목적**: 최근 3일 이내 확인된 비부정(안전) 화제 이슈를 도입부로 활용해 관련 소분류의 저·중·고가 대표 3종과 `'먼저 볼 3가지'` 구매 기준을 연결하는 쇼츠 편성 기준을 정의한다.
> **주의**: 현재 영상 렌더 작업은 중단 상태이며, 본 문서는 선정·검수 기준 초안이다. 기존 쇼츠 규격(`docs/reviews/video/SHORTS-FORMAT.md`)과 용어집(`GLOSSARY.md`)을 따른다.

---

## 1. 이슈 후보 수집처와 확인 방법

### 1) 수집 대상 (최근 72시간 이내 공개 정보)
* **검색 동향**: 포털 검색어 동향·Google Trends 공개 화면(최근 24~72시간 급상승 주제)
* **공공·공식 1차 발표**: 기상청(`weather.go.kr`, `kma.go.kr`) 일반 계절 기온 전망, 항공사·국토교통부 등 공공기관 공식 안전·규정 안내, 주요 전시·할인 행사 공식 일정 공지
* **주요 종합·경제·IT 언론사**: 연합뉴스, 조선일보, 중앙일보, 매일경제, 동아일보, 전자신문 등 공개 기사

### 2) 확인 방법 및 수집 금지 준수
* **교차 확인**: 단일 게시글·루머는 채택하지 않고, 공개 언론 기사 또는 공식 발표 **2곳 이상**에서 동일 사실을 확인한 뒤 확인일과 출처를 기록한다.
* **자동 수집 금지 사이트 스크립트 긁기 금지**: `robots.txt` 차단 사이트·회원제 커뮤니티·로그인/봇 차단 사이트를 스크립트나 크롤러로 대량 수집하지 않는다.
* **열람 한계**: CAPTCHA 또는 로그인 장벽이 나타나면 즉시 중단하고 해당 출처는 후보 근거에서 제외한다.

---

## 2. 제외 기준 체크리스트 (고소·명예훼손·민감 리스크 차단)

아래 항목 중 **하나라도 해당하면 즉시 제외**한다(예외 없음).

* [ ] **부정 이슈**: 사건·사고·논란·범죄·피해자 또는 비난 대상이 존재하는 사안
* [ ] **특정 인물·기업·업체 공격**: 특정 개인·연예인·공직자·기업·판매처를 겨냥한 비판·불매·결함 의혹·폐점 비난(고소·명예훼손 위험)
* [ ] **소송·수사·감사·분쟁 중**: 법적 다툼·수사·행정 제재·노사 분규가 진행 중인 사안
* [ ] **재난·기상특보 피해 보도**: 인명 피해·시설 붕괴·호우·폭설·강풍 특보 등 재난 보도 프레임 *(단, 재난·특보와 무관한 일반 계절 기온 변화·실내 생활 변화는 별도 심사)*
* [ ] **정치·선거·이념 갈등**: 정당·선거·정상회담·탄핵·시위·입법 찬반 대립
* [ ] **종교·혐오·세대 갈등**: 종교·인종·성별·세대 갈등을 다루거나 조장하는 사안
* [ ] **질병·의료·효능 오인**: 감염병(독감·호흡기 질환 등) 확산 보도, 질환 예방·치료 효과를 암시해 제품 효능 단정으로 오인될 수 있는 사안
* [ ] **미성년자 민감 사안**: 아동·청소년 관련 범죄·학교 폭력·유해 논란
* [ ] **미확인 유출·루머·가십**: 출처 불명 유출 정보, 사생활·선정적 화제

---

## 3. '이슈 → 수요 → 문서' 한 줄 인과 판정

모든 후보는 편성 전 아래 **한 줄 인과 문장**을 먼저 작성해 통과 여부를 판정한다.

> **판정 틀**: `[확인된 중립 사실 1줄] → [소비자가 해당 소분류 제품을 새로 사거나 교체·비교하려는 구체적 이유] → [기존 소분류 슬러그]`

* **통과 조건**: 이슈가 소비자의 **실제 구매·교체·사양 확인 필요성**을 직접 만들 때만 통과한다.
* **탈락(억지 연결 금지)**: 이슈와 제품 사이에 직접적인 사용·구매 동기가 없고 단어만 억지로 잇는 경우(예: 디저트 유행 → 전기포트, 정치·연예 기사 → 이어폰, 스포츠 경기 → 캠핑 의자)는 즉시 탈락한다.

---

## 4. 기존 문서·'먼저 볼 3가지' 기준 보유 소분류만 사용

이슈 유입 쇼츠는 Lifipedia에 **저·중·고가 티어 문서(`content/*.json`)** 와 **`content/taxonomy.json`의 `'고를 때 먼저 볼 3가지'` 기준**이 **모두 이미 갖춰진 소분류(현재 32개 소분류 · 대응 문서 30개)** 에서만 선정한다. *(참고: `camping-power.json` 1개 문서가 전원 관련 3개 소분류를 담당하며, `camping.json`·`camping-2.json`은 상황 갤러리 묶음 파일이다.)*

* 문서나 3가지 기준이 없는 분야(예: TV, 냉장고, 세탁기, 식기세척기 등)는 이슈가 아무리 커도 즉시 쇼츠로 제작하지 않는다. 먼저 `docs/CONTENT_RESEARCH_GUIDELINE.md` 절차에 따라 문서와 3가지 기준을 확보한 뒤 편성한다.

| 분야(대·중분류) | 사용 가능 소분류 슬러그 (32개) | 대응 문서 파일 (30개) |
|---|---|---|
| 디지털·PC (노트북·마우스) | `ultralight-laptops`, `ergonomic-vertical-mice`, `high-precision-gaming-mice` | `ultralight-laptops.json`, `ergonomic-vertical-mice.json`, `high-precision-gaming-mice.json` |
| 생활·주방가전 | `robot-vacuums-allinone`, `living-air-purifiers`, `ultrasonic-warm-humidifiers`, `carbon-electric-mats`, `air-fryers-ovens`, `capsule-coffee-machines`, `pourover-electric-kettles` | `robot-vacuums-allinone.json`, `living-air-purifiers.json`, `ultrasonic-warm-humidifiers.json`, `carbon-electric-mats.json`, `air-fryers-ovens.json`, `capsule-coffee-machines.json`, `pourover-electric-kettles.json` |
| 음향·헤드폰 | `wireless-anc-headphones`, `wireless-anc-earbuds` | `anc-headphones.json`, `wireless-anc-earbuds.json` |
| 캠핑·아웃도어 (텐트·침낭·매트) | `family-dome-tents`, `pop-up-picnic-tents`, `down-backpacking-sleeping-bags`, `3season-synthetic-sleeping-bags`, `inflatable-air-pads`, `self-inflating-car-mats` | `family-dome-tents.json`, `pop-up-picnic-tents.json`, `down-backpacking-sleeping-bags.json`, `3season-synthetic-sleeping-bags.json`, `inflatable-air-pads.json`, `self-inflating-car-mats.json` |
| 캠핑·아웃도어 (가구·취사·랜턴·전원) | `ultralight-camping-chairs`, `relax-armchairs`, `aluminum-roll-tables`, `compact-folding-tables`, `sunflower-high-output-burners`, `backpacking-micro-stoves`, `hard-anodized-cookware`, `winter-insulated-flasks`, `high-lumen-area-lanterns`, `portable-power-banks-under-100wh`, `portable-power-stations-small`, `portable-power-stations-large` | `ultralight-camping-chairs.json`, `relax-armchairs.json`, `aluminum-roll-tables.json`, `compact-folding-tables.json`, `sunflower-high-output-burners.json`, `backpacking-micro-stoves.json`, `hard-anodized-cookware.json`, `winter-insulated-flasks.json`, `camping-lantern.json`, `camping-power.json` |
| 헬스·홈트 | `walking-pads-treadmills` | `walking-pads-treadmills.json` |
| 건강·효도·케어 | `sonic-electric-toothbrushes` | `sonic-electric-toothbrushes.json` |

---

## 5. 실명·얼굴·로고 금지 및 중립 사실 서술 원칙

1. **제목·썸네일·자막·음성 금지 요소**: 특정 개인의 실명·얼굴·초상, 특정 기업·언론사·플랫폼·브랜드의 로고나 비방 문구 일체 금지(제품 소개 카드의 공식 제품명·판매처 표기 외 이슈 도입부에서 인물·업체 특정 금지).
2. **도입부 중립 서술(0~4초 훅)**: 감탄·자극적 평가 없이 `"요즘 ~가 화제입니다"`, `"최근 ~ 규정이 다시 주목받고 있습니다"`처럼 확인된 일반 사실만 **1문장**으로 짧게 말하고, 바로 `"[분류명] 고를 때 딱 3가지만 보면 됩니다"`로 연결한다.

---

## 6. 기존 쇼츠 카피·고지 규칙 유지 (`SHORTS-FORMAT.md` 연동)

이슈 연계 쇼츠라도 아래 기존 카피·검증 규칙을 그대로 적용한다.

* **구매 압박·과장·서열·효능 단정 금지**: `'가성비'`, `'예산'`, `'실속'`, `'합리적'`, `'최고'`, `'1위'`, `'완벽'`, `'부담'`, `'추천'`, `'지금 사'`, `'오늘 바로'`, `'강추'` 및 질병 예방·치료 등 효능 단정 표현 금지.
* **구두 가격 발화 금지**: 음성(`tts`)에 `N원`을 읽지 않고, 화면 카드에만 `content/*.json`의 `priceKrw` 원 단위 정수값 + 판매처 + `조회일 YYYY-MM-DD`를 표시한다.
* **고지·안전 수칙 유지**: 45~58초 이내 길이, 기준 카드에 `content/taxonomy.json`·`CRITERIA.md`와 동일한 3가지 차별 기준 배치, 아웃트로에 제품 차별 안전·측정 기준 고지 및 `"가격 변동 가능·고정 댓글 Lifipedia 문서 확인"` 포함.

---

## 7. 현재 확인 가능한 이슈 후보 10건 판정 예시표 (`2026-12-20` 확인 기준)

> - 최근 72시간 기준(확인일 `2026-12-20` 기준 발생일 `2026-12-17~20` 이내)을 초과한 후보는 **`제외(기간 초과)`** 로 판정합니다. 상시 공공 안전·제도 안내(#3)는 확인일 현재 유효한 규정 기준으로 적습니다.
> - 모든 URL 은 `2026-12-20` 정적 HTTP 200 및 `robots.txt` 허용 여부를 확인한 공개 출처입니다.

| # | 이슈 발생일 | 확인일 | 이슈 (중립 사실 요약) | 출처 URL (2곳 · 확인일 `2026-12-20`) | 이슈 → 수요 → 문서 (한 줄 인과) | 판정 | 판정 이유 |
|---|---|---|---|---|---|---|---|
| 1 | `2026-12-18` (기간 이내) | `2026-12-20` | 글로벌 PC 게임 플랫폼 2026 겨울 대규모 할인 행사 개막 | [게임메카](https://www.gamemeca.com/view.php?gid=1785621) · [동아게임](https://game.donga.com/125654/) | 연말 PC 게임 할인 개막으로 플레이 수요 언급 → `high-precision-gaming-mice` | **보류** | 세일 → 게임 구매 동기이며 마우스 센서·폴링레이트 교체 동기와 직접 인과 없음(규칙 3 억지 연결 방지) |
| 2 | `2026-12-19` (기간 이내) | `2026-12-20` | 2026 국내 포털 연말 검색 결산 발표에서 'AI 검색·AI 브리핑' 일상 활용 조명 | [나누미뉴스](https://www.nanumy.co.kr/news/articleView.html?idxno=4012520) · [위키트리](https://www.wikitree.co.kr/articles/1184648) | AI 검색·외부 작업 도구를 쓰려는 수요 증가로 초경량 노트북의 무게·배터리·RAM 비교 → `ultralight-laptops` | **통과** | 72시간 이내 중립 기술 활용 흐름이며 실용적 사양 비교로 이어지고 문서·3가지 기준 보유 |
| 3 | 상시 규정 (`2025-03` 시행 · 연말 탑승 확인) | `2026-12-20` | 연말 항공 출국·국내선 시즌을 앞둔 보조배터리 기내 반입 규정(1인 2개·100Wh/160Wh 기준·기내 충전 금지) | [대한민국 정책브리핑 카드](https://www.korea.kr/multi/visualNewsView.do?newsId=148939812) · [대한민국 정책브리핑 안내](https://www.korea.kr/news/reporterView.do?newsId=148963434) | 연말 탑승 전 반입 허용 규격을 확인하고 정격 Wh 표기·100Wh 이하 보조배터리를 고르려는 수요 → `portable-power-banks-under-100wh` | **통과** | 공공 안전 규정 기반 중립 사실이며 정격 Wh·출력 비교와 직결(현재 가장 강한 통과 후보) |
| 4 | `2026-12-17` (기간 이내) | `2026-12-20` | 연말 실내 홈카페 기획전 및 겨울 음료·간식 시즌 수요 주목 | [조선비즈](https://biz.chosun.com/distribution/food/2026/12/17/BDBDPNTRV5HBPNF4AOINEPY44Q/) · [뉴시스](https://mobile.newsis.com/view/NISX20261215_0003909686) *(참고 12-16)* | 연말 실내 홈카페 관심 증가로 캡슐 규격·온도 조절 드립포트 비교 수요 → `capsule-coffee-machines` 또는 `pourover-electric-kettles` | **통과** | 72시간 이내(12-17) 일반 생활 수요이며 특정 매장 비난·홍보 없이 포트 규격 비교로 연결 가능 |
| 5 | `2026-12-16~20` | `2026-12-20` | 강원 대설특보 예고 및 주말 한파·강풍/풍랑 특보 발표 | [데일리안](https://www.dailian.co.kr/news/view/1728264/%EA%B0%95%EC%9B%90-%EB%8C%80%EC%84%A4%ED%8A%B9%EB%B3%B4-) · [기상청 특보현황](https://www.weather.go.kr/weather/special/special_day_05.jsp) | *(특보·안전사고 보도 프레임으로 인과 판정 중단)* | **제외** | 체크리스트 **재난·기상특보 피해 보도** 해당(특보 프레임을 상업 제품 연결 소재로 쓰지 않음) |
| 6 | `2026-12-18~20` | `2026-12-20` | 한미 정상 실무회담·북미대화 및 여야 정치 현안 보도 | [연합뉴스](https://www.yna.co.kr/view/AKR20261220002500071) · [뉴시스](https://mobile.newsis.com/view/NISX20261218_0003914235) | *(구매·비교 수요와 무관)* | **제외** | 체크리스트 **정치·안보·이념 갈등 및 특정 공직자 비난** 해당 |
| 7 | `2026-12-14~18` | `2026-12-20` | 기업·클라우드 개인정보 유출 사고 및 정부 통합 침해신고 종합대책 보도 | [보안뉴스](https://www.boannews.com/news/articleView.html?idxno=148082) · [세이프타임즈](https://www.safetimes.co.kr/news/articleView.html?idxno=248546) | *(사건·피해자 존재 이슈로 인과 판정 중단)* | **제외** | 체크리스트 **부정 이슈(사건·사고·피해자) 및 특정 기업 공격** 해당 |
| 8 | `2026-12-11` (`> 3일`) | `2026-12-20` | 겨울 독감·호흡기 질환 입원 환자 증가 보도 | [조선일보](https://www.chosun.com/national/welfare-medical/2026/12/11/NP3GYJ5PNNF5VELKDNEBPIIHXI/) · [한국IT산업뉴스](https://www.koreaiin.com/news/998825) | *(질병 이슈를 `living-air-purifiers`·`ultrasonic-warm-humidifiers`와 연결 시도)* | **제외(기간 + 질병)** | 확인일 대비 3일 초과(`제외(기간 초과)`) + 체크리스트 **질병·감염병** 및 효능 단정 오인 위험 위반 |
| 9 | `2026-12-03~20` | `2026-12-20` | 국제 전자전(CES 2027) 앞둔 삼성·LG AI 가전·로봇 단독 무대 예고 | [IT조선](https://it.chosun.com/news/articleView.html?idxno=3000000003741) · [한국일보](https://www.hankookilbo.com/news/article/A2026120310480003763) | AI 가전 교체 흐름 → *(TV·냉장고 소분류 문서 미보유)* | **제외** | 규칙 4(**기존 문서·3가지 기준 미보유 소분류**) 위반 |
| 10 | `2026-01` (`> 3일`) | `2026-12-20` | 이색 디저트('두바이 쫀득 쿠키') 품귀·최다 검색 유행 보도 | [IT조선](https://it.chosun.com/news/articleView.html?idxno=2023092154575) · [뉴시스](https://mobile.newsis.com/view/NISX20260122_0003486320) | *(과거 디저트 유행을 전기포트·코펠과 억지 연결)* | **제외(기간 + 억지 연결)** | 확인일 대비 3일 크게 초과(`제외(기간 초과)`) + 규칙 3(**억지 연결 금지**) 탈락 |

---

## 8. 보유 32개 소분류 기준 '이슈 키워드 → 소분류' 매핑표 (`2026-12-20` 기준)

* 아래 표의 모든 **안전한 이슈 키워드**도 실제 편성 시 규칙 1(최근 72시간 내 2곳 교차 확인)·규칙 2(체크리스트 제외 기준 9개)·규칙 3(직접 구매/비교 인과)을 모두 통과해야 채택한다.
* 어떤 행에서도 **실명(개인·기업·브랜드명 비판)**, **부정 이슈(사고·결함·불매·소송·개인정보 유출)**, **기상특보·재난 피해**, **질병·치료·효능 단정**은 도입 소재로 쓰지 않는다.

| 대·중분류 | 소분류 슬러그 (분류명) | 대응 문서 | 안전한 이슈 키워드 (연결 가능) | 제외 키워드 (실명·부정·질병·재난·억지연결 차단) |
|---|---|---|---|---|
| 디지털·PC > 노트북 | `ultralight-laptops` (초경량·휴대용 노트북) | `ultralight-laptops.json` | 대학 신입생·개강 준비, 외근·출장 휴대성, 연말 AI 활용 작업 환경 변화 | 특정 제조사 결함·불매, 반도체 노사 갈등, 게임 세일 억지 연결 |
| 디지털·PC > 마우스 | `ergonomic-vertical-mice` (버티컬 인체공학 마우스) | `ergonomic-vertical-mice.json` | 장시간 문서 작업·재택근무 환경 정비, 직장인 데스크 세팅 관심 | 손목질환 치료·의료 효능 단정, 특정 기업 근무환경 논란 |
| 디지털·PC > 마우스 | `high-precision-gaming-mice` (고성능 무선 게이밍 마우스) | `high-precision-gaming-mice.json` | 주요 게임 페스티벌·장비 전시회, 고주사율 주변기기 관심 | 게임 플랫폼 소프트웨어 할인만의 억지 연결, 프로게이머·구단 실명 구설 |
| 생활가전 > 청소기 | `robot-vacuums-allinone` (올인원 로봇청소기) | `robot-vacuums-allinone.json` | 신축 아파트 입주·이사 시즌, 직배수·가전 전시회 신제품 기능 변화 | 특정 브랜드 해킹·보안 사고·피해 보도, 카메라 사생활 침해 분쟁 |
| 생활가전 > 공기청정·계절가전 | `living-air-purifiers` (거실용 대형 공기청정기) | `living-air-purifiers.json` | 일반 황사철·봄철 환기 관리, 넓은 거실 CA 청정면적·필터 등급 점검 | 호흡기 질환·알레르기·독감 예방 효능 단정, 재난 경보 보도 프레임 |
| 생활가전 > 공기청정·계절가전 | `ultrasonic-warm-humidifiers` (초음파·가열식 가습기) | `ultrasonic-warm-humidifiers.json` | 건조한 환절기·난방 가동 실내 습도 관리, 대용량 물통·세척 편의 점검 | 가습기 관련 사고·피해·소송 재조명, 감기·질환 예방 치료 암시 |
| 생활가전 > 공기청정·계절가전 | `carbon-electric-mats` (탄소·전기 온열매트) | `carbon-electric-mats.json` | 일반 계절 기온 하강, 절전·분리난방·세탁 편의·무자계 열선 확인 | 한파특보 피해 보도, 화재·화상 사고·리콜·전자파 공포 자극 |
| 주방가전 > 전기레인지·조리기기 | `air-fryers-ovens` (에어프라이어 (바스켓·오븐형)) | `air-fryers-ovens.json` | 집밥·간편식 조리 확대, 스테인리스·유리 조리실·스팀 조리 관심 | 발암물질·환경호르몬 공포 마케팅, 특정 식품사·위생 단속 사건 |
| 주방가전 > 커피머신 | `capsule-coffee-machines` (캡슐 커피머신) | `capsule-coffee-machines.json` | 실내 홈카페 기획전, 원두·캡슐 호환 규격(오리지널·버츄오) 선택 수요 | 특정 프랜차이즈 가격 인상 비난·불매, 카페인 건강 유해성 논쟁 |
| 주방가전 > 커피머신 | `pourover-electric-kettles` (온도조절 드립 전기포트) | `pourover-electric-kettles.json` | 홈카페 핸드드립·차(티) 음용 시즌, 1℃ 정밀 온도 조절·304 스텐 수요 | 디저트 품귀 유행 등 억지 연결, 화상·전기 사고 보도 |
| 음향·헤드폰 > 헤드폰 | `wireless-anc-headphones` (무선 노이즈캔슬링(ANC) 오버이어 헤드폰) | `anc-headphones.json` | 시험기간·출퇴근 소음 저감 수요, 장거리 항공편·무손실 유선 겸용 관심 | 연예인·유명인 착용 사생활 화제, 청력 손상 공포·소송 |
| 음향·헤드폰 > 이어폰 | `wireless-anc-earbuds` (무선 노이즈캔슬링 이어폰) | `wireless-anc-earbuds.json` | 대중교통 통근·운동용 휴대 음향 수요, 멀티포인트·IP 방수 등급 확인 | 플랫폼·정치 이슈 억지 연결, 특정 제조사 발열·결함 논란 |
| 캠핑·아웃도어 > 텐트 | `family-dome-tents` (3~4인 오토캠핑 돔 텐트) | `family-dome-tents.json` | 봄·가을 가족 오토캠핑 성수기 개장, 방수 내수압·이너텐트 공간 확인 | 캠핑장 안전사고·강풍/폭우 특보 피해, 일산화탄소 중독 사고 |
| 캠핑·아웃도어 > 텐트 | `pop-up-picnic-tents` (원터치 그늘막·피크닉 텐트) | `pop-up-picnic-tents.json` | 한강·공원 피크닉 시즌, 설치 규격 제한(개방면 수)·자외선 차단 확인 | 공원 단속 갈등·특정 지자체 비난, 돌풍 파손 피해 |
| 캠핑·아웃도어 > 침낭·매트 | `down-backpacking-sleeping-bags` (구스·덕다운 경량 백패킹 침낭) | `down-backpacking-sleeping-bags.json` | 종주 등산·백패킹 시즌, 필파워·패킹 부피·내한/쾌적 온도 표기 비교 | 산악 조난·저체온증 사망 사고, 우모 혼용률 허위 의혹 기업 공격 |
| 캠핑·아웃도어 > 침낭·매트 | `3season-synthetic-sleeping-bags` (3계절 오토캠핑 사각 침낭) | `3season-synthetic-sleeping-bags.json` | 초보 오토캠핑·차박 입문 시즌, 물세탁 관리·연결 지퍼·패밀리 사각 구조 확인 | 동계 한파특보·인명 사고 보도, 특정 업체 불매 이슈 |
| 캠핑·아웃도어 > 침낭·매트 | `inflatable-air-pads` (경량 백패킹 에어 매트리스) | `inflatable-air-pads.json` | 경량 백패킹 장비 점검, ASTM R-value 단열 수치·수납 부피 확인 | 특보 발효 기간 강행 산행 사고, 특정 모델 밸브 결함 분쟁 |
| 캠핑·아웃도어 > 침낭·매트 | `self-inflating-car-mats` (차박용 자충·에어 매트) | `self-inflating-car-mats.json` | 주말 차박·SUV 평탄화 레저 수요, 두께(cm)·차종 폭 호환·R-value 확인 | 차량 화재·질식 사고 보도, 교통법규 위반 논란 |
| 캠핑·아웃도어 > 캠핑 가구 | `ultralight-camping-chairs` (초경량 패킹 폴딩 체어) | `ultralight-camping-chairs.json` | 야외 축제·미니멀 캠핑·공연장 휴대 좌석 수요, 수납 길이·허용하중 확인 | 스포츠 경기 결과·특정 선수 실명 이슈와 억지 연결 |
| 캠핑·아웃도어 > 캠핑 가구 | `relax-armchairs` (오토캠핑 릴렉스 체어) | `relax-armchairs.json` | 불멍·가족 캠핑장 성수기, 등받이 각도·방염/메시 시트·수납 크기 확인 | 캠핑장 내 다툼·화재 사고 보도 |
| 캠핑·아웃도어 > 캠핑 가구 | `aluminum-roll-tables` (알루미늄 롤 테이블) | `aluminum-roll-tables.json` | 오토캠핑·가족 야외 식사 준비, 상판 크기·높이 조절·내하중 확인 | 특정 야외 행사 바가지 논란·업체 비난 |
| 캠핑·아웃도어 > 캠핑 가구 | `compact-folding-tables` (미니멀 피크닉 접이식 테이블) | `compact-folding-tables.json` | 나들이·백패킹 경량 세팅 수요, 패킹 무게·방열 알루미늄 재질 확인 | 공원 이용객 갈등·민원 분쟁 |
| 캠핑·아웃도어 > 캠핑 취사·버너 | `sunflower-high-output-burners` (해바라기 고화력 가스 버너) | `sunflower-high-output-burners.json` | 동계·다인원 야외 취사 시즌, 화력(kcal/h)·과압방지 안전장치·수납 케이스 확인 | 부탄가스 폭발 사고·제조사 결함 수사 보도 |
| 캠핑·아웃도어 > 캠핑 취사·버너 | `backpacking-micro-stoves` (백패킹 호스·직결식 소형 버너) | `backpacking-micro-stoves.json` | 백패킹·등산 취사 준비, 액출/기화 안정성·접이 크기·이소가스 호환 확인 | 불법 취사 적발·산불 피해 보도 |
| 캠핑·아웃도어 > 캠핑 취사·버너 | `hard-anodized-cookware` (경량 코펠·식기 세트) | `hard-anodized-cookware.json` | 캠핑·등산 취사도구 교체, 경질 아노다이징·티타늄 무게·인원수 용량 확인 | 중금속 유출 공포 마케팅·특정 업체 위생 논란 |
| 캠핑·아웃도어 > 캠핑 취사·버너 | `winter-insulated-flasks` (동계 캠핑·등산 보온병) | `winter-insulated-flasks.json` | 겨울 야외 활동·일상 텀블러/보온병 지참, 24시간 보온 지속 시간·용량 확인 | 특정 카페 할인 분쟁·텀블러 증정 행사 대란 논란 |
| 캠핑·아웃도어 > 랜턴·파워뱅크 | `high-lumen-area-lanterns` (고광량 메인 캠핑 랜턴) | `high-lumen-area-lanterns.json` | 야간 캠핑·야외 야영 준비, 최대 루멘·배터리 용량·방진방수(IP) 등급 확인 | 정전 사고·태풍 특보 재난 보도 연결 |
| 캠핑·아웃도어 > 랜턴·파워뱅크 | `portable-power-banks-under-100wh` (휴대용 보조배터리 (100Wh 이하)) | `portable-power-banks-under-100wh.json` | **항공사·국토부 기내 반입 규정(Wh 기준·단자 보호)**, 연말 해외·국내 항공 이동 | 기내 배터리 발화 사고·특정 항공사 책임 공방 |
| 캠핑·아웃도어 > 랜턴·파워뱅크 | `portable-power-stations-small` (소형 파워뱅크 (200~500Wh)) | `portable-power-stations-small.json` | 당일 차박·야외 낚시/촬영 전원 수요, 인산철(LiFePO4)·정현파·AC 정격 출력 확인 | 배터리 화재 사고·재난 대비 사재기 프레임 |
| 캠핑·아웃도어 > 랜턴·파워뱅크 | `portable-power-stations-large` (대용량 차박 파워뱅크 (1000~2000Wh)) | `portable-power-stations-large.json` | 동계 장박·고출력 캠핑 가전 동시 사용, 정격 1800W 이상·무게(kg)·충전 시간 확인 | 대규모 정전 피해·특정 셀 제조사 결함 리콜 |
| 헬스·홈트 > 유산소 기구 | `walking-pads-treadmills` (원룸용 접이식 워킹패드·런닝머신) | `walking-pads-treadmills.json` | 겨울철 실내 유산소 운동·새해 운동 계획 시즌, 벨트 폭·접이 보관 두께·최대 속도 확인 | 다이어트 체중 감량 효능 보장·층간소음 분쟁·부상 사고 |
| 건강·효도·케어 > 위생·욕실·이미용 | `sonic-electric-toothbrushes` (음파 전동칫솔) | `sonic-electric-toothbrushes.json` | 연말·명절 위생 가전 선물 수요, 분당 진동수·과압 센서·리필모 유지 관리 확인 | 치주질환 치료·미백 의료 효능 단정·특정 브랜드 과장 광고 제재 |
