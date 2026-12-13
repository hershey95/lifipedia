/**
 * 문서의 출처(`Item.sources`, W47 5.2). 순수 함수만 둔다(prisma 를 import 하지 않는다).
 */
import { z } from 'zod';
import { httpUrl } from './api';

export const SOURCE_KINDS = ['OFFICIAL', 'RETAILER', 'PRICE_COMPARE', 'REVIEW', 'OTHER'] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];
export const SOURCE_KIND_LABEL: Record<SourceKind, string> = {
  OFFICIAL: '공식', RETAILER: '판매처', PRICE_COMPARE: '가격비교', REVIEW: '리뷰', OTHER: '기타',
};
export const SOURCE_RULES = { MAX_SOURCES: 12, MAX_TITLE: 120 } as const;

export const sourceSchema = z.object({
  title: z.string().trim().min(1).max(SOURCE_RULES.MAX_TITLE),
  url: httpUrl, // javascript:·data: 차단
  kind: z.enum(SOURCE_KINDS),
  accessedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().default(null), // 'YYYY-MM-DD'
});
export const sourcesSchema = z.array(sourceSchema).max(SOURCE_RULES.MAX_SOURCES);
export type ItemSource = z.infer<typeof sourceSchema>;

/** DB Json 을 읽을 때. 형식이 틀린 항목은 버리고 앞 12개만 둔다(던지지 않는다). */
export function parseSources(json: unknown): ItemSource[] {
  if (!Array.isArray(json)) return [];
  return json
    .map((s) => sourceSchema.safeParse(s))
    .filter((r) => r.success)
    .map((r) => r.data!)
    .slice(0, SOURCE_RULES.MAX_SOURCES);
}

/** 본문의 `## 출처` 절(줄 머리). 토막 판정(upkeep.ts)과 같은 기준. */
export const SOURCE_SECTION = /^#{2,3}\s*출처\s*$/m;

/** "출처가 없습니다" 안내: 출처 0개이고 본문 출처 절도 없을 때만(가져온 문서는 대개 본문 절이 있다). */
export const showNoSourcesNotice = (sources: ItemSource[], description: string) =>
  sources.length === 0 && !SOURCE_SECTION.test(description);

const CODE_SPLIT = /(```[\s\S]*?```|`[^`\n]*`)/g; // markdown.ts wikiLinksToMarkdown 과 같은 방식

/** 본문의 `[^n]` 을 `[n](#src-n)` 으로. 1 ≤ n ≤ count 만 바꾸고 코드 블록은 건드리지 않는다. */
export function sourceRefsToMarkdown(md: string, count: number): string {
  return md
    .split(CODE_SPLIT)
    .map((part, i) =>
      i % 2 === 1 ? part : part.replace(/\[\^(\d+)\]/g, (m, d: string) => {
        const n = Number(d);
        return n >= 1 && n <= count ? `[${n}](#src-${n})` : m;
      }),
    )
    .join('');
}
