# Ep19 · 동계 캠핑·등산 보온병 6종 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/winter-flasks/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 없음)
| 파일명 | 해상도 | 용량 | 출처 및 처리 |
|---|---|---|---|
| `zojirushi_sjjs10_1.jpg` | `640×640` | `30KB` | 롯데하이마트 (`https://static1.e-himart.co.kr/contents/goods/00/00/47/76/63/0000477663__SJ-JS10-RA__M_640_640.jpg`) |
| `thermos_rob001k_1.jpg` | `1000×1000` | `19KB` | 써모스 온라인 공식몰 (`https://thermosshop.kr/web/product/big/202303/65c9e0fc8872b482a4df2de98f6cabb1.png` 흰 배경 JPG 변환) |
| `stanley_classic14_1.jpg` | `1000×1000` | `34KB` | 캠핑코어 (`https://campingcore.co.kr/web/product/big/202211/1c8a0ee62851fc4b50efe78d428f69ce.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png`, `spec_budget_zojirushi.png`, `spec_mid_thermos.png`, `spec_premium_stanley.png`, `alternatives_card.png` (3열: 에스비트 아웃도어 750ml · 써모스 등산용 보틀 시즌2 750ml · 클린켄틴 TKPro 750ml), `safety_winter_flasks.png`, `summary_table.png` (6종 전체 정리표)

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 10트랙 (`00_intro.wav` ~ `09_closing.wav`) + 숏폼 2트랙 (`short_00_intro.wav`, `short_01_body.wav`)

## 4. 타임라인 & 최종 렌더링 산출물
- `winter-flasks-3way-longform.fcpxml` → `winter-flasks-3way-longform.mp4` (`3840×2160` 30fps, `362.87s`, `272.1MB`)
- `winter-flasks-3way-shortform.fcpxml` → `winter-flasks-3way-shortform.mp4` (`1080×1920` 30fps, `53.50s`, `8.6MB`)
