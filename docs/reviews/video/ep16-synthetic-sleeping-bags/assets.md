# Ep16 3계절 합성 사각 침낭 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/synthetic-sleeping-bags/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 없음)
| 파일명 | 해상도 | 용량 | 출처 |
|---|---|---|---|
| `kovea_templado600_1.jpg` | `800×800` | `40KB` | 핸즈홈 (`https://handshome.co.kr/data/goods/1/2025/09/13976_temp_17567926325047large.jpg`) |
| `kovea_templado1500_1.jpg` | `500×500` | `14KB` | 캠핑코어 (`https://campingcore.co.kr/web/product/big/202504/84aeb0203badfc10b3cbc5759a1ebaca.jpg`) |
| `deos_ecodown_1.jpg` | `800×800` | `100KB` | 아토즈캠핑 (`https://ecimg.cafe24img.com/pg751b08785280082/atozplan01/web/product/big/20260212/21ddb7ca69107ffa8f07386eae36a562.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png`, `spec_kovea_t600.png`, `spec_kovea_t1500.png`, `spec_deos_ecodown.png`, `alternatives_card.png` (2열: 반고 아틀라스 250 쿼드 · 스노우피크 SS 싱글), `safety_synthetic_bags.png`, `summary_table.png`

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 8트랙 (`00_intro.wav` B안 분리 포함) + 숏폼 2트랙 (`short_00_intro.wav` B안 분리 포함)

## 4. 타임라인 & 최종 렌더링 산출물
- `synthetic-sleeping-bags-3way-longform.fcpxml` → `synthetic-sleeping-bags-3way-longform.mp4` (`3840×2160` 30fps, `342.07s`, `261.8MB`)
- `synthetic-sleeping-bags-3way-shortform.fcpxml` → `synthetic-sleeping-bags-3way-shortform.mp4` (`1080×1920` 30fps, `55.37s`, `13.9MB`)
