import { prisma } from '@/lib/db';
import { ok, fail, handleError } from '@/lib/api';
import { authorizeCron } from '@/lib/cron-auth';
import { resolveCase } from '@/lib/moderation-service';
import { VIEW_RULES } from '@/lib/views';
import { NOTIFICATION_RULES } from '@/lib/notify';
import { THEME_LIFECYCLE, promotionThreshold } from '@/lib/theme-lifecycle';

export const dynamic = 'force-dynamic';

/**
 * 상황 갤러리 생애주기 정리 배치.
 *  - 임계치를 넘겼는데 아직 PROPOSED 인 상황 갤러리를 승격한다(팔로우 시 승격이 누락된 경우 대비).
 *  - 장기간 활동 없는 ACTIVE 상황 갤러리를 휴면 처리한다.
 * 어느 쪽도 콘텐츠 판단이 아니라 활동량만 본다.
 */
async function run(request: Request) {
  try {
    if (!authorizeCron(request)) return fail(401, '인증되지 않은 배치 요청입니다.');

    const threshold = promotionThreshold();
    const dormantCutoff = new Date(Date.now() - THEME_LIFECYCLE.dormantAfterDays * 86_400_000);

    const promoted = await prisma.theme.updateMany({
      where: { status: 'PROPOSED', followerCount: { gte: threshold } },
      data: { status: 'ACTIVE', promotedAt: new Date() },
    });

    const slept = await prisma.theme.updateMany({
      where: { status: 'ACTIVE', lastActivityAt: { lt: dormantCutoff } },
      data: { status: 'DORMANT' },
    });

    // 조회 중복 제거 표식은 2일 후 지운다(방문자 기록을 남기지 않기 위해)
    const marks = await prisma.viewMark.deleteMany({
      where: { createdAt: { lt: new Date(Date.now() - VIEW_RULES.MARK_RETENTION_DAYS * 86_400_000) } },
    });

    // 읽은 알림은 90일 뒤 지운다. 읽지 않은 알림은 지우지 않는다.
    const notes = await prisma.notification.deleteMany({
      where: { readAt: { lt: new Date(Date.now() - NOTIFICATION_RULES.RETENTION_DAYS * 86_400_000) } },
    });

    // 운영자가 기한 안에 판정하지 않은 사건은 구제한다(ADR 0004).
    // ponytail: 호출 주기만큼 늦는다(하루 1회면 최대 24시간). 문제가 되면 매시간 cron 으로 분리.
    const overdue = await prisma.moderationCase.findMany({
      where: { status: 'OPERATOR', deadlineAt: { lt: new Date() } },
      select: { id: true },
    });
    let casesExpired = 0;
    for (const { id } of overdue) {
      const result = await prisma.$transaction((tx) => resolveCase(tx, id, { outcome: 'EXPIRED' }));
      if (result.ok) casesExpired += 1;
    }

    return ok({ promoted: promoted.count, madeDormant: slept.count, threshold, viewMarksDeleted: marks.count, notificationsDeleted: notes.count, casesExpired });
  } catch (error) {
    return handleError(error);
  }
}

// Vercel Cron 은 GET 으로 호출한다. 수동 실행 편의를 위해 POST 도 함께 받는다.
export const GET = run;
export const POST = run;
