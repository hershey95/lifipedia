import { z } from 'zod';
import { prisma } from '@/lib/db';
import { ok, fail, handleError } from '@/lib/api';
import { allowSearch } from '@/lib/search-limit';

export const dynamic = 'force-dynamic';

const query = z.object({
  q: z.string().trim().min(1).max(60),
  take: z.coerce.number().int().min(1).max(30).default(10),
});

/** 상황 갤러리명 + 문서명 통합 검색. */
export async function GET(request: Request) {
  try {
    if (!allowSearch(request.headers)) return fail(429, '검색 요청이 너무 잦습니다. 잠시 뒤 다시 시도해 주세요.');
    const { q, take } = query.parse(Object.fromEntries(new URL(request.url).searchParams));
    const contains = { contains: q };

    const [themes, items] = await Promise.all([
      prisma.theme.findMany({
        where: { OR: [{ name: contains }, { description: contains }] },
        orderBy: { followerCount: 'desc' },
        take,
        select: { slug: true, name: true, status: true, followerCount: true },
      }),
      prisma.item.findMany({
        where: { isRemoved: false, theme: { status: 'ACTIVE' }, OR: [{ name: contains }, { description: contains }] },
        orderBy: { score: 'desc' },
        take,
        select: {
          id: true, slug: true, name: true, tier: true, score: true, imageUrl: true,
          theme: { select: { slug: true, name: true } },
        },
      }),
    ]);

    return ok({ query: q, themes, items });
  } catch (error) {
    return handleError(error);
  }
}
