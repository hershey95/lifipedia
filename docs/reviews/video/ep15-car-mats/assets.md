# Ep15 차박·자충 매트 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/car-mats/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 제거)
| 파일명 | 해상도 | 용량 | 출처 |
|---|---|---|---|
| `kovea_honeycomb_1.jpg` | `600×600` | `60KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014001001294.jpg`) |
| `mountriver_m110_1.jpg` | `500×500` | `14KB` | 캠핑트렁크 (`https://thecamt.com/web/product/big/202505/40b074ee50469a1a701f351f569d4b82.jpg`) |
| `nemo_roamer_1.jpg` | `1000×860` | `109KB` | 오캠프 (`https://ocamp.co.kr/web/product/big/202601/f1962668a9a18228349a4d42f7809649.jpg`, 상단 로고 배너 크롭 제거; 좌: 더블 / 우: XL) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png` — 대표 3종 한눈에 보기 (측정 기준 차이로 숫자 우열 비교 미실시 안내 포함)
- `spec_kovea_honeycomb.png` — 저가 대표 (`R-Value 5.0 (측정 기준 미공개)` · ASTM 직접 비교 불가 명시)
- `spec_mountriver_m110.png` — 중가 대표 (`R-Value 미표기` · 휠하우스 간 폭 확인 안내)
- `spec_nemo_roamer.png` — 고가 대표 (`R-value 6 (판매처 표기)` · 라인업 컷 캡션)
- `alternatives_card.png` — 용도별 대안 3종 (`씨투써밋 ASTM 4.3` · `엑스패드 LXW/듀오 판매처 표기`)
- `safety_car_mats.png` — 안전·관리 체크포인트 3가지
- `summary_table.png` — 대표 3종 최종 비교표 + 대안 3종 안내

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 8트랙 (`00_intro.wav` B안 분리 포함) + 숏폼 2트랙 (`short_00_intro.wav` B안 분리 포함)

## 4. 타임라인 & 최종 렌더링 산출물
- `car-mats-3way-longform.fcpxml` → `car-mats-3way-longform.mp4` (`3840×2160` 30fps, `324.93s`, `248.2MB`)
- `car-mats-3way-shortform.fcpxml` → `car-mats-3way-shortform.mp4` (`1080×1920` 30fps, `53.80s`, `11.3MB`)
