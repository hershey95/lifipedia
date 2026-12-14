# 3편 — 무선 노이즈캔슬링 이어폰 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/earbuds/`
> **최종 갱신**: 2026-12-14 (`COPY-AUDIT.md` 반영: `가성비`·`예산`·`부담`·`충분히` 제거, KC 전파·안전인증 확인 추가, 숏폼 `< 60s` (`53.90s`) 단축 및 4K·9:16 재렌더 완료)
> **저작권 고지**: 사진·영상 저작권은 각 제조사(Anker Korea, Samsung, Apple)에 있음.

---

## 1. 공식 이미지·영상 시각 검수 결과

### 사용 확정 (이미지 5장 + 공식 영상 1편 — 시각 검수 완료)

| 구분 | 파일명 | 크기 / 해상도·길이 | 출처 URL | 검수 메모 |
| :--- | :--- | :--- | :--- | :--- |
| **저가 (P30i)** | `anker_p30i_1.jpg` | `70,948B` · `1024×1024` JPG | `https://ankerkorea.com/product/detail.html?product_no=699` (공식몰 대표 상품 이미지) | **클린 제품 단독 컷** (홍보 배너·문구 없음). 4K 화면에서는 블러 앰비언트 배경 위 선명한 크기로 배치 |
| **중가 (버즈3 FE)** | `samsung_buds3fe_1_cropped.jpg` | `619,625B` · `3840×2160` JPG | `https://img.global.news.samsung.com/global/wp-content/uploads/2025/08/Samsung-Mobile-Galaxy-Buds-FE-series-Galaxy-Buds3-FE_dl1F.jpg` 원본 크롭 | **Claude 검수 반영**: 원본 상단의 홍보 문구(`Worth it for the sound alone`)를 완전히 잘라낸 네이티브 4K 제품 단독 컷 (`crop=7540:4242:572:1580,scale=3840:2160`, 시각 재검수 완료) |
| **중가 (버즈3 FE)** | `samsung_buds3fe_2.jpg` | `2,936,798B` · `8000×5870` JPG | `https://img.global.news.samsung.com/global/wp-content/uploads/2025/08/Samsung-Mobile-Galaxy-Buds-FE-series-Galaxy-Buds3-FE_dl2FF.jpg` (삼성 글로벌 뉴스룸 공식 보도 사진) | **가로형 공식 착용 컷** (롱폼 16:9 적합). `Galaxy AI`는 `FACTS.md`에 없으므로 대본·자막 근거로 미사용 |
| **중가 (버즈3 FE)** | `samsung_buds3fe_3.jpg` | `12,188,200B` · `4134×5846` JPG | `https://img.global.news.samsung.com/global/wp-content/uploads/2025/08/Samsung-Mobile-Galaxy-Buds-FE-series-Galaxy-Buds3-FE_dl3.jpg` (삼성 글로벌 뉴스룸 공식 보도 사진) | **세로형 공식 착용 컷** (숏폼 9:16 적합). `Galaxy AI`는 `FACTS.md`에 없으므로 대본·자막 근거로 미사용 |
| **고가 (에어팟 프로 3)** | `apple_airpodspro3_1.png` | `148,494B` · `1200×630` PNG | `https://www.apple.com/kr/airpods-pro/` (Apple 공식 OG/제품 이미지) | **클린 제품 단독 컷** (배너·문구 없음). 블러 앰비언트 배경 위 배치 |
| **고가 (에어팟 프로 3)** | `apple_airpodspro3_official.mp4` | `12,827,234B` · `1920×1080` 30fps · `47.87s` | `https://www.youtube.com/watch?v=EMmKs8vMKhU` (Apple 공식 YouTube 채널) | **사용 구간 한정**: `00:11~00:14`(심박수 측정), `00:27~00:30`(실시간 번역), `00:34~00:40`(제품·충전 케이스·ANC 8시간) |

### 사용 제외 (시각 검수에서 부적합 판정)

* `samsung_buds3fe_1.jpg` (원본 미크롭, `9,883,146B`): 상단 홍보 문구(`Worth it for the sound alone`) 포함 → 크롭본 `samsung_buds3fe_1_cropped.jpg`로 대체
* `anker_p30i_2.png` (`538,231B`, `1000×1000`): `"ANKER 글로벌 1위 누적 판매 1억 2천만 대"` 쇼핑몰 홍보 배너 포함 → **제외**
* `anker_p30i_3.jpg` (`97,921B`, `1000×1000`): `"필요한 기능만 쏙"` 마케팅 인포그래픽 문구 포함 → **제외**
* `apple_airpodspro3_official.mp4` 일부 구간:
  * `00:02~00:06` (`"The world's best in-ear Active Noise Cancellation"`): 사실표 비교 우위 금지 규칙 위반 → **제외**
  * `00:22~00:26` (`"A clinical-grade Hearing Aid feature"`): `FACTS.md` 미포함 기능 → **제외**

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)

* **4K 그래픽 (`3840×2160` PNG 7종, Chrome headless 렌더링, 하단 흰 띠 없음·오버플로 없음 시각 검수 완료)**:
  * `opening_lineup.png` (`1,680,017B`), `spec_p30i.png` (`1,551,061B`), `spec_buds3fe.png` (`2,762,330B`), `spec_airpodspro3.png` (`1,426,809B`), `alternatives_card.png` (`1,429,729B`), `safety_earbuds.png` (`1,772,902B`), `summary_table.png` (`1,808,305B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (B안 확정: `"비교하고 찾는 수고, 저희가 대신합니다."`)**: `00_intro.wav` (`3.82s`), `short_00_intro.wav` (`3.82s`)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (`22.20s`), `02_low_p30i.wav` (`47.26s`), `03_mid_buds3fe.wav` (`39.17s`), `04_high_airpodspro3.wav` (`37.10s`), `05_alternatives.wav` (`21.29s`), `06_safety.wav` (`29.66s`), `07_outro.wav` (`31.94s`)
  * **숏폼 본편 (1트랙, `+16%`)**: `short_01_body.wav` (`49.30s`)

---

## 3. Final Cut Pro 타임라인 (`.fcpxml` v1.10) & 최종 MP4

* **롱폼 (`3840×2160` 4K 30fps, `236.57s`)**: `/Users/macmini/Movies/lifipedia-video-assets/earbuds/earbuds-3way-longform.fcpxml` (`11,558B`) → `/Users/macmini/Movies/lifipedia-video-assets/earbuds/earbuds-3way-longform.mp4` (`221,564,905B` / `211.3 MB`)
  * 인트로(`S01_Intro_Swappable`)는 `00_intro.wav` 및 `S01_Intro_Title_Swappable` 자막 클립으로 분리 배치
  * Apple 공식 영상은 클린 구간(`34s~40s`, `11s~14s`, `27s~30s`)만 음소거(`-96dB`) 서브클립으로 배치
* **숏폼 (`1080×1920` 9:16 30fps, `53.90s`)**: `/Users/macmini/Movies/lifipedia-video-assets/earbuds/earbuds-3way-shortform.fcpxml` (`4,887B`) → `/Users/macmini/Movies/lifipedia-video-assets/earbuds/earbuds-3way-shortform.mp4` (`21,369,076B` / `20.4 MB`)
  * 인트로(`SH01_Intro_Swappable`)는 `short_00_intro.wav` 및 `SH01_Intro_Title_Swappable` 자막 클립으로 분리 배치
