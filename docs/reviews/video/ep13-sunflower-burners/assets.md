# Ep13 해바라기·고화력 그리들 버너 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/sunflower-burners/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 없음)
| 파일명 | 해상도 | 용량 | 출처 |
|---|---|---|---|
| `pnco_pb900k_1.jpg` | `740×655` | `33KB` | 에스지몰 상세컷 하단 클린 크롭 (`pienko-gohwalyeog-geulideul-beoneo-PB-900K_03.jpg`) |
| `brooklyn_flat_1.jpg` | `1900×1900` | `69KB` | 브루클린웍스 공식몰 (`https://brooklynworks.co.kr/web/product/big/202609/56a3ce321a70b503ab48b4c5db9c09d8.jpg`) |
| `kovea_alpha_1.jpg` | `600×600` | `60KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014006000753.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png`, `spec_pnco_pb900k.png`, `spec_brooklyn_flat.png`, `spec_kovea_alpha.png`, `alternatives_card.png` (2열), `safety_burners.png` (텐트·차량 안 금지·일산화탄소 필수), `summary_table.png`

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 8트랙 (`00_intro.wav` B안 분리 포함) + 숏폼 2트랙 (`short_00_intro.wav` B안 분리 포함)

## 4. 타임라인 & 최종 렌더링 산출물
- `sunflower-burners-3way-longform.fcpxml` → `sunflower-burners-3way-longform.mp4` (`3840×2160` 30fps, `286.97s`, `213.2MB`)
- `sunflower-burners-3way-shortform.fcpxml` → `sunflower-burners-3way-shortform.mp4` (`1080×1920` 30fps, `58.33s`, `10.9MB`)
