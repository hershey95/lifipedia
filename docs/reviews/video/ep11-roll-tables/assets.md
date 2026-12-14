# Ep11 알루미늄 롤 테이블 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/roll-tables/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 없음)
| 파일명 | 해상도 | 용량 | 출처 |
|---|---|---|---|
| `captainstag_m3713_1.jpg` | `1200×1200` | `95KB` | 캡틴스태그 공식 (`https://www.captainstag.net/item_img/l/M-3713.jpg`) |
| `snowline_light_1.jpg` | `600×600` | `61KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014008001679.jpg`) |
| `topntop_forest1200_1.jpg` | `600×600` | `45KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014008001429.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png` — 대표 3종 한눈에 보기
- `spec_captainstag_m3713.png` — 저가 대표 캡틴스태그 M-3713 사양·이유·걸리는 점
- `spec_snowline_light.png` — 중가 대표 스노우라인 경량롤테이블 사양·이유·걸리는 점
- `spec_topntop_1200.png` — 고가 대표 탑앤탑 포레스트 롤 테이블 1200 사양·이유·걸리는 점
- `alternatives_card.png` — 용도별 대안 2종 (필드아 108 · 스노우라인 롤업테이블1/2 1200)
- `safety_tables.png` — 안전·관리 체크포인트 3가지
- `summary_table.png` — 대표 3종 최종 비교표 + 대안 2종 가격 안내

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS` 노멀라이즈)
- 롱폼 8트랙: `00_intro.wav` (B안 분리), `01_hook.wav`, `02_low_captainstag.wav`, `03_mid_snowline.wav`, `04_high_topntop.wav`, `05_alternatives.wav`, `06_safety.wav`, `07_outro.wav`
- 숏폼 2트랙: `short_00_intro.wav` (B안 분리), `short_01_body.wav`

## 4. 채널 공통 에셋 (`_channel-kit/`)
- `video/intro_16x9.mp4`, `video/outro_16x9.mp4`, `video/intro_9x16.mp4`, `video/outro_9x16.mp4`
- `audio/bgm_ambient_loop.wav`

## 5. 타임라인 & 최종 렌더링 산출물 (`2026-12-14` `COPY-AUDIT.md` 반영 재렌더)
- `roll-tables-3way-longform.fcpxml` → `roll-tables-3way-longform.mp4` (`3840×2160` 30fps, `309.80s`, `238,784,177B` / `227.7 MB`)
- `roll-tables-3way-shortform.fcpxml` → `roll-tables-3way-shortform.mp4` (`1080×1920` 30fps, `53.80s`, `11,615,768B` / `11.1 MB`)
