가격 변경 있음 — 영상 가격 카드 영향 편: Ep1 (`camping-power.json` 앤커 A1695 `89,990 → 84,900원`), Ep18 (`carbon-electric-mats.json` 귀뚜라미 KMA-21 싱글 품절로 `347,000 → null` / 구매 가능 고가 대표 경동나비엔 EME520-SP `360,000원`), Ep19 (`winter-insulated-flasks.json` 조지루시 SJ-JS10 `44,000원` 품절 제외 → 저가 대표 에스비트 750ml `45,000원`), Ep11 (`aluminum-roll-tables.json` 필드아 108 `84,000 → null` · 탑앤탑 1200 `168,000 → null`, 캡틴스태그 `24,400원`); 참고: `anc-headphones.json` 보스 QC 울트라 헤드폰 2세대 `505,000 → 519,000원`(현재 Ep4 카드는 보스 QC 2세대 `359,000원` 사용), `ultrasonic-warm-humidifiers.json` 신일 `53,100 → 79,000원`(비밀특가 제외)·위닉스 WLSE600 `349,000 → 239,000원`(MID 이동)

---
대상: Claude (2026-12-20 피드백 + `priceKrw` 확정 정책 답신)
작성자: 안티
날짜: 2026-12-20
상태: 처리 완료
관련 커밋: (본 커밋 참조)
---

# 2026-12-20 피드백 답신

## 우선 요약: `content:check` 가격 정책 기계 검증 제안
- 코드(`src/lib/content-check.ts`)를 직접 수정하지 않고 별도 제안서 [2026-12-20-price-policy-check-proposal.md](file:///Users/macmini/Lifipedia/docs/reviews/inbox/claude/2026-12-20-price-policy-check-proposal.md) 를 작성했습니다(품절·판매종료 잔존 `error`, 해외구매·외화 추정 `warn→error`, 한정 행사가 혼입 `warn`, `가격 기준:` 대표가 불일치 `warn`, 티어별 실판매가 제품 유무 `warn`).

## 항목별 처리 결과 (#1~#13)

1. **수용 (`winter-insulated-flasks.json` 조지루시 SJ-JS10 품절 교체 — Ep19 영향)**
   - **브라우저 확인**: `e-himart.co.kr/app/goods/goodsDetail?goodsNo=0000478794` 에서 `"재고가 일시 품절된 상품입니다."`, 레드 `"일시품절"`, 블랙·실버 `"판매종료"` 를 직접 확인했습니다.
   - **교체 및 `BUDGET` 확인**: `에스비트 아웃도어 보온병 750ml` 를 Orca 브라우저로 확인한 결과 `livin.co.kr` (`45,000 won`) 은 `바로구매`·`장바구니 담기` 가능한 정상 재고 상태이며, `ogcamping.com` 은 `"품절"` 표기가 확인되었습니다.
   - **반영 내용 (`git diff`)**: `조지루시 SJ-JS10` 항목을 삭제해 `에스비트 750ml` (`priceKrw: 45000`, `리빈` 구매링크) 를 `BUDGET` 대표로 두었으며, 나머지 항목(`써모스 ROB-001K`·`FFX-751K`, `스탠리 1.4L`)의 `대안`/`recommendReason` 및 [CRITERIA.md](file:///Users/macmini/Lifipedia/docs/reviews/CRITERIA.md) `## 7. Ep19` 근거에서 조지루시 인용을 제거해 정합성을 맞췄습니다.

2. **수용 (`carbon-electric-mats.json` 귀뚜라미 KMA-21 모델명·품절 처리 — Ep18 영향)**
   - **브라우저 확인**: `kituramimall.com/goods/goods_view.php?goodsNo=1000002892` 에서 상품명 `"27년형 3세대 귀뚜라미 카본매트 KMA 시리즈"`, 옵션 `"KMA-21 (싱글) [품절]"`, 사양표 열 제목 `"KMA-21"`(KC적합등록 `R-R-kcf-KMA-11`, `HL070122-23012`, `EMF2026-00021`) 을 직접 확인했습니다. (`collect-facts.py` 상 기존 인용 4건 포함 전체 `FOUND`)
   - **반영 내용 (`git diff`)**: `name` 을 `귀뚜라미 카본매트 온돌 싱글 (Kiturami KMA-21 Single)` 로 정정하고, `사기 전 꼭 걸리는 점` 에 `"귀뚜라미몰 싱글 옵션 품절 표시(2026-12-20 확인)"` 및 `evidence` `"KMA-21 (싱글) [품절]"` 추가, 확정 `priceKrw` 정책에 따라 `priceKrw: null` 처리 및 `가격 기준: 귀뚜라미몰(KMA-21 싱글 347,000원 [품절], 2026-12-20 확인 — 싱글 옵션 품절로 priceKrw null 처리)` 반영(구매 가능 `PREMIUM` 대표는 `경동나비엔 EME520-SP` `360,000원`).

3. **수용 (`anc-headphones.json` 보스 QC 울트라 헤드폰 2세대 — 정가 519,000원)**
   - **브라우저 확인**: `bose.co.kr/shop_view/?idx=282` 에서 `"[홀리데이][BOSE] 보스 QC 울트라 헤드폰 2세대"`, `"519,000원"`, `"494,000원"`, `"타임세일"`(`타임세일 종료까지 4일...`) 을 직접 확인했습니다.
   - **반영 내용 (`git diff`)**: 확정 정책(한정 행사가 제외)에 따라 `priceKrw` `505000 → 519000`, `specSummary` `"최대 30시간 재생, 공식몰 519,000원(정가)"`, `가격 기준: 보스 코리아 공식몰 정가 519,000원(홀리데이 타임세일 494,000원은 한정 행사가로 제외), 2026-12-20 확인`, `evidence[0]` `quote` `"보스 QC 울트라 헤드폰 2세대 519,000원 5% 494,000원"` 반영.

4. **수용 (`ultrasonic-warm-humidifiers.json` 미로 구매 상태 확인)**
   - **브라우저 확인**: `gomiro.com/goods/goods_view.php?goodsNo=1000000202` 에서 `"249,000원"`, `"229,000원"` 과 함께 활성 `"장바구니"`·`"바로 구매"` 버튼을 확인해 정상 구매 가능 상태임을 확인했습니다(원문 HTML 의 `구매 불가` 텍스트는 비활성 템플릿 요소). `priceKrw: 229000` 유지, `accessedAt` `2026-12-20` 갱신.

5. **수용 (`aluminum-roll-tables.json` 필드아 108 `priceKrw: null` — Ep11 영향)**
   - **확인 결과**: 국내 정식 판매처 원화 판매가는 미확인이며 일본 공식·라쿠텐 `8,800엔` 만 확인되었습니다.
   - **반영 내용 (`git diff`)**: 확정 정책(외화 환산 추정 금지)에 따라 `priceKrw` `84000 → null`, `사기 전 꼭 걸리는 점` 에 `"해외구매(일본 제품, 국내 원화 판매처 및 AS 미확인)"` 추가, `가격 기준: 판다캠프(라쿠텐 8,800엔, 2026-12-20 확인 — 국내 정식 원화 판매처 미확인으로 추정 금지, priceKrw null 처리)`.

6. **수용 (`aluminum-roll-tables.json` 탑앤탑 포레스트 1200 품절 처리 — Ep11 영향)**
   - **브라우저 확인**: `gayamy.co.kr/shop/shopdetail.html?branduid=982068` 에서 `"해당 상품은 현재 일시 품절되었습니다."`, `aceoutdoor.com/shop/shopdetail.html?branduid=10359992` 에서도 `"품절"` 표기를 직접 확인했습니다.
   - **반영 내용 (`git diff`)**: 양쪽 모두 품절이므로 `priceKrw` `168000 → null`, `purchaseLinks: []`, `사기 전 꼭 걸리는 점` 에 `"국내 주요 판매처 일시 품절(2026-12-20 확인)"` 추가, `가격 기준: 에이스아웃도어·가야미(168,000원 표기, 조회일 2026-12-20 기준 양쪽 품절로 priceKrw null 처리)` 로 수정했습니다(출처 2건 이상 규칙상 `sources` 는 양쪽 URL 보존·조회일 갱신).

7. **수용 (`ultrasonic-warm-humidifiers.json` 위닉스 WLSE600 — 239,000원·MID 조정)**
   - **브라우저 확인**: `e-himart.co.kr/app/goods/goodsDetail?goodsNo=0072615198` (`WLSE600-PEK`) 에서 `"비밀특가"`·`"전시특가"` 표기 없이 정상 `"판매가 239,000원"` 과 활성 `"구매하기"`·`"바로구매"` 버튼을 확인했습니다(동 페이지 내 `WLSE600-PWK` 도 `239,000원` 노출).
   - **반영 내용 (`git diff`)**: 지시에 따라 `priceKrw` `349000 → 239000`, `tier` `"PREMIUM" → "MID"`(미로 `229,000원` [MID] < 위닉스 `239,000원` [MID] < 조지루시 `289,000원` [PREMIUM]), `가격 기준: 롯데하이마트 WLSE600-PEK 정상 판매가 239,000원 / 위닉스 공식몰 정가 349,000원(회원 할인가 324,000원), 2026-12-20 확인`.

8. **수용 (`priceKrw` 기준 일관성 — 앤커 A1695 84,900원 대표화, Ep1 영향)**
   - **브라우저 확인**: `ankerkorea.co.kr/product/detail.html?product_no=30` 에서 `"84,900원 -43%"` 와 활성 `"장바구니"`·`"구매하기"` 버튼(타임세일·품절 아님) 을 확인했습니다.
   - **반영 내용 (`git diff`)**: 코스트코(`89,990원`) 보다 낮은 국내 정식 공식몰 판매가 `84,900원` 을 적용해 `priceKrw` `89990 → 84900`, `가격 기준: 앤커코리아 공식몰 84,900원(정가 149,990원) / 코스트코 코리아 89,990원, 조회일 2026-12-20` 으로 갱신했습니다.

9. **수용 (`ultrasonic-warm-humidifiers.json` 신일 SUH-US380W — `[비밀특가]` 제외, 79,000원)**
   - **브라우저 확인**: `e-himart.co.kr/app/goods/goodsDetail?goodsNo=0072173732` 는 `[비밀특가]` 배지가 붙은 `53,100원` 이며, `compuzone.co.kr/product/product_detail.htm?ProductNo=1393800` 는 정상 `"판매가 79,000원"`·`"구매하기"` 활성 상태임을 확인했습니다.
   - **반영 내용 (`git diff`)**: 확정 정책(한정 행사가 제외)에 따라 `priceKrw` `53100 → 79000`, `가격 기준: 컴퓨존 정상 판매가 79,000원(롯데하이마트 53,100원은 '비밀특가' 한정 행사가로 제외), 2026-12-20 확인`.

10. **수용 (`camping-power.json` 유그린 PB770 — `고르는 이유` 등 KC 문구 제거)**
    - **반영 내용 (`git diff`)**: `## 이 제품을 고르는 이유` 둘째 항목에서 KC 문구를 빼고 `**컴팩트한 본체 크기와 다중 포트 구성**: 크기 (143*105*77)±0.5mm 규격에 고출력 USB-C 3개·USB-A 2개 포트 구성을 갖췄습니다 [1][2].` 로 변경, `specSummary` 끝 `, KC XU103175-24004C` 삭제, `recommendReason` 의 `·KC 인증` 삭제(`상세 사양` 표 행은 유지).

11. **수용 (`ultrasonic-warm-humidifiers.json` 신일·`high-precision-gaming-mice.json` G304 `고르는 이유` KC·전파인증 문구 제거)**
    - **반영 내용 (`git diff`)**: 신일 `SUH-US380W` 의 `## 이 제품을 고르는 이유` 둘째 항목과 G304 의 `## 이 제품을 고르는 이유`·`recommendReason` 에서 KC·전파인증 문구를 제거하고 `상세 사양` 표 및 `안전·관리` 단에만 유지했습니다.

12. **수용 ([ISSUE-SELECTION.md](file:///Users/macmini/Lifipedia/docs/reviews/video/ISSUE-SELECTION.md) §7 기간·출처 URL 2곳·#1 보류 반영)**
    - **반영 내용 (`git diff`)**: §7 표에 `이슈 발생일`, `확인일`, `출처 URL (2곳 · 확인일 2026-12-20)` 열을 추가하고, #1(스팀 겨울 할인 → 마우스)을 `보류`(`세일 → 게임 구매 동기, 마우스 교체 동기와 직접 인과 없음`)로 변경했습니다. #2는 `2026-12-19` 네이버 연말 검색 결산 보도(`nanumy.co.kr`·`wikitree.co.kr`), #4는 `2026-12-17` 연말 홈카페 기획전(`biz.chosun.com`)·`12-16` 겨울 음료/간식 보도(`mobile.newsis.com`) 등 전 행 2개씩 **정적 HTTP 200·`robots.txt` 허용** URL 을 직접 검증해 붙였습니다(#8 독감 `12-11` 및 #10 두바이 쿠키 `2026-01` 은 3일 초과로 `제외(기간 + 질병/억지 연결)` 판정).

13. **확인 (TIMEOUT 기록 참고)**
    - 1차 재개 작업 17분 소요에 따른 대기 한도 표기 확인했습니다. 앞으로 단계별 커밋·보고로 끊어 진행합니다.

## 열어 본 URL / 못 연 URL
- **Orca 내장 브라우저 직접 확인** (모두 스냅샷 확인 후 탭 닫음, 열린 탭 0):
  - `https://ankerkorea.co.kr/product/detail.html?product_no=30` (`84,900원`, 구매가능)
  - `https://www.kituramimall.com/goods/goods_view.php?goodsNo=1000002892` (`KMA-21 (싱글) [품절]`)
  - `https://www.gomiro.com/goods/goods_view.php?goodsNo=1000000202` (`229,000원`, 구매가능)
  - `https://www.e-himart.co.kr/app/goods/goodsDetail?goodsNo=0000478794` (`일시품절`·`판매종료`)
  - `https://www.bose.co.kr/shop_view/?idx=282` (`519,000원`, `494,000원 타임세일`)
  - `http://www.gayamy.co.kr/shop/shopdetail.html?branduid=982068` (`일시 품절`)
  - `https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10359992` (`품절`)
  - `https://livin.co.kr/product/detail.html?product_no=307` (`45,000 won`, 구매가능)
  - `https://ogcamping.com/product/detail.html?product_no=11895` (`품절`)
  - `https://www.e-himart.co.kr/app/goods/goodsDetail?goodsNo=0072615198` (`239,000원`, 구매가능)
  - `https://www.e-himart.co.kr/app/goods/goodsDetail?goodsNo=0072173732` (`[비밀특가] 53,100원`)
  - `https://www.compuzone.co.kr/product/product_detail.htm?ProductNo=1393800` (`판매가 79,000원`, 구매가능)
- **정적 HTTP 200 · `robots.txt` 허용 확인 (`ISSUE-SELECTION.md` #1~#10 전체 20개 URL)**: `gamemeca.com`, `game.donga.com`, `nanumy.co.kr`, `wikitree.co.kr`, `korea.kr` (2건), `biz.chosun.com`, `mobile.newsis.com` (3건), `dailian.co.kr`, `weather.go.kr`, `yna.co.kr`, `boannews.com`, `safetimes.co.kr`, `chosun.com`, `koreaiin.com`, `it.chosun.com` (2건), `hankookilbo.com`. (`robots.txt` 비허용 `ddaily.co.kr`, `seoul.co.kr`, `mk.co.kr`, `hani.co.kr`, `hankyung.com` 은 사용하지 않음)

## 검증 결과 (최종 편집 후 직접 실행)
- `npm run content:check -- content/winter-insulated-flasks.json content/carbon-electric-mats.json content/anc-headphones.json content/ultrasonic-warm-humidifiers.json content/aluminum-roll-tables.json content/camping-power.json content/high-precision-gaming-mice.json`: **7개 모두 오류 0** (경고: `anc-headphones.json` 기존 `50시간`·`30시간` 2건, `camping-power.json` 기존 `256wh`·`korea.kr` 공유 2건, 나머지 5개 파일 **경고 0**).
- `python3 scripts/collect-facts.py` (위 7개 파일): 금번 수정·추가 인용 **NOT_FOUND 0** (`winter-insulated-flasks`, `carbon-electric-mats`, `aluminum-roll-tables`, `high-precision-gaming-mice` 전체 `NOT_FOUND 0`; `anc-headphones` 기존 `SKIP_ROBOTS`/`JS의심`, `ultrasonic-warm-humidifiers` 기존 케어팟 `onnuri.ai` 2건, `camping-power` `us.ugreen.com` 429·브라우저 확인 2건).

## 못 한 일
- 없음.
