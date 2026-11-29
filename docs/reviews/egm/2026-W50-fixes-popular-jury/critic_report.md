# Stage 7: Critic Review (L1~203)

검토자: egm-design, egm-structural, egm-style (모두 completed). 리뷰 루프는 **1라운드만** 돌렸다. 설계서 수정 금지 지시에 따라 해소(수정) 단계는 건너뛰었고, 수렴(2회 연속 clean)은 확인하지 않았다.

## egm-design
- **design-1-1 🔴 L70, L173** `api/items/[id]/revert/route.ts:66-73` 은 `httpUrl` 만 보고 `checkEdit` 를 부르지 않아 되돌리기로 차단 URL 이 다시 들어온다.
- **design-1-2 🔴 L29~124** C 지표·L 차단 방식·E0 구조의 대안과 기각 사유가 없다.
- **design-1-3 🟡 L81~85** 합>0 이면 뽑혀 표 하나로 대분류 티어를 차지한다. 투표 취소(`vote/route.ts:54`) 후 재투표(`:50`)로 `createdAt` 이 갱신된다. `rankTier` 기본 50개 밖 처리 없음(`scoring-service.ts:90`).
- **design-1-4 🟡 L70** GFM `www.` 자동 링크를 정규식이 놓친다. `edit-filter.ts:36` 의 `sourceUrls` 와 중복.
- **design-1-5 🟡 L107, L112** `shouldOpenCase` 의 중복 신고자 제거·7일 필터 순서 미정. `penaltyStep` 인자가 하나 어긋나기 쉽다. 해제된 제재 제외(plan 14절) 없음.
- **design-1-6 🟡 L108, L111, L114** 이의 사건의 첫 판정자 제외 누락. THEME 의 `REMOVE` 불가가 테스트에 없음. plan 10절 "2표면 구제" 는 낡았다고 적어야 함. 제외 조건 테스트 누락.
- **design-1-7 🟢 L109** 추첨 재현 규격(시드→정수, PRNG, 섞기, 정렬) 미고정.

## egm-structural
- **structural-1-1 🔴 전체** "대안 검토" 절 없음. U15·"사용자 지시" 근거 링크 없음.
- **structural-1-2 🟡 L1~27** 문제 정의·목표·비목표 절 없음.
- **structural-1-3 🟡 L179~202** 보안 위협·C 집계 확장성 한계가 위험 절에 없음.
- **structural-1-4 🟢 L144~154** 코드 블록 언어 태그 없음.

## egm-style
- **style-1-1 🟡 L81, 87, 88, 180** "추천 합" 이 추천만 더하는 것으로 읽힌다. "추천 − 비추천 가중 합" 으로 통일.
- **style-1-2 🟡 L70, L74** 토론 라우트를 "게시판" 에 섞었다(GLOSSARY: 토론 ≠ 게시판 글).
- **style-1-3 🟡 L81** "같은 창 기준은 situation.ts 도 쓴다" 가 현황 설명인지 변경 지시인지 모호.
- **style-1-4 🟢 L1** "신고 1a" 가 본문에 정의 없음.
