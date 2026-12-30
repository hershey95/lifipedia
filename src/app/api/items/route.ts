import { z } from 'zod';
import { prisma } from '@/lib/db';
import { currentUser, isSuspended } from '@/lib/auth';
import { ok, fail, handleError, httpUrl, countSince } from '@/lib/api';
import { ABUSE_LIMITS, checkRate } from '@/lib/abuse';
import { uniqueSlug } from '@/lib/slug';
import { validateTierAgainstPeers } from '@/lib/tier';
import { canContribute } from '@/lib/theme-lifecycle';
import { toSnapshot, buildDiff, snapshotHash } from '@/lib/wiki';
import { recordCreate } from '@/lib/contribution';
import { checkEdit } from '@/lib/edit-filter';
import { canHoldItems } from '@/lib/taxonomy';
import { sourcesSchema } from '@/lib/sources';
import { noHiddenChars, HIDDEN_CHARS_MESSAGE } from '@/lib/me';

export const dynamic = 'force-dynamic';

const purchaseLink = z.object({ label: z.string().trim().min(1).max(40), url: httpUrl });

const createBody = z.object({
  themeSlug: z.string().trim().min(1),
  name: z.string().trim().min(1).max(80).refine(noHiddenChars, HIDDEN_CHARS_MESSAGE),
  tier: z.enum(['BUDGET', 'MID', 'PREMIUM']),
  priceKrw: z.number().int().min(0).max(1_000_000_000).optional(),
  description: z.string().trim().min(10).max(20_000),
  specSummary: z.string().trim().max(5_000).optional(),
  recommendReason: z.string().trim().max(5_000).optional(),
  imageUrl: httpUrl.optional(),
  purchaseLinks: z.array(purchaseLink).max(8).default([]),
  sources: sourcesSchema.default([]),
  /** 가격대 검증 경고를 유저가 확인하고 그대로 진행할 때 true */
  confirmTier: z.boolean().default(false),
});

export async function POST(request: Request) {
  try {
    const user = await currentUser();
    if (!user) return fail(401, '로그인이 필요합니다.');
    if (isSuspended(user)) return fail(403, '제재 중인 계정입니다.');

    const recentCreates = await countSince(prisma.item, { createdById: user.id }, 86_400);
    const rate = checkRate(recentCreates, ABUSE_LIMITS.ITEMS_PER_DAY, 86_400);
    if (!rate.allowed) return fail(429, rate.reason!);

    const body = createBody.parse(await request.json());

    // 새 문서의 링크는 모두 새로 추가된 링크다. 생성으로 편집 필터를 우회하지 못하게 한다.
    const { block } = checkEdit({}, body);
    if (block.length) return fail(422, 'blocked', { block });

    const theme = await prisma.theme.findUnique({
      where: { slug: body.themeSlug },
      select: { id: true, status: true, kind: true },
    });
    if (!theme) return fail(404, '분류 갤러리를 찾을 수 없습니다.');
    // ADR 0006: 문서는 소분류에만. 상황 갤러리·중·대분류는 버튼만 숨기면 API 로 우회되므로 여기서 막는다.
    const cats = theme.kind === 'CATEGORY'
      ? await prisma.theme.findMany({ where: { kind: 'CATEGORY' }, select: { id: true, parentId: true } })
      : [];
    if (!canHoldItems(theme, cats)) return fail(422, '문서는 소분류에서만 만들 수 있습니다.');
    if (!canContribute(theme.status)) {
      return fail(403, '정식 승격된 분류 갤러리에서만 문서를 작성할 수 있습니다.', { status: theme.status });
    }

    const siblings = await prisma.item.findMany({
      where: { themeId: theme.id },
      select: { slug: true, priceKrw: true },
    });

    // 가격대 태깅 검증: 같은 소분류의 가격 분포와 크게 어긋나면 한 번 되묻는다.
    if (body.priceKrw !== undefined && !body.confirmTier) {
      const peers = siblings.map((s) => s.priceKrw).filter((p): p is number => p !== null);
      const check = validateTierAgainstPeers(body.priceKrw, body.tier, peers);
      if (!check.ok) {
        return fail(409, check.message, { needsTierConfirmation: true, suggestion: check.suggestion });
      }
    }

    const slug = uniqueSlug(body.name, new Set(siblings.map((s) => s.slug)));

    const item = await prisma.$transaction(async (tx) => {
      const created = await tx.item.create({
        data: {
          themeId: theme.id,
          slug,
          name: body.name,
          tier: body.tier,
          priceKrw: body.priceKrw,
          description: body.description,
          specSummary: body.specSummary,
          recommendReason: body.recommendReason,
          imageUrl: body.imageUrl,
          purchaseLinks: body.purchaseLinks,
          sources: body.sources,
          createdById: user.id,
        },
      });

      // 최초 리비전도 이력에 남긴다 (되돌리기 기준점).
      const snapshot = toSnapshot(created as unknown as Record<string, unknown>);
      const empty = toSnapshot({});
      const history = await tx.editHistory.create({
        data: {
          itemId: created.id,
          editorId: user.id,
          revision: 1,
          summary: '문서 생성',
          diff: buildDiff(empty, snapshot, 0, 1),
          snapshot: snapshot as unknown as object,
          contentHash: snapshotHash(snapshot),
        },
      });

      await tx.theme.update({ where: { id: theme.id }, data: { lastActivityAt: new Date() } });

      await recordCreate(tx, { userId: user.id, itemId: created.id, editId: history.id });

      return created;
    });

    return ok({ item: { id: item.id, slug: item.slug, themeSlug: body.themeSlug } }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}
