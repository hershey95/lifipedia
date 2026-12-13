# Ep17 · 원터치 팝업·피크닉 텐트 5종 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/popup-tents/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 워터마크·배너 없음)
| 파일명 | 해상도 | 용량 | 출처 및 처리 |
|---|---|---|---|
| `idoogen_operavanta_1.jpg` | `720×540` | `60KB` | 아이두젠 공식몰 (`https://idoogen.com/web/product/big/202311/05f8f762f632109770ad61c846cba14e.jpg` 상단 로고 크롭) |
| `kovea_pophub_1.jpg` | `1024×1024` | `58KB` | 코베아 공식몰 (`https://kovea.co.kr/web/product/big/202603/7984ff5b570511afcf80d665910b0455.jpg`) |
| `kovea_wowfamily_1.jpg` | `513×513` | `41KB` | 캠핑코어 (`https://campingcore.co.kr/web/product/big/202208/11d6735cd67bf9f55794a7748054b10d.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png`, `spec_budget_operavanta.png`, `spec_mid_pophub.png`, `spec_premium_wowfamily.png`, `alternatives_card.png` (2열: 스노우라인 원터치 오토 쉐이드 · 스노우라인 원터치 피크닉 텐트), `safety_popup_tents.png`, `summary_table.png`

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 10트랙 (`00_intro.wav` ~ `09_closing.wav`) + 숏폼 2트랙 (`short_00_intro.wav`, `short_01_body.wav`)

## 4. 타임라인 & 최종 렌더링 산출물
- `popup-tents-3way-longform.fcpxml` → `popup-tents-3way-longform.mp4` (`3840×2160` 30fps, `345.50s`, `319.4MB`)
- `popup-tents-3way-shortform.fcpxml` → `popup-tents-3way-shortform.mp4` (`1080×1920` 30fps, `48.20s`, `12.2MB`)
