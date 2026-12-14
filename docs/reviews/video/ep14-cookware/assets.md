# Ep14 캠핑 코펠·취사도구 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/cookware/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 없음)
| 파일명 | 해상도 | 용량 | 출처 |
|---|---|---|---|
| `kovea_messkit_1.jpg` | `600×600` | `65KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014003002076.jpg`) |
| `montbell_sq1213_1.jpg` | `600×600` | `84KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014003001708.jpg`) |
| `montbell_1820_1.jpg` | `800×800` | `44KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014003001781.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png`, `spec_kovea_messkit.png`, `spec_montbell_sq.png`, `spec_montbell_1820.png`, `alternatives_card.png`, `safety_cookware.png`, `summary_table.png`

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 8트랙 (`00_intro.wav` B안 분리 포함) + 숏폼 2트랙 (`short_00_intro.wav` B안 분리 포함)

## 4. 타임라인 & 최종 렌더링 산출물 (`2026-12-14` `COPY-AUDIT.md` 반영 재렌더)
- `cookware-3way-longform.fcpxml` → `cookware-3way-longform.mp4` (`3840×2160` 30fps, `302.87s`, `229,836,242B` / `219.2MB`)
- `cookware-3way-shortform.fcpxml` → `cookware-3way-shortform.mp4` (`1080×1920` 30fps, `55.33s`, `10,537,052B` / `10.0MB`)
