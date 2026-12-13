# 6편 — 백패킹 소형 버너 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/stoves/`
> **최종 갱신**: 2026-12-13 (판매처 제품 이미지 시각 검수, 4K 그래픽 7종, 인트로 B 분리 `edge-tts` WAV 10트랙, FCPXML 2종, 최종 MP4 2종 완성)
> **저작권 고지**: 사진 저작권은 각 제조사(코베아, MSR, SOTO) 및 판매처에 있음.

---

## 1. 공식/판매처 이미지 시각 검수 결과 (3장 — 홍보 배너 없음)
* **저가 (코베아 캠프1 호스 스토브)**: `kovea_camp1_1.jpg` (`500×500` JPG, 캠핑코어 상품 대표 이미지) — 클린 단독 제품 컷.
* **중가 (MSR 포켓로켓 2)**: `msr_pr2_1.jpg` (`640×640` JPG, 캠핑코어 상품 대표 이미지) — 클린 단독 제품 컷.
* **고가 (소토 윈드마스터)**: `soto_wm_1.jpg` (`1000×1000` JPG, 오캠프 상품 대표 이미지) — 클린 제품·불꽃 컷.

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)
* **4K 그래픽 (`3840×2160` PNG 7종, 시각 검수 완료)**:
  * `opening_lineup.png` (`1,369,360B`), `spec_camp1.png` (`1,380,614B`, 무게 미표기), `spec_pr2.png` (`1,503,563B`), `spec_windmaster.png` (`1,580,076B`), `alternatives_card.png` (`1,515,449B`, 아미쿠스 무게 미표기), `safety_stoves.png` (`1,751,283B`, 텐트·차량 안 금지·일산화탄소·환기), `summary_table.png` (`1,792,098B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (B안 확정)**: `00_intro.wav` (3.82s), `short_00_intro.wav` (3.82s)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (23.09s), `02_low_camp1.wav` (38.09s), `03_mid_pr2.wav` (31.90s), `04_high_windmaster.wav` (34.01s), `05_alternatives.wav` (22.78s), `06_safety.wav` (25.51s), `07_outro.wav` (32.30s)
  * **숏폼 본편 (1트랙)**: `short_01_body.wav` (54.50s)

---

## 3. FCPXML v1.10 & 최종 렌더 MP4
* **FCPXML**:
  * 롱폼 (`3840×2160` 30fps, 215.60s): `/Users/macmini/Movies/lifipedia-video-assets/stoves/stoves-3way-longform.fcpxml` (`9,271B`)
  * 숏폼 (`1080×1920` 30fps, 59.13s): `/Users/macmini/Movies/lifipedia-video-assets/stoves/stoves-3way-shortform.fcpxml` (`4,361B`)
* **최종 MP4**:
  * 롱폼: `/Users/macmini/Movies/lifipedia-video-assets/stoves/stoves-3way-longform.mp4` (`3840×2160`, `215.60s`, `171,322,278B` / `163.4 MB`)
  * 숏폼: `/Users/macmini/Movies/lifipedia-video-assets/stoves/stoves-3way-shortform.mp4` (`1080×1920`, `59.13s`, `16,513,575B` / `15.7 MB`)
