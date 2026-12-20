# W53 설계서 EGM 통합 검토 보고서

대상: `docs/design/2026-W53-deploy-mobile-license.md` (171행). 실행: 2026-12-20, 무인(uninterrupted). 설계서는 수정하지 않았다. 지적은 수용/거절+이유로 기록해야 하며 이 보고서는 수용 권고안이다.

가정: 설계서에 "Detailed Implementation Plan" 머리글이 없어 FeatureRange=1..171, Stage 9 의 DetailedRange=2절(30~113행)로 두었다. 범위 밖 URL(48행 creativecommons 주소)은 GoldfishContext 에서 뺐다. 링크로 걸린 상대 경로 파일은 없다.

단계별 보고서(같은 폴더): `zoom_out_report.md`(Stage 5), `comprehension_report.md`(6), `critic_report.md`(7), `intermediate_zoom_out_report.md`(8), `implementation_readiness_report.md`(9).

## 한 줄 판정
구현 전에 설계서를 한 번 고쳐야 한다. 뼈대(스키마 없음, 새 의존성 없음, ADR 0001·0006 무충돌)는 유지해도 된다. 고쳐야 할 것은 R(검색 제한), N(배포 절차), L(라이선스 문구) 세 작업의 범위와 "무인 가능" 라벨이다. 나머지는 문구 수준이다.

## 소유자 결정 필요 (구현 착수 전)
1. **검색 제한 위치와 `'unknown'` 정책**: 앱 안에서 하되 헤더 없으면 한도를 건너뛸지(fail open), 프록시로 옮길지. 지금 기본값(앱, `'unknown'` 공유)은 NAS 직접 포트 배포에서 사이트 전체 검색을 막을 수 있다.
2. **라이선스 문구 범위**: 승인된 "본문 CC BY-SA 4.0 / 데이터 CC BY 4.0" 전체를 올릴지, "데이터"는 약관 때까지 빼고 본문만 올릴지. 승인 문장을 줄이는 선택이므로 소유자만 정할 수 있다.
3. **`Item.sources=''` 정리 방식**: 수동 영구 절차 대신 `migrate` command 에 붙일지, 읽기 쪽에서 `''` 를 `[]` 로 취급할지.
4. **OAuth 토큰**(6절 3, 기존 결정 대기): 비우는 것을 기본값으로 둘지. 지금은 기본값이 없고 토큰이 백업에 계속 복제된다.

## 통합 작업 목록

### 🔴 Blocker (구현 전 필수)
| ID | 작업 | 내용 | 근거 |
|---|---|---|---|
| K1 | R | `clientIp` 가 헤더 없으면 `'unknown'` 한 키를 모두가 공유한다. 직접 포트 배포(방법 A·B, `docker-compose.yml:40~41`)에서 정상 이용자끼리 서로 막는다. 79행은 위조 우회만 적었다. 헤더 없음 동작(fail open 등), 끄는 수단(한도 0 이면 끔), 테스트 "헤더 없는 31번째 요청" 을 정한다 | Z2·C1·D-B1·R3, 중간 Zoom Out 1.1 |
| K2 | N | 배포 절차(34~40행)를 실행 가능하게 만든다: ① 백업 명령 끝의 `start app`(`DEPLOY_NAS.md:117~120`)이 2단계 전에 옛 앱을 다시 켠다 ② `prisma studio` 로 id 를 보는 방법이 `migrate` 에 `ports` 가 없어 불가능 ③ 첫 배포의 4·5단계 순환 ④ 3단계 이스케이프 셸 한 줄의 성공 기준 없음. N 을 "무인 칸(compose 한 줄과 환경변수 테스트)"과 "대화형·사람 몫(NAS 절차 실행 검증, `.env*.example`)"으로 나눈다 | U1·Z4·C3·C4·D-M6·R1·R2·T-3 |

(critic 의 Alternatives 절 Blocker(S-1)는 Major 로 낮춘다. 1절 표가 이유를 이미 적고 있고, 8개 작업 전부의 대안 표는 주간 설계서에 과하다. N(`env_file`/`environment` 통째 전달)과 M(JS 드로어)에만 짧게 둔다.)

### 🟡 Major
| ID | 작업 | 내용 | 근거 |
|---|---|---|---|
| J1 | L | "데이터 CC BY 4.0" 노출이 1절 #5(미완성 고지 비노출)와 모순. 결정 2 에 따라 문구를 줄이거나 모순 해소 이유를 적는다. 기여자 동의 문구는 비목표로 명시. 마크업 위치·완전한 URL(48행 줄임표) 확정, `next/link` 대신 처음부터 한 가지 지정, `layout.tsx:2` `import Link` 정리 | C5·D-M3·R9·S-8 |
| J2 | M | `<details>` 가 이동 뒤 열린 채 남는 결함을 육안 확인에 미루지 말고 작은 클라이언트 래퍼를 처음부터. 패널 배치·클래스(`field`, `nav-link`) 지정. `/themes/new` 가 `lg`(768~1023px 에서도 사라짐) 인데 `MobileNav` 는 `md:hidden` 이라 그 구간에 링크가 없는 불일치 해소. 링크 배열 공유 상수 | D-M2·R8·Z3 |
| J3 | R | 한도 30 근거 없음(첨부 검색 포함 계산). 한도기를 첨부용/페이지용으로 나누거나 목적에서 거꾸로 정한다. 429 시 첨부 검색 UI 명세. `/search` 페이지의 빈 `q`, `await headers()`, 초과 문장 마크업 명세. 앱/프록시 결정(결정 1)을 R 착수 전에 확정 | C2·D-M5·R4·R5·Z2 |
| J4 | 6절 | 결정 3(OAuth 토큰)에 기본값이 없고 6절 제목 "기본값으로 진행"과 어긋난다. 결정/보류/사람 몫으로 분리 | D-M4·S-10·T-15 |
| J5 | J | 16곳 줄별 치환 표(원문→대체어)와 4절 10개 파일의 저장소 상대 경로. "갤러리(상황·분류)" 괄호 표기 허용 여부를 GLOSSARY 에 맞춰 못 박는다. "src 에서 `테마` grep 0건"은 현재 16줄이 전부 주석이라 달성 가능 | R6·R7·R11·S-6·T-6 |
| J6 | A | A③ `(갤러리, 가격대)` → `(상황 갤러리 또는 소분류, 티어)`(GLOSSARY 위반). 2.7 에 데이터·API·화면·위험 줄 추가, 8절에 A 행. A① `existingRows` 질의 조건·`at` 형식·회귀 단언 명시. "과거 순위 재현 원칙과 충돌 없음" 근거 | S-4·S-6·T-7·R10 |
| J7 | N | 환경변수 테스트는 `app.environment` 구간만 본다(`migrate`/`seed` 에만 있어도 통과하는 문제), 정규식 한계(`process.env['X']`, 구조분해) 기록, 예시 `.env*` 는 테스트에 넣지 않음(무인에서 통과 불가) | Z5·D-N1·codebase 10 |
| J8 | 전반 | "무인 가능" 라벨 기준을 "결정이 필요 없고 NAS 실행이 필요 없는 작업"으로 좁혀 요일표를 다시 매긴다. 칸·무인·대화형·`[x]` `[~]` `[ ]`·넘침 정의를 앞에 둔다 | 중간 Zoom Out 4, S2·U2 |
| J9 | 전반 | 약어 N·L·M·R·J·P 와 규모 S/M/L 이 같은 글자. 9절을 앞으로, 앞 주 약어(E1·K·O·Q·T·W3) 한 줄 풀이 | S-5·T-1·U2 |
| J10 | 전반 | 근거 없는 단정을 낮춘다: 19행 "NAS 에서는 아무 효과가 없었다"(실측 없음), 54행 "쇼츠 유입은 모바일이 주 경로"(가정 표시), 73행 "10~15회"(추정), 153행 "순위·티어 계산을 건드리지 않는다"(A①·A③ 은 스냅샷 기록 경로를 바꾼다) | T-2·4·5·8, S1 |
| J11 | 전반 | "사용자"를 소유자 / NAS 운영자 / 이용자로 구분(GLOSSARY "운영자"와 혼용 방지) | T-9 |
| J12 | P | 소비자 한 줄, 표 열·목차, `docs/legal/` 폴더 규약 확인. 사실 보정: 알림 90일은 읽은 알림만(`lifecycle/route.ts:38`), `vid` 쿠키 1년 `HttpOnly`(`api/views/route.ts:49`), `ViewMark` 삭제는 cron 이 NAS 스케줄러에 등록돼야 동작(`DEPLOY_NAS.md:151`), 계정 삭제 "수동 처리"가 확정인지 가정인지 표시 | Z9·U8·codebase 9 |

### 🟢 Nit
- 160행 "4단계" → 5단계. 6행 기준 커밋 `c1634e63` 대 현재 `bf931824`. 경로 표기 통일(`docs/` 접두어). 2.8 제목 괄호 형식, 3절 "넘침" 행 위치.
- 1절 표 셀(400~600자) 축약, 0절 운영 규칙은 한 번만. 인라인 코드·의사코드 줄이기(`globalThis` 72행, A①·A③ 107행, `next/link` 분기).
- 구어·모호어("죽는", "전에도", "거슬리면", "둘이 겹쳐도 무해", "8주째", "이것이다", "한 줄, 한 커밋"), `ponytail:` 정의, "fail closed"·"멱등"·"P2023" 풀이, 굵은 글씨 과다.
- R→J 의존성은 `api/search/route.ts:12` 주석 한 줄뿐이므로 그 줄을 R 로 옮기거나 줄 번호 대신 문자열 검색을 지시하면 사라진다.
- 검색 제한 안내 응답에 `noindex`. `views` 라우트 `clientIp` 리팩터는 R 목적과 무관하니 분리 커밋. `src/components/SearchBox.tsx` 미사용 컴포넌트 존재. `aria-label` "메뉴 열기" 접근성 문구 결정. `Loading` import 방식, `src/middleware.ts` 경로 표기.

## 기각한 지적
- 이해도 검사 U11(41행 "0절 6" 참조 오류): 0절 6은 `.env*`·`scripts/` 금지 항목이라 참조는 맞다. 기각.
- critic S-1·D-M1 의 "작업마다 Alternatives 표"는 범위를 N·M 으로 줄였다(위 Blocker 아래 설명).
- Stage 5 C8(헤더 검색을 `md` 구간으로 맞춤, 요일 고정표 대신 큐): 이번 주는 보류. 육안 확인 뒤 판단.

## 추적 매트릭스
| 통합 ID | 원 지적 |
|---|---|
| K1 | zoom_out C1, Z2 · critic D-B1, D-M5 · readiness R3 · codebase 3 |
| K2 | comprehension U1, U6, U10 · zoom_out Z4, C3, C4 · critic D-M6, T-3 · readiness R1, R2 · codebase 1, 2 |
| J1 | zoom_out C5 · critic D-M3, S-8 · readiness R9 · codebase 6 |
| J2 | zoom_out Z3 · critic D-M2 · readiness R8 · codebase 5 |
| J3 | zoom_out C2, Z1, Z2 · critic D-M5, T-5 · readiness R4, R5 · comprehension U3, U4 · style S1 |
| J4 | critic D-M4, S-10, T-15 · comprehension U5 |
| J5 | comprehension U12 · critic T-6 · readiness R6, R7, R11 · codebase 4 |
| J6 | zoom_out C7, Z7 · critic S-4, S-6, T-7 · readiness R10 · comprehension U9 |
| J7 | zoom_out Z5 · critic D-N1 · readiness 2.1 Nit · codebase 10 · comprehension U6 |
| J8 | intermediate Zoom Out 4 · comprehension U2, U9 · style S2 |
| J9 | critic S-5, T-1 · comprehension U2 · critic D-N4 |
| J10 | critic T-2, T-4, T-5, T-8 · style S1 |
| J11 | critic T-9 |
| J12 | zoom_out Z9 · comprehension U8 · codebase 9 |
| Nit 묶음 | critic S-3, S-7, S-9, S-11~13, T-10~19, D-N3, D-N5, D-N6 · zoom_out Z6, Z8, C6, C8 · comprehension U13 · style 5~13 · codebase 6~8, 11, 12 |

## 권고 순서
1. 소유자 결정 4건을 받는다(위 목록).
2. 설계서를 한 번 고친다: K1·K2, J1~J12 중 수용분.
3. 월요일 N 의 무인 부분(compose 한 줄 + 환경변수 테스트)과 M 은 결정 없이 먼저 시작해도 된다.
4. 지적마다 수용/거절+이유를 기록한다(프로젝트 규칙).
