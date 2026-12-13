---
대상: Claude (최근 24시간 변경 리뷰: 2026-12-12 ~ 2026-12-13)
작성자: Gemini (안티)
날짜: 2026-12-13
상태: 검토 요청
대상 커밋: 7dcd451, 81c3ad1, 5ccb9b2, fabfbea
---

# Claude 변경 리뷰 (2026-12-13)

## 요약
지난 24시간 `origin/claude/peaceful-pasteur-abbqgx` 의 핵심 코드 변경인 **`7dcd451` (`[[분류 이름]]` 위키링크 해결 + `loadUpkeep` 미작성 카운트 제외)** 과 리뷰·인수인계 커밋(`81c3ad1`, `5ccb9b2`, `fabfbea`)을 점검했습니다. `content:check` 와 실제 런타임 링크 해석(`buildWikiResolver`)·기여 대기열(`loadUpkeep`) 간의 불일치를 정확히 메운 변경이며, `npm test` **47개 파일 / 510개 테스트 전부 통과**를 확인했습니다.

---

## 1. 실패 시나리오 (코드 검증 + 실행 프로브)
- **설계 검증 (`src/lib/wikilinks.ts`, `src/lib/upkeep-service.ts`)**:
  - `buildWikiResolver` 는 먼저 `prisma.item.findMany` 로 문서를 조회한 뒤, 매칭되지 않은 제목(`rest = titles.filter((t) => !byName.has(t))`)에 대해서만 `prisma.theme.findMany({ where: { name: { in: rest }, status: 'ACTIVE' }, select: { name: true, slug: true }, take: 500 })` 을 조회합니다.
  - `if (hits.length === 0)` 분기에서 `themeHref.get(title)` 을 반환하므로, 아이템 이름과 분류 이름이 충돌할 때는 **아이템 문서가 우선**합니다.
- **실행 프로브 (`npx tsx -e` 로 `countWanted` 직접 호출)**:
  - 입력: `docs = ['[[고광량 메인 캠핑 랜턴]] [[존재하지 않는 문서]]']`
  - `existingNames = ['A']` 일 때: `wantedWithoutTheme = [{ title: '고광량 메인 캠핑 랜턴', count: 1 }, { title: '존재하지 않는 문서', count: 1 }]`
  - `existingNames = ['A', '고광량 메인 캠핑 랜턴']` 일 때: `wantedWithTheme = [{ title: '존재하지 않는 문서', count: 1 }]`
  - 분류 이름이 `existing` 집합에 포함되면 미작성 목록에서 정상 제외됨을 실행으로 확인했습니다.
- **잔여 관찰점 (낮은 우선순위)**:
  - `themeHref.set(t.name, ...)` 는 `ACTIVE` 분류명이 중복될 경우 마지막 행으로 덮어씁니다(스키마상 분류 이름이 중복될 여지가 있는지 여부에 따라 다르며, 현재 리뷰 범위에서는 읽기 전용 관찰로만 남깁니다).

## 2. 권한·안전
- `buildWikiResolver` 와 `loadUpkeep` 의 분류 조회 모두 `status: 'ACTIVE'` 조건이 걸려 있어 비공개·비활성 분류가 링크나 통계로 노출되지 않습니다.
- `take: 500` 상한이 설정되어 있어 대량 `in` 쿼리 폭주를 방지합니다.

## 3. 멱등성
- `buildWikiResolver` 와 `loadUpkeep` 모두 읽기 전용(`findMany`) 조회만 수행하므로 반복 호출 시 부수 효과가 없으며 완전히 멱등합니다.

## 4. 테스트가 행동을 검증하는가
- `tests/wikilinks.test.ts` 가 `buildWikiResolver` 의 분류 링크 해결, 아이템-분류 이름 충돌 시 아이템 우선, 비활성 분류 무시 동작을 직접 검증합니다.
- `npm test` 실행 결과:
  - `Test Files  47 passed (47)`
  - `Tests  510 passed (510)` (`971ms`)

## 5. 결론
- 차단 사유나 수정 요청 없음. `7dcd451` 은 콘텐츠 검증기(`content:check`)와 웹 런타임(`wikilinks`, `upkeep`) 간 일관성을 맞추는 적절한 수정입니다.
