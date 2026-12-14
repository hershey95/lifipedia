# 7편 — 경량 백패킹 에어 매트리스 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/air-pads/`
> **최종 갱신**: 2026-12-14 (`COPY-AUDIT.md` 반영: `부담 적은`·`예산` 표현 제거, `spec_kovea_mat.png`·TTS 4트랙·MP4 재렌더 완료)
> **저작권 고지**: 사진 저작권은 각 제조사(코베아, 써머레스트) 및 판매처에 있음.

---

## 1. 공식/판매처 이미지 시각 검수 결과 (3장 — 홍보 배너 없음)
* **저가 (코베아 라이트 에어매트 II)**: `kovea_lightmat2_1.jpg` (`640×640` JPG, 캠핑코어 상품 대표 이미지) — 클린 단독 제품 컷.
* **중가 (써머레스트 네오에어 엑스라이트 NXT R)**: `thermarest_xlite_1.jpg` (`1000×1000` JPG, 써머레스트 코리아 공식) — 클린 단독 제품 컷.
* **고가 (써머레스트 네오에어 엑스썸 NXT R)**: `thermarest_xtherm_1.jpg` (`1000×1000` JPG, 써머레스트 코리아 공식) — 클린 단독 제품 컷.

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)
* **4K 그래픽 (`3840×2160` PNG 7종, 시각 검수 완료)**:
  * `opening_lineup.png` (`1,434,943B`), `spec_kovea_mat.png` (`1,621,223B`), `spec_xlite.png` (`1,746,670B`), `spec_xtherm.png` (`1,652,161B`), `alternatives_card.png` (`1,504,374B`, 코베아 R-8.5 측정 기준 미공개·직접 비교 불가 명시), `safety_pads.png` (`1,769,232B`), `summary_table.png` (`1,765,372B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (B안 확정)**: `00_intro.wav` (`3.82s`), `short_00_intro.wav` (`3.82s`)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (`24.89s`), `02_low_kovea.wav` (`28.30s`), `03_mid_xlite.wav` (`35.21s`), `04_high_xtherm.wav` (`36.31s`), `05_alternatives.wav` (`38.38s`), `06_safety.wav` (`22.44s`), `07_outro.wav` (`35.74s`)
  * **숏폼 본편 (1트랙)**: `short_01_body.wav` (`54.43s`)

---

## 3. FCPXML v1.10 & 최종 렌더 MP4
* **FCPXML**:
  * 롱폼 (`3840×2160` 30fps, `229.20s`): `/Users/macmini/Movies/lifipedia-video-assets/air-pads/air-pads-3way-longform.fcpxml` (`9,378B`)
  * 숏폼 (`1080×1920` 30fps, `59.10s`): `/Users/macmini/Movies/lifipedia-video-assets/air-pads/air-pads-3way-shortform.fcpxml` (`4,432B`)
* **최종 MP4**:
  * 롱폼: `/Users/macmini/Movies/lifipedia-video-assets/air-pads/air-pads-3way-longform.mp4` (`3840×2160`, `229.20s`, `198,113,881B` / `188.9 MB`)
  * 숏폼: `/Users/macmini/Movies/lifipedia-video-assets/air-pads/air-pads-3way-shortform.mp4` (`1080×1920`, `59.10s`, `20,143,936B` / `19.2 MB`)
