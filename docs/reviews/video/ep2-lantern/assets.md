# 2편 — 고광량 메인 캠핑 랜턴 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/`
> **최종 갱신**: 2026-12-09 (홍보 배너 시각 검수, 4K 그래픽 6종, 인트로 분리 `edge-tts` WAV 9트랙, 4K·9:16 FCPXML 2종 완성)
> **저작권 고지**: 사진·영상 저작권은 각 제조사(루메나, 프리즘/CLAYMORE)에 있음.

---

## 1. 공식 이미지 시각 검수 결과 (배너 제거 반영)

* **사용 확정 (10장 — 시각 검수 완료, 홍보 배너 없음)**:
  * 저가(루메나 플러스 2): `lumena_plus2_1.jpg` (`109,761B`), `lumena_plus2_2.jpg` (`98,333B`), `lumena_plus2_3.jpg` (`160,636B`)
  * 중가(루메나 5.1CH PRO 2): `lumena_pro2_1.png` (`875,335B`), `lumena_pro2_2.png` (`824,042B`), `lumena_pro2_3.png` (`912,558B`)
  * 고가(크레모아 멀티페이스 L): `claymore_multiface_l_2.jpg` (`136,648B`), `claymore_multiface_l_3.jpg` (`153,036B`)
  * 고가 대안(크레모아 멀티페이스 X): `claymore_multiface_x_2.jpg` (`162,507B`), `claymore_multiface_x_3.jpg` (`116,072B`)
* **사용 제외 (2장 — 하단 홍보 배너 포함)**:
  * `claymore_multiface_l_1.jpg`, `claymore_multiface_x_1.jpg` (`사은품 증정`·`호환제품 40%` 배너 확인 → 타임라인 및 샷 리스트에서 완전 제외)

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)

* **4K 그래픽 (`3840×2160` PNG, 하단 흰 띠 없음 시각 확인)**:
  * `opening_lineup.png`, `spec_plus2.png`, `spec_pro2.png`, `spec_multiface_l.png`, `safety_warning.png`, `summary_table.png`
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`)**:
  * **인트로 분리 트랙 (확정: `"비교하고 찾는 수고, 저희가 대신합니다."`)**: `00_intro.wav` (2.77s), `short_00_intro.wav` (2.72s)
  * **롱폼 본편 (6트랙)**: `01_hook.wav` (14.35s), `02_low_plus2.wav` (34.42s), `03_mid_pro2.wav`, `04_high_multiface_l.wav`, `05_safety.wav`, `06_outro.wav` (26.77s)
  * **숏폼 본편 (1트랙)**: `short_01_body.wav` (57.49s)

---

## 3. Final Cut Pro 타임라인 (`.fcpxml` v1.10, XML 유효 검증 완료)

* **롱폼 (`3840×2160` 4K 30fps, 191.93초)**: `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/camping-lantern-3way-longform.fcpxml`
  * 인트로(`S01_Intro_Swappable`)는 `00_intro.wav` 및 `S01_Intro_Title_Swappable` 자막 클립으로 분리 배치
* **숏폼 (`1080×1920` 9:16 30fps, 60.23초)**: `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/camping-lantern-3way-shortform.fcpxml`
  * 인트로(`SH01_Intro_Swappable`)는 `short_00_intro.wav` 및 `SH01_Intro_Title_Swappable` 자막 클립으로 분리 배치
