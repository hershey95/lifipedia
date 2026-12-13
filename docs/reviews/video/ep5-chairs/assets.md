# 5편 — 초경량 패킹 폴딩 체어 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/camping-chairs/`
> **최종 갱신**: 2026-12-13 (공식/판매처 이미지 시각 검수, 4K 그래픽 7종, 인트로 B 분리 `edge-tts` WAV 10트랙, FCPXML 2종, 최종 MP4 2종 완성)
> **저작권 고지**: 사진 저작권은 각 제조사(코베아, 헬리녹스) 및 판매처에 있음.

---

## 1. 공식/판매처 이미지 시각 검수 결과 (3장 — 홍보 배너 없음)
* **저가 (코베아 알파인 업 체어 V)**: `kovea_alpine_1.jpg` (`1024×1024` JPG, `https://kovea.co.kr/web/product/big/202509/b2a9cb723f9e1dca5c9956204beb137d.jpg`) — 클린 단독 제품 컷.
* **중가 (헬리녹스 체어원 블랙)**: `helinox_chairone_1.jpg` (`800×800` JPG, `https://helinox.co.kr/shopimages/helinox/0340010000022.jpg`) — 클린 단독 제품 컷.
* **고가 (헬리녹스 체어제로 하이백 블랙)**: `helinox_zero_hb_1.jpg` (`1200×1200` JPG, 데얼즈아웃도어 상품 대표 이미지) — 클린 단독 제품 컷.

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)
* **4K 그래픽 (`3840×2160` PNG 7종, 시각 검수 완료)**:
  * `opening_lineup.png` (`1,374,240B`), `spec_kovea_alpine.png` (`1,512,620B`), `spec_chairone.png` (`1,633,458B`), `spec_zero_hb.png` (`2,006,667B`), `alternatives_card.png` (`1,503,099B`), `safety_chairs.png` (`1,773,120B`), `summary_table.png` (`1,764,037B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (B안 확정)**: `00_intro.wav` (3.82s), `short_00_intro.wav` (3.82s)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (24.96s), `02_low_kovea.wav` (33.65s), `03_mid_chairone.wav` (34.68s), `04_high_zerohb.wav` (36.05s), `05_alternatives.wav` (24.98s), `06_safety.wav` (24.60s), `07_outro.wav` (31.94s)
  * **숏폼 본편 (1트랙)**: `short_01_body.wav` (51.86s)

---

## 3. FCPXML v1.10 & 최종 렌더 MP4
* **FCPXML**:
  * 롱폼 (`3840×2160` 30fps, 218.77s): `/Users/macmini/Movies/lifipedia-video-assets/camping-chairs/chairs-3way-longform.fcpxml` (`9,514B`)
  * 숏폼 (`1080×1920` 30fps, 56.50s): `/Users/macmini/Movies/lifipedia-video-assets/camping-chairs/chairs-3way-shortform.fcpxml` (`4,464B`)
* **최종 MP4**:
  * 롱폼: `/Users/macmini/Movies/lifipedia-video-assets/camping-chairs/chairs-3way-longform.mp4` (`3840×2160`, `218.77s`, `188,610,024B` / `179.9 MB`)
  * 숏폼: `/Users/macmini/Movies/lifipedia-video-assets/camping-chairs/chairs-3way-shortform.mp4` (`1080×1920`, `56.50s`, `17,189,921B` / `16.4 MB`)
