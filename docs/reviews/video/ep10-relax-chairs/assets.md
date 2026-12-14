# Ep10 오토캠핑 릴렉스 체어 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/relax-chairs/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 없음)
| 파일명 | 해상도 | 용량 | 출처 |
|---|---|---|---|
| `kovea_comfy_1.jpg` | `1024×1024` | `79KB` | 코베아 공식몰 (`https://kovea.co.kr/web/product/big/202603/f722f38b9b6a4d20f3259a30e43df705.jpg`) |
| `snowpeak_low30_1.jpg` | `1000×1000` | `180KB` | 아이엘캠핑 (`https://ilcamp.co.kr/web/product/big/202408/cf2f63b0461c5d5adf910dbf5dd78afa.jpg`) |
| `helinox_savanna_1.jpg` | `1000×1000` | `220KB` | 아이엘캠핑 (`https://ilcamp.co.kr/web/product/big/202501/a3506a82eb7e236eb0efe7e6a1aa220d.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png` — 대표 3종 한눈에 보기
- `spec_kovea_comfy.png` — 저가 대표 코베아 컴피 릴렉스 롱 체어 사양·이유·걸리는 점
- `spec_snowpeak_low30.png` — 중가 대표 스노우피크 로우체어30 브라운 사양·이유·걸리는 점
- `spec_helinox_savanna.png` — 고가 대표 헬리녹스 사바나 체어 사양·이유·걸리는 점
- `alternatives_card.png` — 용도별 대안 3종 (코베아 리클라이너 050 · 헬리녹스 선셋체어 re · 스노우피크 LV-400)
- `safety_chairs.png` — 안전·관리 체크포인트 3가지
- `summary_table.png` — 대표 3종 최종 비교표 + 대안 3종 가격 안내

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS` 노멀라이즈)
- 롱폼 8트랙: `00_intro.wav` (B안 분리), `01_hook.wav`, `02_low_kovea.wav`, `03_mid_snowpeak.wav`, `04_high_helinox.wav`, `05_alternatives.wav`, `06_safety.wav`, `07_outro.wav`
- 숏폼 2트랙: `short_00_intro.wav` (B안 분리), `short_01_body.wav`

## 4. 채널 공통 에셋 (`_channel-kit/`)
- `video/intro_16x9.mp4`, `video/outro_16x9.mp4`, `video/intro_9x16.mp4`, `video/outro_9x16.mp4`
- `audio/bgm_ambient_loop.wav`

## 5. 타임라인 & 최종 렌더링 산출물 (`2026-12-14` `COPY-AUDIT.md` 반영 재렌더)
- `relax-chairs-3way-longform.fcpxml` → `relax-chairs-3way-longform.mp4` (`3840×2160` 30fps, `286.13s`, `218,039,376B` / `207.9 MB`)
- `relax-chairs-3way-shortform.fcpxml` → `relax-chairs-3way-shortform.mp4` (`1080×1920` 30fps, `58.67s`, `12,411,119B` / `11.8 MB`)
