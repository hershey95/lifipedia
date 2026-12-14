# 2편 — 고광량 메인 캠핑 랜턴 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/`
> **최종 갱신**: 2026-12-14 (`COPY-AUDIT.md` 표현·안전 감사 반영: 구두 가격 제거·KC 인증 안내 추가·표준 4K 그래픽 7종 및 `render_fcpxml.py` 롱폼/숏폼 재렌더 완료)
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

* **4K 그래픽 (`3840×2160` PNG 7종, 시각 검수 완료)**:
  * `opening_lineup.png` (`2,819,363B`), `spec_plus2.png` (`2,602,233B`), `spec_pro2.png` (`3,235,225B`), `spec_multiface_l.png` (`2,996,160B`), `alternatives_card.png` (`1,530,977B`), `safety_warning.png` (`1,779,890B`), `summary_table.png` (`1,768,763B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (확정: `"비교하고 찾는 수고, 저희가 대신합니다."`)**: `00_intro.wav` (`3.82s`), `short_00_intro.wav` (`3.82s`)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (`23.21s`), `02_low_plus2.wav` (`31.56s`), `03_mid_pro2.wav` (`42.41s`), `04_high_multiface_l.wav` (`44.71s`), `05_alternatives.wav` (`28.63s`), `06_safety.wav` (`22.18s`), `07_outro.wav` (`32.16s`)
  * **숏폼 본편 (1트랙, `+14%`)**: `short_01_body.wav` (`50.86s`)

---

## 3. FCPXML v1.10 & 최종 렌더 MP4 (`_channel-kit` 16:9 / 9:16 인트로·아웃트로 적용)

* **FCPXML**:
  * 롱폼 (`3840×2160` 30fps, `232.73s`): `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/camping-lantern-3way-longform.fcpxml` (`9,900B`)
  * 숏폼 (`1080×1920` 30fps, `55.37s`): `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/camping-lantern-3way-shortform.fcpxml` (`4,476B`)
* **최종 MP4**:
  * 롱폼: `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/camping-lantern-3way-longform.mp4` (`3840×2160`, `232.73s`, `286,375,190B` / `273.1 MB`)
  * 숏폼: `/Users/macmini/Movies/lifipedia-video-assets/camping-lantern/camping-lantern-3way-shortform.mp4` (`1080×1920`, `55.37s`, `29,876,120B` / `28.5 MB`)
