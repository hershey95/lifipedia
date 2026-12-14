# Ep12 경량 접이식·피크닉 테이블 — 에셋 목록 (Assets)

> 모든 미디어·그래픽·TTS·FCPXML·MP4 파일은 git에 커밋하지 않고 로컬 `/Users/macmini/Movies/lifipedia-video-assets/compact-tables/`에 보관한다.

## 1. 공식·판매처 제품 이미지 (육안 검증 완료, 배너·문구 없음)
| 파일명 | 해상도 | 용량 | 출처 |
|---|---|---|---|
| `life_tetra_1.jpg` | `600×600` | `108KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014008001663.jpg`) |
| `soto_kite_1.jpg` | `600×600` | `40KB` | 에이스아웃도어 (`https://www.aceoutdoor.com/shopimages/aceoutdoor/014008001691.jpg`) |
| `helinox_tableone_1.jpg` | `1000×1000` | `26KB` | 아이엘캠핑 (`https://ilcamp.co.kr/web/product/big/202603/0d470e836cc0134a018a75c65a20585b.jpg`) |

## 2. 4K 정보 그래픽 (`graphics/`, `3840×2160` PNG, `build_graphics.py`)
- `opening_lineup.png` (`1,255,453B`, 2026-12-14 COPY-AUDIT 반영), `spec_life_tetra.png`, `spec_soto_kite.png`, `spec_helinox_tableone.png`, `alternatives_card.png`, `safety_compact_tables.png`, `summary_table.png`

## 3. 음성 (`tts/`, `edge-tts` `ko-KR-SunHiNeural`, 48kHz stereo WAV, `-14 LUFS`)
- 롱폼 8트랙 (`00_intro.wav` B안 분리 포함; 2026-12-14 `04_high_helinox.wav` 51.00s·`06_safety.wav` 31.30s 재생성) + 숏폼 2트랙 (`short_00_intro.wav` B안 분리 포함; `short_01_body.wav` 51.41s 재생성)

## 4. 타임라인 & 최종 렌더링 산출물
- `compact-tables-3way-longform.fcpxml` → `compact-tables-3way-longform.mp4` (`3840×2160` 30fps, `307.67s`, `227,744,144B` / `217.2MB`)
- `compact-tables-3way-shortform.fcpxml` → `compact-tables-3way-shortform.mp4` (`1080×1920` 30fps, `56.67s`, `9,828,165B` / `9.4MB`)
