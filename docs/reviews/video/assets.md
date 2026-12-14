# 1편 — 캠핑·차박 휴대용 전원 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/camping-power/`
> **최종 갱신**: 2026-12-14 (`COPY-AUDIT.md` 표현·안전 감사 반영: `가성비`·`부담`·구두 가격 제거, KC 안전·전파 인증 추가, 표준 4K 파이프라인 및 `render_fcpxml.py` 4K·숏폼 재렌더 완료)
> **저작권 고지**: 사진·영상 저작권은 각 제조사(Anker Korea, EcoFlow, Jackery)에 있음.

---

## 1. 공식 사진·영상 소스 (시각 검수 완료)

| 구분 | 로컬 파일명 | 규격 / 용도 | 원본 출처 URL |
| :--- | :--- | :--- | :--- |
| **저가 (A1695)** | `anker_a1695_main.jpg` | `1024×1024` (S04, 숏폼, 그래픽 카드) | `https://ankerkorea.co.kr/web/product/big/202607/e818e0c9ac6d34304ba5e7727d962879.jpg` |
| **중가 (RIVER 2)** | `ecoflow_river2_main.png` | `1500×1500` (S07, 숏폼, 그래픽 카드) | `https://kr.ecoflow.com/products/river-2-portable-power-station` |
| **중가 (RIVER 2)** | `ecoflow_river2_clip1.mp4` | `3840×2160` 4K, 3.04s (S06) | `https://cdn.shopify.com/videos/c/o/v/67dd2855649e4e7d841715ce53aa425c.mp4` |
| **고가 (DELTA 2 Max)** | `ecoflow_delta2max_clean.jpg` | `1240×690` (`ecoflow_delta2max_official.mp4` 자막 영역 제거 크롭, S09, 숏폼, 그래픽 카드) | `https://www.youtube.com/watch?v=VX5w3uIldNg` |
| **고가 대안 (Jackery)** | `jackery_1000plus_main.png` | `1600×1600` (S11, 대안 카드) | `https://www.jackery.com/products/jackery-explorer-1000-plus-portable-power-station` |

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)

* **4K 그래픽 (`3840×2160` PNG 7종, 시각 검수 완료)**:
  * `opening_lineup.png` (`1,234,961B`), `spec_a1695.png` (`1,686,488B`), `spec_river2.png` (`1,325,962B`), `spec_delta2max.png` (`1,351,900B`), `alternatives_card.png` (`1,483,406B`), `safety_warning.png` (`1,788,428B`), `summary_table.png` (`1,783,583B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (확정: `"비교하고 찾는 수고, 저희가 대신합니다."`)**: `00_intro.wav` (`3.82s`), `short_00_intro.wav` (`3.82s`)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (`20.83s`), `02_low_a1695.wav` (`32.86s`), `03_mid_river2.wav` (`32.74s`), `04_high_delta2max.wav` (`35.47s`), `05_alternatives.wav` (`31.22s`), `06_safety.wav` (`22.15s`), `07_outro.wav` (`29.64s`)
  * **숏폼 본편 (1트랙, `+14%`)**: `short_01_body.wav` (`46.99s`)

---

## 3. FCPXML v1.10 & 최종 렌더 MP4 (`_channel-kit` 16:9 / 9:16 인트로·아웃트로 적용)

* **FCPXML**:
  * 롱폼 (`3840×2160` 30fps, `212.90s`): `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-longform.fcpxml` (`10,294B`)
  * 숏폼 (`1080×1920` 30fps, `51.53s`): `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-shortform.fcpxml` (`4,497B`)
* **최종 MP4**:
  * 롱폼: `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-longform.mp4` (`3840×2160`, `212.90s`, `170,212,249B` / `162.3 MB`)
  * 숏폼: `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-shortform.mp4` (`1080×1920`, `51.53s`, `10,022,024B` / `9.6 MB`)
