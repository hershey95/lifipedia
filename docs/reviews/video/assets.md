# 캠핑·차박 전기 영상 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/camping-power/`
> **최종 갱신**: 2026-12-05 (사용자 지시로 Lifipedia 화면 녹화 생략 → 공식 영상 다운로드 + `edge-tts` + 4K 자체 그래픽으로 Gap 없이 완성)
> **저작권 고지**: 사진·영상 저작권은 각 제조사(Anker Korea, EcoFlow, Jackery)에 있음.

---

## 1. 공식 사진·영상 소스 (다운로드 완료)

| 구분 | 로컬 파일명 | 규격 / 용도 | 원본 출처 URL |
| :--- | :--- | :--- | :--- |
| **저가 (A1695)** | `anker_a1695_main.jpg` | `1024×1024` (S01, S03, S05, 숏폼) | `https://ankerkorea.co.kr/web/product/big/202607/e818e0c9ac6d34304ba5e7727d962879.jpg` |
| **중가 (RIVER 2)** | `ecoflow_river2_main.png` (`.webp`) | `1500×1500` (S08) | `https://kr.ecoflow.com/products/river-2-portable-power-station` |
| **중가 (RIVER 2)** | `ecoflow_river2_clip1.mp4` | `3840×2160` 4K, 3.04s (S01, S06, 숏폼) | `https://cdn.shopify.com/videos/c/o/v/67dd2855649e4e7d841715ce53aa425c.mp4` |
| **중가 (RIVER 2)** | `ecoflow_river2_clip2.mp4` | `2300×1080`, 1.64s (S06) | `https://cdn.shopify.com/videos/c/o/v/f95d4b4be2d7461d842a80a705f24e67.mp4` |
| **고가 (DELTA 2 Max)** | `ecoflow_delta2max_official.mp4` | `1920×1080` 30fps, 137.1s (S01, S09, 숏폼) | `https://www.youtube.com/watch?v=VX5w3uIldNg` (EcoFlow US 공식 페이지 임베드) |
| **고가 대안 (Jackery)** | `jackery_1000plus_main.png` (`.webp`) | `1600×1600` (보조 스틸) | `https://www.jackery.com/products/jackery-explorer-1000-plus-portable-power-station` |
| **고가 대안 (Jackery)** | `jackery_1000plus_official.mp4` | `1920×1080` 60fps, 1058.6s (S11) | `https://www.youtube.com/watch?v=bxTwN-V5kxw` (Jackery 공식 페이지 임베드) |

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)

* **4K 그래픽 (`3840×2160` PNG, Headless Chrome 렌더링)**:
  * `opening_lineup.png` (S02) · `spec_a1695.png` (S04) · `spec_river2.png` (S07) · `spec_delta2max.png` (S10) · `safety_warning.png` (S12) · `summary_table.png` (S13)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS` 정규화)**:
  * 롱폼 6트랙 (`01_opening.wav` 19.42s ~ `06_outro.wav` 24.55s, 총 **211.0s**)
  * 숏폼 1트랙 (`short_all.wav` **49.82s**)

---

## 3. Final Cut Pro 타임라인 (`.fcpxml` v1.10, Gap 없음)

* **롱폼 (4K 30fps, 3분 31초)**: `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-longform.fcpxml`
* **숏폼 (9:16 `1080×1920` 30fps, 50초)**: `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-shortform.fcpxml`
