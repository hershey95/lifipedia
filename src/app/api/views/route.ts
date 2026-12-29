import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { ok, fail, handleError } from '@/lib/api';
import { VIEW_RULES, VIEW_TARGETS, clientIp, createIpLimiter, isBotUa, markHash, viewDay } from '@/lib/views';

export const dynamic = 'force-dynamic';

const bodySchema = z.object({ targetType: z.enum(VIEW_TARGETS), targetId: z.string().min(1).max(64) });
const allow = createIpLimiter(VIEW_RULES.IP_LIMIT_PER_MINUTE, 60_000);

/** 조회 1회 기록. 봇·중복·한도 초과는 조용히 무시(202)한다. 방문자 식별은 익명 쿠키 vid 해시뿐이다. */
export async function POST(request: Request) {
  try {
    const { targetType, targetId } = bodySchema.parse(await request.json());
    const ip = clientIp(request.headers);
    if (isBotUa(request.headers.get('user-agent'))) return ok({ counted: false }, { status: 202 });
    // IP 가 없으면 한도를 건너뛴다(검색과 같은 규칙). 공용 키로 묶으면 한 사람이 헤더 없는 모든 이용자를 막는다. 중복은 vid 쿠키 ViewMark 가 막는다
    if (ip && !allow(ip)) return fail(429, '요청이 너무 잦습니다.');

    const cookieVid = /(?:^|;\s*)vid=([\w-]{16,64})/.exec(request.headers.get('cookie') ?? '')?.[1];
    const vid = cookieVid ?? randomUUID();
    const exists =
      targetType === 'THEME'
        ? await prisma.theme.count({ where: { id: targetId } })
        : targetType === 'POST'
          ? await prisma.post.count({ where: { id: targetId, isRemoved: false } })
          : await prisma.item.count({ where: { id: targetId, isRemoved: false } });
    let counted = false;
    if (exists) {
      const day = viewDay();
      try {
        await prisma.$transaction([
          prisma.viewMark.create({ data: { hash: markHash(vid, day, targetType, targetId) } }),
          prisma.pageView.upsert({
            where: { day_targetType_targetId: { day, targetType, targetId } },
            create: { day, targetType, targetId, count: 1 },
            update: { count: { increment: 1 } },
          }),
        ]);
        counted = true;
      } catch (e) {
        if ((e as { code?: string }).code !== 'P2002') throw e; // 같은 날 이미 센 방문
      }
    }
    const res = ok({ counted }, { status: 202 });
    if (!cookieVid) {
      // Secure 는 요청 프로토콜로 정한다: http 로 열린 production 에서 Secure 쿠키는 저장되지 않아 중복 제거가 깨진다
      const https = (request.headers.get('x-forwarded-proto') ?? new URL(request.url).protocol.replace(':', '')) === 'https';
      res.headers.append('Set-Cookie', `vid=${vid}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax${https ? '; Secure' : ''}`);
    }
    return res;
  } catch (error) {
    return handleError(error);
  }
}
