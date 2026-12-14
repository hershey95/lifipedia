# 9편 — 3~4인 오토캠핑 돔 텐트 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/family-tents/`
> **최종 갱신**: 2026-12-14 (COPY-AUDIT 반영 — 부담·예산·부담스러울·하나만 제거 및 밀폐 텐트 내 화기·일산화탄소 중독 금지 보강, 변경 4트랙 WAV·`opening_lineup.png`·MP4 재렌더 완료)
> **저작권 고지**: 사진 저작권은 각 제조사(코베아, MSR) 및 판매처에 있음.

---

## 1. 공식/판매처 이미지 시각 검수 결과 (3장 — 홍보 배너 없음)
* **저가 (코베아 이지 돔 II 4인용)**: `kovea_easydome2_1.jpg` (`513×513` JPG, 캠핑코어 상품 대표 이미지) — 클린 단독 제품 컷.
* **중가 (MSR 엘릭서 3 2025)**: `msr_elixir3_1.jpg` (`1000×1000` JPG, MSR 코리아 공식) — 클린 단독 제품 컷.
* **고가 (MSR 해비튜드 4)**: `msr_habitude4_1.jpg` (`640×640` JPG, 캠핑코어 상품 대표 이미지) — 클린 단독 제품 컷.

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)
* **4K 그래픽 (`3840×2160` PNG 7종, 시각 검수 완료)**:
  * `opening_lineup.png` (`1,279,855B`), `spec_easydome2.png` (`1,329,418B`), `spec_elixir3.png` (`1,465,225B`), `spec_habitude4.png` (`1,467,498B`), `alternatives_card.png` (`1,479,327B`, 대안 2종·니모 다이거 오스모 3P 무게 미표기), `safety_tents.png` (`1,730,701B`), `summary_table.png` (`1,778,183B`, 플라이·플로어 내수압 구분 표기)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (B안 확정)**: `00_intro.wav` (3.82s), `short_00_intro.wav` (3.82s)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (21.94s), `02_low_easydome2.wav` (37.30s), `03_mid_elixir3.wav` (35.76s), `04_high_habitude4.wav` (37.78s), `05_alternatives.wav` (27.43s), `06_safety.wav` (22.90s), `07_outro.wav` (30.96s)
  * **숏폼 본편 (1트랙)**: `short_01_body.wav` (51.62s)

---

## 3. FCPXML v1.10 & 최종 렌더 MP4
* **FCPXML**:
  * 롱폼 (`3840×2160` 30fps, 222.00s): `/Users/macmini/Movies/lifipedia-video-assets/family-tents/family-tents-3way-longform.fcpxml` (`9,482B`)
  * 숏폼 (`1080×1920` 30fps, 56.27s): `/Users/macmini/Movies/lifipedia-video-assets/family-tents/family-tents-3way-shortform.fcpxml` (`4,442B`)
* **최종 MP4**:
  * 롱폼: `/Users/macmini/Movies/lifipedia-video-assets/family-tents/family-tents-3way-longform.mp4` (`3840×2160`, `222.00s`, `167,636,312B` / `159.9 MB`)
  * 숏폼: `/Users/macmini/Movies/lifipedia-video-assets/family-tents/family-tents-3way-shortform.mp4` (`1080×1920`, `56.27s`, `11,241,856B` / `10.7 MB`)
