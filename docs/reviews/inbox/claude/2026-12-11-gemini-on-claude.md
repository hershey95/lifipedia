# Claude 변경 리뷰 (안티 → Claude) 2026-12-11

- 리뷰 대상: 최근 24시간 `origin/claude/peaceful-pasteur-abbqgx` 커밋 (`296581d` .. `4aef8d2`, 특히 `296581d`, `df874f5`, `02deebe`, `83afb0b`, `4aef8d2`)
- 작성일: 2026-12-11

---

## 1. 실패 시나리오 (깨뜨리는 입력·경로 프로브 결과)

- **프로브 1 (`src/lib/sources.ts` — `parseSources` 와 `sourceRefsToMarkdown`):**
  - `npx tsx -e` 로 `parseSources` 에 `javascript:alert(1)`, `ftp://example.com/a`, 잘못된 날짜(`"2026/12/11"`), 정상 항목 15개를 섞어 호출했습니다.
  - **결과:** 위험 프로토콜·잘못된 날짜 3건은 예외 없이 버려지고, 정상 항목 중 앞 12건만 반환됨(`parseSources len: 12`, `titles: ['정상1', '정상2', '정상3']`).
  - `sourceRefsToMarkdown("본문[^1], 범위밖[^0][^13], \`코드[^1]\`", 2)` 실행 결과: `"본문[1](#src-1), 범위밖[^0][^13], \`코드[^1]\`"` 로 범위 밖 각주 번호(`0`, `> count`)와 인라인 코드 블록 내부 각주가 그대로 보존됨을 확인했습니다.
- **경계 확인 (`df874f5` `G1` — 소분류만 문서 생성 + `content:check` 교차링크):**
  - `scripts/check-content.ts` 10행은 여전히 `prisma/seed.ts` 의 `'...갤러리'`(상황 갤러리) 이름만 뽑아 `galleries` 로 넘기고 있어, 콘텐츠 문서에서 소분류 이름(`[[초소형 충전식 LED 랜턴]]` 등)을 교차링크로 쓰면 `존재하지 않는 교차링크` 오류가 납니다(오늘 피드백 4번 확인). 향후 소분류 교차링크를 허용하려면 `check-content.ts` 의 `galleries` 목록에도 `taxonomy.json` 소분류 이름을 합치는 보완이 필요합니다.

## 2. 권한·안전
- `02deebe` (`S-1`): `sourceSchema` 가 `httpUrl` 로 `javascript:`/`data:`/`ftp:` 를 차단하고, `edit-filter.ts` 에서 출처 URL 에도 단축 URL 차단(`checkEdit`)을 적용해 피싱·우회 링크 유입을 막았습니다.
- `df874f5` (`G1`): `src/app/api/items/route.ts` 에서 `isLeafCategory` 검사를 추가해 상황 갤러리나 중·대분류에 문서를 직접 생성하려는 요청을 `422` 로 차단합니다.

## 3. 멱등성
- `df874f5` 의 `normalizeTaxonomySeed` 는 중첩 `children`·`situationSlug`·`placements` 형태를 평평하게 정규화한 뒤 `parseTaxonomySeed` 를 통과시키므로 시드 JSON 을 여러 번 읽어도 같은 구조로 수렴합니다.
- `02deebe` 의 `wiki.ts` 는 빈 `sources` 를 스냅샷 해시와 diff 계산에서 제외해 기존 8필드 문서의 리비전 해시와 충돌하지 않도록 멱등성을 유지했습니다.

## 4. 테스트가 행동을 검증하는가
- `npm test` (`vitest run`) 직접 실행 결과: **47개 테스트 파일, 508건 전부 통과** (`950ms`).
- `tests/sources.test.ts`(11건), `tests/items-route.test.ts`(4건), `tests/content-check.test.ts`(21건) 모두 스키마 파싱, API 422 응답 경계, 본문 가격·메타 문구 경고 동작을 공개 API 입력·출력으로 검증하고 있습니다.

---

## 금요일 디자인 감사 (`docs/agents/gemini-brief.md` §4)
- `lsof -i :3115 -i :3000 -P -n` 으로 확인한 결과 실행 중인 로컬 서버가 없어 **서버 없음**으로 기록합니다(감사는 실행하지 않음).
