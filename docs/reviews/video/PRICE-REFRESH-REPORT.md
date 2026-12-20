# 재확인 필요 13편 대표 3종 오늘자 가격·재고 점검 보고서 (`PRICE-REFRESH-REPORT.md`)

> **점검일**: `2026-12-20` · **지시 출처**: Claude Orca `msg_39d621393af8`
> **대상**: [UPLOAD-READY.md](file:///Users/macmini/Lifipedia-video/docs/reviews/video/UPLOAD-READY.md) 내 `7일 이상 경과` 13편 × 대표 3종 = **39개 제품**
> **제약 준수**: `content/*.json`·`shorts_spec.json`·MP4 **미수정** (`안티-정기` 문서 가격·품절 반영 후 재렌더 대기)

---

## 1. 점검 요약 (`2026-12-20` 확인 기준 · 총 39건)
- **가격 변동 (`4건`)**: `Ep2 고가`(크레모아 멀티페이스 L `259,000 → 207,000원`), `Ep3 저가`(앤커 P30i `28,900 → 49,990원`), `Ep3 중가`(갤럭시 버즈3 FE `139,000 → 159,000원`), `Ep15 고가`(니모 로머 XL `358,200 → 398,000원 · 회원가입 최대 340,290원`)
- **전 판매처 품절·구매 불가 (`6건`)**: `Ep7 저가`(코베아 라이트 에어매트 II), `Ep8 저가`(트루버 덕다운 800g), `Ep8 고가`(써머레스트 하이페리온 -6C R), `Ep9 저가`(코베아 이지 돔 II 4인용), `Ep9 고가`(MSR 해비튜드 4), `Ep12 고가`(헬리녹스 테이블원 하드탑)
- **주 판매처 품절·문서 내 공식 백업 판매처 정상 판매 (`1건`)**: `Ep6 중가`(MSR 포켓로켓 2 — `campingcore` 품절, 공식 `msrgear.co.kr` `70,000원` 정상 판매)
- **가격·재고 동일 (`28건`, 부분 옵션 색상 품절 포함)**: `Ep5·Ep10·Ep13·Ep14·Ep16`(각 전 3종 동일), `Ep6`(저·고 동일 + 중가 백업 동일), `Ep2`(저·중 동일), `Ep3`(고 동일), `Ep7`(중·고 동일), `Ep8`(중 동일), `Ep9`(중 동일), `Ep12`(저·중 동일), `Ep15`(저·중 동일)
- **영향 편 요약**:
  - **문서 수정·대표 재선정 또는 가격 갱신 필요 (`7편`)**: `Ep2`, `Ep3`, `Ep7`, `Ep8`, `Ep9`, `Ep12`, `Ep15` *(+ `Ep6`은 주 URL `msrgear.co.kr` 상향 권장)*
  - **가격·품절 변동 없음 (`5편` + `Ep6` 백업 기준)**: `Ep5`, `Ep10`, `Ep13`, `Ep14`, `Ep16`

---

## 2. 39종 통합 점검표 (차이·품절 항목 상단 정렬)

| 편 | 제품 | 문서 `priceKrw` | 오늘 확인가 | 판매처 URL | 품절 여부 | 차이 | 확인 방법·비고 |
|---|---|---|---|---|---|---|---|
| **Ep2** | 크레모아 멀티페이스 L (고가) | `259,000원` | **`207,000원`** | https://m.prismlight.co.kr/product/detail.html?product_no=699 | 정상 판매 | **`-52,000원` (20% 할인)** | Orca 브라우저 확인 (`정가 259,000원 → 20% 207,000원`) |
| **Ep3** | 앤커 사운드코어 P30i (저가) | `28,900원` | **`49,990원`** | https://ankerkorea.co.kr/product/%EC%95%A4%EC%BB%A4-%EC%82%AC%EC%9A%B4%EB%93%9C%EC%BD%94%EC%96%B4-p30ir50i-nc-%EB%85%B8%EC%9D%B4%EC%A6%88%EC%BA%94%EC%8A%AC%EB%A7%81-%EB%B8%94%EB%A3%A8%ED%88%AC%EC%8A%A4-%EC%9D%B4%EC%96%B4%ED%8F%B0-a3959/42/ | 정상 판매 | **`+21,090원` (할인 종료)** | Orca 브라우저 확인 (`할인·공구가 종료, 일반 판매가 49,990원`) |
| **Ep3** | 삼성 갤럭시 버즈3 FE (중가) | `139,000원` | **`159,000원`** | https://www.samsung.com/sec/buds/galaxy-buds3-r420/SM-R420NZKAKOO/ | 정상 판매 | **`+20,000원`** | Orca 브라우저 확인 (`최대 혜택가 159,000원`) |
| **Ep15** | 니모 로머 XL 자충매트 (고가) | `358,200원` | **`398,000원`** *(회원 340,290원)* | https://ocamp.co.kr/product/%EB%8B%88%EB%AA%A8-%EB%A1%9C%EB%A8%B8nemoroamer/3611/ | 정상 판매 | **`+39,800원` (10% 할인 조건 변동)** | Orca 브라우저 확인 (`SINGLE WIDE`, 정가 398,000원·회원 최대 혜택가 340,290원) |
| **Ep8** | 트루버 국산 덕다운 오리털 침낭 800g (저가) | `179,000원` | `179,000원` / 백업 `199,000원` | https://atozcamping.co.kr/product/%ED%8A%B8%EB%A3%A8%EB%B2%84-%EA%B5%AD%EC%82%B0-%EB%8D%95%EB%8B%A4%EC%9A%B4-%EC%98%A4%EB%A6%AC%ED%84%B8-%EC%B9%A8%EB%82%AD/980/ | **전 옵션 품절 (`SOLD OUT`)** | **품절 (백업 포함)** | Orca 브라우저 확인 (아토즈캠핑 800/1200 모두 품절, 백업 `truver.co.kr/232`도 `199,000원` 전 옵션 품절) |
| **Ep8** | 써머레스트 하이페리온 -6C R (고가) | `652,000원` | `652,000원` | https://sierraoutdoor.co.kr/product/detail.html?product_no=1491 | **품절** | **옵션 품절** | Orca 브라우저 확인 (`히페리온 -6C [품절]`) |
| **Ep7** | 코베아 라이트 에어매트 II (저가) | `68,000원` | `68,000원` | https://campingcore.co.kr/product/kovea-%EC%BD%94%EB%B2%A0%EC%95%84-%EB%9D%BC%EC%9D%B4%ED%8A%B8-%EC%97%90%EC%96%B4%EB%A7%A4%ED%8A%B8ii-2%EA%B0%80%EC%A7%80-%EC%83%89%EC%83%81-%EC%BA%A0%ED%95%91-%EC%B0%A8%EB%B0%95-%EB%B0%B1%ED%8C%A8%ED%82%B9-%EB%A7%A4%ED%8A%B8%EB%A6%AC%EC%8A%A4/281/ | **전 옵션 품절 (`SOLD OUT`)** | **품절 (백업 별도 모델)** | Orca 브라우저 확인 (`그린·옐로우 [품절]`, 백업 `kovea.co.kr/2674`는 구형 `싱글 35,000원`) |
| **Ep9** | 코베아 이지 돔 II 4인용 (저가) | `330,000원` | `330,000원` | https://m.campingcore.co.kr/product/kovea-%EC%BD%94%EB%B2%A0%EC%95%84-%EC%9D%B4%EC%A7%80%EB%8F%94-ii-4%EC%9D%B8%EC%9A%A9-%EB%8F%94-%EC%BA%A0%ED%95%91-%ED%85%90%ED%8A%B8/451/ | **품절 (`SOLD OUT`)** | **품절 (백업 미표시)** | Orca 브라우저 확인 (캠핑코어 품절, 백업 `aceoutdoor brand_uid=9006` 상품 미표시) |
| **Ep9** | MSR 해비튜드 4 (고가) | `650,000원` | `650,000원` / 백업 `950,000원` | https://m.campingcore.co.kr/product/msr-%ED%95%B4%EB%B9%84%ED%8A%9C%EB%93%9C-4-%EA%B2%BD%EB%9F%89-%ED%9B%BC%EB%AF%B8%EB%A6%AC-%EB%AF%B8%EB%8B%88%EB%A9%80-%ED%85%90%ED%8A%B8/977/ | **품절 (`SOLD OUT`)** | **품절·구매 불가 (백업 포함)** | Orca 브라우저 확인 (캠핑코어 품절, 백업 `yesmountain`도 `950,000원 구매 불가`) |
| **Ep12** | 헬리녹스 테이블원 하드탑 (고가) | `147,000원` | `147,000원` | https://ilcamp.co.kr/product/%ED%97%AC%EB%A6%AC%EB%85%B9%EC%8A%A4-%ED%85%8C%EC%9D%B4%EB%B8%94%EC%9B%90-%ED%95%98%EB%93%9C%ED%83%91-%EC%BD%94%EC%9A%94%ED%85%8C%ED%83%84/7753/ | **품절 (`SOLD OUT`)** | **품절 (백업 포함)** | Orca 브라우저 확인 (아이엘캠핑 품절, 백업 `campingcore/1791`도 `147,000원 SOLD OUT`) |
| **Ep6** | MSR 포켓로켓 2 (중가) | `70,000원` | `70,000원` | http://www.msrgear.co.kr/%EC%83%81%ED%92%88/pocket-rocket-2-%ED%8F%AC%EC%BC%93-%EB%A1%9C%EC%BC%93-2/ | **주 URL 품절 · 공식몰 정상 판매** | **판매처 전환 필요 (가격 동일)** | Orca 브라우저 확인 (`m.campingcore/966` 품절 → 공식 `msrgear.co.kr` `₩70,000` 정상 판매) |
| **Ep2** | 루메나 LED 캠핑랜턴 플러스 2 (저가) | `99,000원` | `99,000원` | https://lumena.co.kr/product/detail.html?product_no=365 | 정상 판매 | 동일 | Orca 브라우저 확인 (`99,000원`, 2색상 정상 판매) |
| **Ep2** | 루메나 LED 캠핑랜턴 5.1CH PRO 2 (중가) | `149,000원` | `149,000원` | https://lumena.co.kr/product/detail.html?product_no=600 | 정상 판매 *(베이지 품절)* | 동일 | Orca 브라우저 확인 (`149,000원`, 메탈릭 블랙 정상 판매) |
| **Ep3** | 애플 에어팟 프로 3 (고가) | `369,000원` | `369,000원` | https://www.apple.com/kr/shop/buy-airpods/airpods-pro-3 | 정상 판매 | 동일 | HTTP 200 + Orca 브라우저 확인 (`₩369,000`) |
| **Ep15** | 코베아 허니콤 자충매트 싱글 R-5 샌드 (저가) | `99,000원` | `99,000원` | https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10641142 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`99,000`, `InStock`) |
| **Ep15** | 마운트리버 에어매트 M110 슈퍼싱글 (중가) | `189,000원` | `189,000원` | https://handshome.co.kr/goods/view?no=14657 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`189,000`, `InStock`) |
| **Ep13** | 피엔코 고화력 그리들 버너 (저가) | `84,900원` | `84,900원` | https://szmall.co.kr/product/%ED%94%BC%EC%97%94%EC%BD%94-%EA%B3%A0%ED%99%94%EB%A0%A5-%EA%B7%B8%EB%A6%AC%EB%93%A4-%EB%B2%84%EB%84%88-pb-900k-%EC%98%B5%EC%85%98-%EC%B9%B4%ED%82%A4-%EC%B9%BC%EB%9D%BC-%EC%B6%94%EA%B0%80/1930/ | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`og:price 84900`, `InStock`) |
| **Ep13** | 브루클린웍스 멀티 플랫 버너 (중가) | `140,000원` | `140,000원` | https://brooklynworks.co.kr/product/%EB%A9%80%ED%8B%B0-%ED%94%8C%EB%9E%AB-%EB%B2%84%EB%84%88/1189/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`￦140,000`, `BUY NOW`) |
| **Ep13** | 코베아 스토브 알파 (고가) | `265,000원` | `265,000원` | https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10641107 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`265,000`, `InStock`) |
| **Ep8** | 써머레스트 파섹 -6C (중가) | `560,000원` | `560,000원` | https://sierraoutdoor.co.kr/product/detail.html?product_no=3100 | 정상 판매 | 동일 | Orca 브라우저 확인 (`560,000원`, 옵션 `파섹 -6C` 정상 판매) |
| **Ep10** | 코베아 컴피 릴렉스 롱 체어 (저가) | `65,000원` | `65,000원` | https://kovea.co.kr/product/%EC%BB%B4%ED%94%BC%EB%A6%B4%EB%A0%89%EC%8A%A4%EB%A1%B1%EC%B2%B4%EC%96%B4-%EC%BA%A0%ED%95%91%EC%9D%98%EC%9E%90/3075/ | 정상 판매 *(카키 품절)* | 동일 | Orca 브라우저 확인 (`65,000원`, 블랙 정상 판매) |
| **Ep10** | 스노우피크 로우체어30 브라운 (중가) | `190,000원` | `190,000원` | https://ilcamp.co.kr/product/%EC%8A%A4%EB%85%B8%EC%9A%B0%ED%94%BC%ED%81%AC-%EB%A1%9C%EC%9A%B0%EC%B2%B4%EC%96%B430-%EB%B8%8C%EB%9D%BC%EC%9A%B4-lv-091br/3505/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`190,000원`, `바로 구매`) |
| **Ep10** | 헬리녹스 사바나 체어 (고가) | `220,000원` | `220,000원` | https://ilcamp.co.kr/product/%ED%97%AC%EB%A6%AC%EB%85%B9%EC%8A%A4-%EC%82%AC%EB%B0%94%EB%82%98-%EC%B2%B4%EC%96%B4-%EB%B8%94%EB%9E%99/5065/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`220,000원`, `바로 구매`) |
| **Ep14** | 코베아 와일드 버사틸 반합 실버 (저가) | `33,000원` | `33,000원` | https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10641145 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`33,000`, `InStock`) |
| **Ep14** | 몽벨 알파인 사각 쿠커 12+13 세트 (중가) | `79,000원` | `79,000원` | https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10556560 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`79,000`, `InStock`) |
| **Ep14** | 몽벨 알파인 쿠커 18+20 팬 세트 (고가) | `110,000원` | `110,000원` | https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10613064 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`110,000`, `InStock`) |
| **Ep7** | 써머레스트 네오에어 엑스라이트 NXT R (중가) | `280,000원` | `280,000원` | http://www.msrgear.co.kr/%EC%83%81%ED%92%88/neoair-xlite-nxt%EB%84%A4%EC%98%A4%EC%97%90%EC%96%B4-%EC%97%91%EC%8A%A4%EB%9D%BC%EC%9D%B4%ED%8A%B8/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`R ₩280,000`, `상품 구매하기`) |
| **Ep7** | 써머레스트 네오에어 엑스썸 NXT R (고가) | `320,000원` | `320,000원` | http://www.msrgear.co.kr/%EC%83%81%ED%92%88/neoair-xtherm-nxt%EB%84%A4%EC%98%A4%EC%97%90%EC%96%B4-%EC%97%91%EC%8A%A4%EC%8D%B8/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`R ₩320,000`, `상품 구매하기`) |
| **Ep9** | MSR 엘릭서 3 2025 (중가) | `530,000원` | `530,000원` | http://www.msrgear.co.kr/%EC%83%81%ED%92%88/elixir-3-2025%EC%97%98%EB%A6%AD%EC%84%9C3-2025/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`₩530,000`, `상품 구매하기`) |
| **Ep6** | 코베아 캠프1 호스 스토브 (저가) | `48,000원` | `48,000원` | https://campingcore.co.kr/product/%EC%BD%94%EB%B2%A0%EC%95%84-kovea-%EC%BA%A0%ED%94%841/1552/ | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`og:price 48000`, `InStock`) |
| **Ep6** | 소토 윈드마스터 SOD-310 / K310 (고가) | `135,000원` | `135,000원` | https://koyaf.co.kr/product/%EC%86%8C%ED%86%A0-%EC%9C%88%EB%93%9C%EB%A7%88%EC%8A%A4%ED%84%B0-%EC%8A%A4%ED%86%A0%EB%B8%8C-%EC%B4%88%EA%B2%BD%EB%9F%89-%EB%B0%B1%ED%8C%A8%ED%82%B9-%EB%B2%84%EB%84%88-sod-310/917/ | 정상 판매 | 동일 | Orca 브라우저 확인 (코야프 `135,000원`·백업 아토즈캠핑 `135,000원` 모두 정상 판매) |
| **Ep5** | 코베아 알파인 업 체어 V (저가) | `26,000원` | `26,000원` | https://kovea.co.kr/product/%EC%95%8C%ED%8C%8C%EC%9D%B8-%EC%97%85-%EC%B2%B4%EC%96%B4-v-%EA%B2%BD%EB%9F%89-%EC%BA%A0%ED%95%91-%EC%9D%98%EC%9E%90/3008/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`26,000원`, `구매하기`) |
| **Ep5** | 헬리녹스 체어원 (중가) | `115,000원` | `115,000원` | https://helinox.co.kr/shop/shopdetail.html?branduid=3552539 | 정상 판매 *(리미티드색 품절)* | 동일 | Orca 브라우저 확인 (`블랙·코요테탄 115,000원` 정상 판매, 써머 시너리만 품절) |
| **Ep5** | 헬리녹스 체어제로 하이백 블랙 (고가) | `180,000원` | `180,000원` | https://m.campingcore.co.kr/product/detail.html?product_no=1538 | 정상 판매 | 동일 | Orca 브라우저 확인 (`180,000원`, `구매하기`) |
| **Ep16** | 코베아 템플라도 600 사각 침낭 (저가) | `45,000원` | `45,000원` | https://handshome.co.kr/goods/view?no=13976 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`45,000`, `InStock`) |
| **Ep16** | 코베아 템플라도 1500 사각 침낭 (중가) | `65,000원` | `65,000원` | https://campingcore.co.kr/product/kovea-%EC%BD%94%EB%B2%A0%EC%95%84-%ED%85%9C%ED%94%8C%EB%9D%BC%EB%8F%84-1500-%ED%95%98%EA%B3%84-%EC%B9%A8%EB%82%AD-%EC%BA%A0%ED%95%91-%EC%9D%B4%EB%B6%88-%EC%B9%A8%EA%B5%AC-%EC%B0%A8%EB%B0%95/1724/ | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`og:price 65000`, `InStock`) |
| **Ep16** | 데오스 에코다운 사각침낭 500/1500 (고가) | `129,000원` | `129,000원` | https://ocamp.co.kr/product/%EB%8D%B0%EC%98%A4%EC%8A%A4-%EC%97%90%EC%BD%94%EB%8B%A4%EC%9A%B4-%EC%82%AC%EA%B0%81%EC%B9%A8%EB%82%AD-%EC%98%AC%EB%A6%AC%EB%B8%8C5001500deos/18456/ | 정상 판매 | 동일 | Orca 브라우저 확인 (`500g 혜택가 129,000원`, `구매하기`) |
| **Ep12** | 라이프 울트라 테이블 테트라 솔로 (저가) | `29,000원` | `29,000원` | https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10633590 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`29,000`, `InStock`) |
| **Ep12** | 소토 필드 카이트 (중가) | `60,000원` | `60,000원` | https://www.aceoutdoor.com/shop/shopdetail.html?branduid=10641684 | 정상 판매 | 동일 | 정적 HTTP 200 확인 (`60,000`, `InStock`) |

---

## 3. Orca 내장 브라우저 열람 URL 및 못 연 URL 기록 (`2026-12-20`)
- **Orca 브라우저 직접 열람 확인 (`35` URL, CAPTCHA·로그인 차단 0건)**:
  - `lumena.co.kr/product/detail.html?product_no=365`, `product_no=600`
  - `m.prismlight.co.kr/product/detail.html?product_no=699`
  - `ankerkorea.co.kr/.../a3959/42/`, `samsung.com/sec/buds/galaxy-buds3-r420/SM-R420NZKAKOO/`, `apple.com/kr/shop/buy-airpods/airpods-pro-3`
  - `ocamp.co.kr/product/.../3611/`, `campingcore.co.kr/.../995/`, `ocamp.co.kr/product/.../18456/`
  - `brooklynworks.co.kr/product/.../1189/`
  - `atozcamping.co.kr/product/.../980/`, `truver.co.kr/product/.../232/`
  - `sierraoutdoor.co.kr/product/detail.html?product_no=3100`, `product_no=1491`
  - `kovea.co.kr/product/.../3075/`, `3008/`, `2674/`
  - `ilcamp.co.kr/product/.../3505/`, `5065/`, `7753/`
  - `helinox.co.kr/shop/shopdetail.html?branduid=3552539`
  - `campingcore.co.kr/product/.../281/`, `1791/`, `m.campingcore.co.kr/product/.../451/`, `977/`, `966/`, `1538`
  - `msrgear.co.kr/상품/neoair-xlite-nxt...`, `neoair-xtherm-nxt...`, `elixir-3-2025...`, `pocket-rocket-2...`
  - `yesmountain.com/goods/goods_view.php?goodsNo=1000001284`
  - `koyaf.co.kr/product/.../917/`, `atozcamping.co.kr/product/detail.html?product_no=2431`
  - `aceoutdoor.com/m/product_detail.html?brand_uid=9006` *(페이지 본문 미표시)*
- **못 연 URL**: `camp.roundr.co.kr/products/therm-a-rest-parsec-20f-6c`, `therm-a-rest-hyperion-20f-6c` (빈 화면/미응답 — 주 판매처 `sierraoutdoor.co.kr`에서 이미 확인 완료)
