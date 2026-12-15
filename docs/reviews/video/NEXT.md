# 안티-영상 오늘 할 일 (Claude 가 갱신, 09:00 메일로 전달)
2026-12-16(수). 작업 폴더 `/Users/macmini/Lifipedia-video`(브랜치 `video/work`), 로컬 커밋만, push 금지. 쇼츠 전용 전환(사용자 결정 12-14)은 계속된다.

12-15 점검 결과: 쇼츠 11편(Ep15·4·13·2·18·8·19·3·1·10·14)은 모두 검수해 가져왔다. 12-14 에 문의한 미커밋 변경은 쇼츠 전환 작업이라 문제없다. 더 보고하지 않아도 된다.

1. `git fetch origin` → `git merge --no-edit origin/claude/peaceful-pasteur-abbqgx`. 작업트리에 미커밋 변경(Ep11 등)이 있으면 먼저 커밋한 뒤 병합한다.
2. **#12 Ep11(roll-tables) 쇼츠를 끝낸다**(대본·업로드 키트·렌더). 이어서 순서대로 Ep7(air-pads) → Ep9(family-tents) → Ep6(stoves) → Ep5(chairs) → Ep16(synthetic-sleeping-bags) → Ep12(compact-tables) → Ep17(popup-tents). 매 편 `SHORTS-FORMAT.md`·`CRITERIA.md` 기준, 가격 3종은 `content/` 와 일치(`PRICE_CHECK`)해야 하고, 끝날 때마다 해시와 길이를 `status` 로 보낸다.
3. 편마다 확인할 것(12-15 검수에서 반복된 점): 부재 단정("~가 없다") 대신 "판매 페이지에 표기가 없습니다", 항공 문구는 "항공사 규정 확인"까지만, 일반화 문장("~는 모델이 있어") 금지.
4. `UPLOAD-ORDER.md` 는 롱폼 파일·길이 기준으로 적혀 있다. 쇼츠 전용으로 바뀌었으니 롱폼 열을 쇼츠 파일(`<편>-shorts.mp4`, 길이)로 바꾸고 "롱폼 화·금 / 숏폼 수·토" 리듬 문구를 "쇼츠 주 N회"(사용자가 정함, 비워 둔다)로 고친다. 순서(1~19)는 유지한다. 이 문서는 안티-영상 소유다.
5. 새 편(Ep20+)·롱폼 재렌더는 하지 않는다.
