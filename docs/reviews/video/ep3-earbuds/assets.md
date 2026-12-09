# 3편 — 무선 노이즈캔슬링 이어폰 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/earbuds/`
> **최종 갱신**: 2026-12-10 (공식 이미지·영상 수집 및 시각 검수 완료 — 홍보 배너·비교 우위 영문 컷 제외 기준 확정)
> **저작권 고지**: 사진·영상 저작권은 각 제조사(Anker Korea, Samsung, Apple)에 있음.

---

## 1. 공식 이미지·영상 시각 검수 결과

### 사용 확정 (이미지 5장 + 공식 영상 1편 — 시각 검수 완료)

| 구분 | 파일명 | 크기 / 해상도·길이 | 출처 URL | 검수 메모 |
| :--- | :--- | :--- | :--- | :--- |
| **저가 (P30i)** | `anker_p30i_1.jpg` | `70,948B` · `1024×1024` JPG | `https://ankerkorea.com/product/detail.html?product_no=699` (공식몰 대표 상품 이미지) | **클린 제품 단독 컷** (홍보 배너·문구 없음). 4K 화면에서는 블러 앰비언트 배경 위 선명한 크기로 배치 |
| **중가 (버즈3 FE)** | `samsung_buds3fe_1.jpg` | `9,883,146B` · `8684×5822` JPG | `https://img.global.news.samsung.com/global/wp-content/uploads/2025/08/Samsung-Mobile-Galaxy-Buds-FE-series-Galaxy-Buds3-FE_dl1F.jpg` (삼성 글로벌 뉴스룸 공식 보도 사진) | **초고해상도 공식 제품 렌더** (쇼핑몰 홍보 배너 없음, 상단 영문 타이틀은 필요 시 4K 프레이밍으로 크롭 가능) |
| **중가 (버즈3 FE)** | `samsung_buds3fe_2.jpg` | `2,936,798B` · `8000×5870` JPG | `https://img.global.news.samsung.com/global/wp-content/uploads/2025/08/Samsung-Mobile-Galaxy-Buds-FE-series-Galaxy-Buds3-FE_dl2FF.jpg` (삼성 글로벌 뉴스룸 공식 보도 사진) | **가로형 공식 착용 컷** (롱폼 16:9 적합, 쇼핑몰 배너 없음) |
| **중가 (버즈3 FE)** | `samsung_buds3fe_3.jpg` | `12,188,200B` · `4134×5846` JPG | `https://img.global.news.samsung.com/global/wp-content/uploads/2025/08/Samsung-Mobile-Galaxy-Buds-FE-series-Galaxy-Buds3-FE_dl3.jpg` (삼성 글로벌 뉴스룸 공식 보도 사진) | **세로형 공식 착용 컷** (숏폼 9:16 적합, 쇼핑몰 배너 없음) |
| **고가 (에어팟 프로 3)** | `apple_airpodspro3_1.png` | `148,494B` · `1200×630` PNG | `https://www.apple.com/kr/airpods-pro/` (Apple 공식 OG/제품 이미지) | **클린 제품 단독 컷** (배너·문구 없음). 블러 앰비언트 배경 위 배치 |
| **고가 (에어팟 프로 3)** | `apple_airpodspro3_official.mp4` | `12,827,234B` · `1920×1080` 30fps · `47.87s` | `https://www.youtube.com/watch?v=EMmKs8vMKhU` (Apple 공식 YouTube 채널) | **사용 구간 한정**: `00:11~00:14`(심박수 측정), `00:27~00:30`(실시간 번역), `00:34~00:40`(제품·충전 케이스·ANC 8시간) |

### 사용 제외 (시각 검수에서 부적합 판정)

* `anker_p30i_2.png` (`538,231B`, `1000×1000`): `"ANKER 글로벌 1위 누적 판매 1억 2천만 대"` 쇼핑몰 홍보 배너 포함 → **샷 리스트·타임라인 제외**
* `anker_p30i_3.jpg` (`97,921B`, `1000×1000`): `"필요한 기능만 쏙"` 마케팅 인포그래픽 문구 포함 → **샷 리스트·타임라인 제외**
* `apple_airpodspro3_official.mp4` 일부 구간:
  * `00:02~00:06` (`"The world's best in-ear Active Noise Cancellation"`): 사실표 비교 우위 금지 규칙 위반 → **제외**
  * `00:22~00:26` (`"A clinical-grade Hearing Aid feature"`): `FACTS.md` 미포함 기능 → **제외**

---

## 2. 다음 제작 단계 예정 자산 (Claude 검수 후 진행)

* 4K 그래픽 (`graphics/`, `3840×2160` PNG): `opening_lineup.png`, `spec_p30i.png`, `spec_buds3fe.png`, `spec_airpodspro3.png`, `alternatives_card.png`, `safety_earbuds.png`, `summary_table.png`
* `edge-tts` 한국어 내레이션 (`tts/`, `ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 인트로 B안 분리)
* Final Cut Pro 타임라인 (`.fcpxml` v1.10): 롱폼 `3840×2160` 4K 30fps + 숏폼 `1080×1920` 9:16 30fps
