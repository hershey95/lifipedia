# 4편 — 노이즈캔슬링 헤드폰 공식 소스 및 제작 자산 목록 (`assets.md`)

> **로컬 저장 폴더** (git 커밋 제외): `/Users/macmini/Movies/lifipedia-video-assets/headphones/`
> **최종 갱신**: 2026-12-14 (표현 감사 반영: Q45 그래픽·TTS 수정, KC 안전·전파 인증 라벨 안내 보강, 재렌더 완료)
> **저작권 고지**: 사진·영상 저작권은 각 제조사(Anker Korea, Bose Korea, Sony Korea)에 있음.

---

## 1. 공식 이미지·영상 시각 검수 결과

### 사용 확정 (이미지 3장 + 공식 영상 1편 — 시각 검수 완료)
* **저가 (앤커 스페이스 Q45)**: `anker_q45_1.jpg` (`1024×1024` JPG, `https://ankerkorea.co.kr/product/detail.html?product_no=73`) — 클린 제품 단독 컷 (홍보 배너·문구 없음).
* **중가 (보스 QC 헤드폰 2세대)**: `bose_qc2_1_cropped.jpg` (`1000×425` JPG, `https://www.bose.co.kr/224/?idx=419` 원본 크롭) — 원본 우측 하단의 `+ GIFT` 홍보 박스를 완전히 잘라낸 클린 5색 제품 컷(시각 재검수 완료).
* **고가 (소니 WH-1000XM6)**:
  * `sony_xm6_1.jpg` (`1920×1080` JPG, 공식 YouTube 영상 `00:12.5` 추출) — 텍스트 없는 클린 제품 단독 컷(시각 검수 완료).
  * `sony_xm6_official.mp4` (`1920×1080` 30fps, `86.84s`, `https://www.youtube.com/watch?v=cL6uGpCftWg`) — 한국어 홍보 자막이 없는 클린 구간(`00:12~00:15`)만 음소거(`-96dB`) 서브클립으로 사용.

### 사용 제외
* `bose_qc2_1.jpg` (원본 미크롭): 우측 하단 `+ GIFT` 홍보 박스 포함 → `bose_qc2_1_cropped.jpg`로 대체.
* `sony_xm6_official.mp4` 자막 구간(`00:05~00:11`, `00:16~00:85` 등 한국어 홍보 문구 포함 구간) → 제외.

---

## 2. 자체 제작 4K 그래픽 (`graphics/`) & `edge-tts` 오디오 (`tts/`)

* **4K 그래픽 (`3840×2160` PNG 7종, Chrome headless 렌더링, 하단 흰 띠 없음·오버플로 없음 시각 검수 완료)**:
  * `opening_lineup.png` (`1,707,884B`), `spec_q45.png` (`1,567,617B`), `spec_bose_qc2.png` (`1,568,521B`), `spec_sony_xm6.png` (`1,904,630B`), `alternatives_card.png` (`1,476,207B`, 가격 `null` 3종 가격 미표기), `safety_headphones.png` (`1,776,737B`), `summary_table.png` (`1,795,048B`)
* **`edge-tts` 한국어 내레이션 (`ko-KR-SunHiNeural`, `48kHz stereo WAV`, `-14 LUFS`, 10트랙)**:
  * **인트로 분리 트랙 (B안 확정: `"비교하고 찾는 수고, 저희가 대신합니다."`)**: `00_intro.wav` (3.82s), `short_00_intro.wav` (3.82s)
  * **롱폼 본편 (7트랙)**: `01_hook.wav` (24.10s), `02_low_q45.wav` (42.48s), `03_mid_bose_qc2.wav` (35.78s), `04_high_sony_xm6.wav` (43.18s), `05_alternatives.wav` (37.80s), `06_safety.wav` (30.48s), `07_outro.wav` (32.45s)
  * **숏폼 본편 (1트랙)**: `short_01_body.wav` (51.79s)

---

## 3. Final Cut Pro 타임라인 (`.fcpxml` v1.10) & 최종 MP4

* **롱폼 (`3840×2160` 4K 30fps, 254.20초 ≈ 4:14, `235.6MB`)**: `/Users/macmini/Movies/lifipedia-video-assets/headphones/headphones-3way-longform.fcpxml` → `headphones-3way-longform.mp4`
* **숏폼 (`1080×1920` 9:16 30fps, 56.40초, `17.0MB`)**: `/Users/macmini/Movies/lifipedia-video-assets/headphones/headphones-3way-shortform.fcpxml` → `headphones-3way-shortform.mp4`
