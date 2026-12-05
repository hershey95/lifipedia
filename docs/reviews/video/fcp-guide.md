# Final Cut Pro(FCP) 초보자용 편집·내보내기 가이드

> **대상 파일**: `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-longform.fcpxml`
> **대본·샷 참고**: `docs/reviews/video/script-draft.md` · `docs/reviews/video/shot-list.md`

---

## 1. 프로젝트 열기 (FCPXML 가져오기)
1. **Final Cut Pro**를 실행하고 새 라이브러리(`File → New → Library...`)를 만듭니다. *(이름 예: `Lifipedia_CampingPower`)*
2. 상단 메뉴에서 **`File → Import → XML...`** 을 클릭합니다.
3. `/Users/macmini/Movies/lifipedia-video-assets/camping-power/camping-power-3way-longform.fcpxml` 파일을 선택하고 **Import**를 누릅니다.
4. 왼쪽 브라우저에 `Camping-Power-3Way` 이벤트와 **`CampingPower_3Way_Longform_4K30`** 프로젝트(`4K 30fps`, `3분 22초`)가 생성됩니다. 프로젝트를 더블클릭해 타임라인을 엽니다.

---

## 2. 미디어 연결 확인 (오프라인 경고 뜰 때: 경로 재지정)
클립에 빨간색 **Missing File** 표시가 뜨면 아래 순서로 연결합니다.
1. 타임라인 또는 브라우저에서 해당 클립(또는 프로젝트 전체)을 선택합니다.
2. 상단 메뉴 **`File → Relink Files → Original Media...`** 를 클릭합니다.
3. **Locate All** 을 누르고 `/Users/macmini/Movies/lifipedia-video-assets/camping-power/` 폴더를 지정합니다.
4. 매칭된 파일 목록을 확인한 뒤 **Relink Files** 를 클릭하면 즉시 연결됩니다.

---

## 3. 빈 구간(회색 Gap) 채우기 (사용자 준비 소스)
타임라인의 회색 `Gap` 클립 위에는 **파란색 마커**로 들어갈 장면이 적혀 있습니다.
* **화면 녹화 (`S02`, `S04`, `S10`)**:
  * macOS 기본 단축키 **`Cmd + Shift + 5`** 로 Lifipedia `camping-power`·`camping` 페이지를 4K/전체 화면 녹화합니다.
  * 녹화 파일을 FCP로 드래그한 뒤, 해당 `Gap` 위에 얹거나(`Replace from Start` / `Overwrite`) 길이를 맞춰 교체합니다.
* **고가 DELTA 2 Max (`S01_DELTA2Max`, `S09`)**:
  * 현재는 Lifipedia 화면 녹화 + 자체 그래픽으로 대체 가능합니다.
  * 만약 EcoFlow 공식 홈페이지에서 DELTA 2 Max 이미지를 직접 저장하셨다면, 해당 이미지를 `S09` `Gap` 자리에 드래그해 교체하세요.
* **자체 그래픽 (`S08`, `S12` 안전 수칙, `S13` 비교표)**:
  * FCP 기본 배경(`Generators → Solids`)이나 Keynote/Canva로 만든 4K PNG 비교표·안전 경고 카드를 `Gap` 자리에 얹습니다.

---

## 4. TTS 오디오(내레이션) & BGM 붙이기
1. **AI 보이스(TTS) 생성**: `docs/reviews/video/script-draft.md`의 `TTS 대본` 부분을 사용하시는 TTS 툴로 음성 파일(`.mp3` 또는 `.wav`)로 저장합니다.
2. **타임라인 배치**: 음성 파일을 FCP 타임라인 **메인 스토리라인 아래**로 드래그합니다.
3. **음량 조절**:
   * 내레이션 클립을 선택 → 우측 **Audio Inspector**에서 Role을 `Dialogue`로 지정하고, 음량이 `-14 ~ -16 LUFS` 수준(피크 `-3dB` 안쪽)이 되도록 맞춥니다.
   * BGM을 넣을 경우 Role을 `Music`으로 지정하고, 말소리가 나오는 구간은 볼륨을 `-18 ~ -24dB` 정도로 낮춰(덕킹) 내레이션이 또렷하게 들리게 합니다.

---

## 5. 숏폼(`9:16`, 50초) 변환하기
1. 롱폼 편집이 끝나면 왼쪽 브라우저에서 `CampingPower_3Way_Longform_4K30` 프로젝트를 **우클릭 → `Duplicate Project As...`** 선택.
2. 설정 창에서:
   * **Video**: `Vertical` 선택
   * **Resolution**: `1080 × 1920` (30fps)
   * **`Use Smart Conform`** 체크 후 **OK** 클릭
3. 새로 열린 세로 타임라인에서 `shot-list.md` 5번 체크리스트 기준으로 **핵심 6컷(50초)**만 남기고 앞뒤 불필요한 구간을 `Cmd + B`(자르기) → `Delete`로 정리합니다.
4. 자막(`Basic Title`)이 화면 밖으로 잘리지 않도록 중앙/하단 안전 영역 안으로 크기(`Font Size`)와 줄바꿈을 조정합니다.

---

## 6. 최종 내보내기 (유튜브 업로드용 MP4)
1. 상단 메뉴 **`File → Share → Export File (default)...`** (또는 우측 상단 공유 아이콘) 클릭.
2. **Settings** 탭에서:
   * **Format**: `Video and Audio`
   * **Video Codec**: `H.264 Faster Encode` (또는 고화질용 `H.264 Better Quality`)
   * **Resolution**: 롱폼 `3840 × 2160` / 숏폼 `1080 × 1920` 확인
3. **Next...** 를 눌러 저장 위치를 고르고 내보내기를 완료합니다.
4. 유튜브 업로드 시 **설명란**에 아래 고지 문구를 그대로 붙여넣습니다:
   ```text
   사진·영상 저작권은 각 제조사(Anker Korea, EcoFlow, Jackery)에 있습니다.
   가격 및 판매처 정보는 2026-12-04 조회 기준이며, 판매처 재고는 수시로 바뀝니다.
   ```
