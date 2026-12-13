# Ep18 · 자취방 1인용 탄소·전기 온열매트 5종 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/carbon-electric-mats/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 광고 배지·로고 제거)
| 파일명 | 해상도 | 용량 | 출처 및 처리 |
|---|---|---|---|
| `ilwoul_carbon_1.jpg` | `700×700` | `127KB` | 일월 공식몰 (`https://ilwoulshop.co.kr/web/product/big/202609/4d46863f03c0f9a75c7742265c032966.jpg`) |
| `hanil_graphene_1.jpg` | `600×560` | `41KB` | 예스24 (`https://image.yes24.com/goods/114872263/xl` 하단 40px 로고 크롭) |
| `kiturami_kma11_1.jpg` | `500×360` | `15KB` | 노써치 원천 이미지 (`https://crawl-cdn.nosearch.com/image/withBgRemove/2023/500000_517_333_img_28333517_1_jpg` 흰 배경 합성 및 상단 여백 크롭) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png`, `spec_budget_ilwoul.png`, `spec_mid_hanil.png`, `spec_premium_kiturami.png`, `alternatives_card.png` (2열: 신일 순면/극세사 전기요 싱글 · 경동나비엔 숙면매트 카본 싱글), `safety_carbon_mats.png`, `summary_table.png`

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 10트랙 (`00_intro.wav` ~ `09_closing.wav`) + 숏폼 2트랙 (`short_00_intro.wav`, `short_01_body.wav`)

## 4. 타임라인 & 최종 렌더링 산출물
- `carbon-electric-mats-3way-longform.fcpxml` → `carbon-electric-mats-3way-longform.mp4` (`3840×2160` 30fps, `343.27s`, `343.7MB`)
- `carbon-electric-mats-3way-shortform.fcpxml` → `carbon-electric-mats-3way-shortform.mp4` (`1080×1920` 30fps, `50.17s`, `17.1MB`)
