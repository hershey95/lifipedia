# 8편 — 다운 백패킹 침낭 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/sleeping-bags/`
> **최종 갱신**: 2026-12-14 (`COPY-AUDIT.md` 반영: `예산`·`실속`·`부담` 표현 제거, 밀폐 텐트·차량 화기 난방 일산화탄소 금지 추가, 해당 트랙·그래픽·MP4 재렌더 완료)
> **저작권 고지**: 사진 저작권은 각 제조사(트루버, 써머레스트) 및 판매처에 있음.

---

## 1. 공식/판매처 이미지 시각 검수 결과 (3장 — 홍보 배너 없음)
* **저가 (트루버 국산 덕다운 침낭 800g)**: `truver_down_1.jpg` (`800×800` JPG, 아토즈캠핑 상품 대표 이미지) — 클린 제품 컷.
* **중가 (써머레스트 파섹 -6C)**: `thermarest_parsec_1.jpg` (`1000×1000` JPG, 시에라아웃도어 상품 대표 이미지) — 클린 단독 제품 컷.
* **고가 (써머레스트 하이페리온 -6C R)**: `thermarest_hyperion_1.jpg` (`1000×1000` JPG, 시에라아웃도어 상품 대표 이미지) — 클린 단독 제품 컷.

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)
* **4K 그래픽 (`3840×2160` PNG 7종, 시각 검수 완료)**:
  * `opening_lineup.png` (`2,030,264B`), `spec_truver.png` (`3,780,181B`), `spec_parsec.png` (`1,457,759B`), `spec_hyperion.png` (`1,523,243B`), `alternatives_card.png` (`1,519,493B`, 스파크·몽벨 측정 기준 미기재 명시), `safety_bags.png` (`1,774,383B`), `summary_table.png` (`1,791,214B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (B안 확정)**: `00_intro.wav` (`3.82s`), `short_00_intro.wav` (`3.82s`)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (`24.12s`), `02_low_truver.wav` (`28.25s`), `03_mid_parsec.wav` (`35.71s`), `04_high_hyperion.wav` (`36.94s`), `05_alternatives.wav` (`36.96s`), `06_safety.wav` (`28.63s`), `07_outro.wav` (`35.90s`)
  * **숏폼 본편 (1트랙, `+14%`)**: `short_01_body.wav` (`54.58s`)

---

## 3. FCPXML v1.10 & 최종 렌더 MP4
* **FCPXML**:
  * 롱폼 (`3840×2160` 30fps, `234.47s`): `/Users/macmini/Movies/lifipedia-video-assets/sleeping-bags/sleeping-bags-3way-longform.fcpxml` (`9,514B`)
  * 숏폼 (`1080×1920` 30fps, `59.23s`): `/Users/macmini/Movies/lifipedia-video-assets/sleeping-bags/sleeping-bags-3way-shortform.fcpxml` (`4,479B`)
* **최종 MP4**:
  * 롱폼: `/Users/macmini/Movies/lifipedia-video-assets/sleeping-bags/sleeping-bags-3way-longform.mp4` (`3840×2160`, `234.47s`, `213,237,215B` / `203.4 MB`)
  * 숏폼: `/Users/macmini/Movies/lifipedia-video-assets/sleeping-bags/sleeping-bags-3way-shortform.mp4` (`1080×1920`, `59.23s`, `19,482,650B` / `18.6 MB`)
