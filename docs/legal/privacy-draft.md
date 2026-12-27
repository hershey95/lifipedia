# 개인정보 처리방침 근거 초안 (법률 검토 전)

소유자가 처리방침을 쓸 때 근거로 삼는 자료다. 공개 문서가 아니다. 코드에서 읽을 수 있는 사실만 적었고, 확인할 수 없는 곳은 `[운영자 확인 필요: …]` 로 표시했다. 작성 2026-12-27.

## 1. 수집 항목

| 항목 | 저장 위치 | 보관 기간 | 근거(파일:줄) |
|---|---|---|---|
| 이름·이메일·프로필 이미지·소개글 | `User` | 기한 없음(탈퇴 기능 코드 확인 못 함) | `prisma/schema.prisma:23-30` |
| 신뢰 점수·기여 수·배지, 정지 기한·사유 | `User` | 기한 없음 | `prisma/schema.prisma:32-39` |
| 소셜 로그인 연결(제공자, 제공자 계정 ID, 토큰: refresh·access·id) | `Account` | 사용자 삭제 시 함께 삭제(`onDelete: Cascade`) | `prisma/schema.prisma:62-78` |
| 로그인 세션 | `Session` | 만료까지 `[운영자 확인 필요: 세션 만료 설정]` | `prisma/schema.prisma:81` |
| 기여 기록(수정 이력·기여 이벤트), 글·댓글·투표 | `EditHistory`·`ContributionEvent`·`Post`·`TalkComment`·`Vote` 등 | 기한 없음 | `prisma/schema.prisma:251,278,295,368,463` |
| 신고·사건·제재·감사 기록 | `Report`·`ModerationCase`·`Sanction`·`AuditLog` | 기한 없음 | `prisma/schema.prisma:532,551,582,599` |
| 알림 | `Notification` | **읽은** 알림만 90일 뒤 삭제, 안 읽은 알림은 지우지 않음 | `src/app/api/cron/lifecycle/route.ts:38-41` |
| 조회 표식(방문자 쿠키 `vid` + 날짜 + 대상의 해시) | `ViewMark` | 2일 | `prisma/schema.prisma:179`, `src/app/api/cron/lifecycle/route.ts:35` |
| 일별 조회수(개인 식별 없음) | `PageView` | 기한 없음 | `prisma/schema.prisma:168` |

`ViewMark` 와 알림 삭제는 NAS 작업 스케줄러에 lifecycle 이 등록돼 있어야 동작한다(`DEPLOY_NAS.md` 업데이트·스케줄러 절).

## 2. 제3자 제공·위탁

- 소셜 로그인: GitHub, Google (`src/lib/auth.ts:3-4,17`). 환경 변수에 키가 있는 제공자만 켜진다. `[운영자 확인 필요: OAuth 제공자 확정]`
- 광고·분석 도구: 코드에서 확인하지 못했다.

## 3. 쿠키

| 쿠키 | 용도 | 기간·속성 | 근거 |
|---|---|---|---|
| 세션 쿠키(Auth.js) | 로그인 유지 | `[운영자 확인 필요: 세션 만료 설정]` | `src/lib/auth.ts` |
| `vid` | 하루 1인 1회 조회수 중복 제거(해시만 저장) | 1년, `HttpOnly`, `SameSite=Lax`, https 면 `Secure` | `src/app/api/views/route.ts:47-49` |

## 4. 코드로 알 수 없어 운영자가 채울 곳

- `[운영자 확인 필요: 책임자 연락처]`
- `[운영자 확인 필요: 서버 위치]`
- `[운영자 확인 필요: OAuth 제공자 확정]`
- `[운영자 확인 필요: 백업 주기와 보관 기간]`

## 5. 발견한 점(수정 아님)

- 탈퇴·계정 삭제 화면과 API 를 코드에서 찾지 못했다. 처리방침에 "삭제 요청 방법"을 쓰려면 먼저 방법이 있어야 한다.
- `Account` 에 OAuth 토큰이 저장된다. 로그인 외 용도로 쓰지 않는다면 보관하지 않는 쪽이 최소 수집에 가깝다(NextAuth 어댑터 기본 동작).
