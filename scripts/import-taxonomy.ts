/**
 * content/taxonomy.json(대→중→소 분류 트리 + 상황 갤러리 배치)을 DB 에 넣는다. 지우지 않고, 이미 있는 분류·배치는 건너뛴다.
 *   npx tsx scripts/import-taxonomy.ts --dry   # 개수·충돌만 출력
 *   npx tsx scripts/import-taxonomy.ts
 * 이미 있는 분류도 description 이 비었거나 '고를 때 먼저 볼 3가지' 안내문이면 파일 내용으로 갱신한다(사람이 쓴 설명은 건드리지 않음).
 * 분류 갤러리 URL 은 기존 관례대로 한글 slugify(name). 파일의 영문 slug 는 배치 연결에만 쓴다.
 */
import { readFileSync } from 'node:fs';
import { PrismaClient } from '@prisma/client';
import { parseTaxonomySeed } from '../src/lib/situation';
import { slugify } from '../src/lib/slug';
import { shouldUpdateGuide } from '../src/lib/taxonomy';

type Node = { slug: string; name: string; description?: string; children?: Node[] };
type File = { categories: Node[]; situations: { situationSlug: string; name: string; placements: string[] }[] };

const prisma = new PrismaClient();
const dry = process.argv.includes('--dry');

async function main() {
  const raw = JSON.parse(readFileSync('content/taxonomy.json', 'utf8')) as File;
  const flat: { slug: string; name: string; parent: string | null; description?: string }[] = [];
  const walk = (n: Node, parent: string | null) => {
    flat.push({ slug: n.slug, name: n.name, parent, description: n.description });
    for (const c of n.children ?? []) walk(c, n.slug);
  };
  raw.categories.forEach((c) => walk(c, null));
  const seed = { categories: flat, situations: raw.situations.map((s) => ({ slug: s.situationSlug, name: s.name, categories: s.placements })) };
  const { errors } = parseTaxonomySeed(seed);
  if (errors.length) throw new Error(`taxonomy.json 오류:\n${errors.join('\n')}`);

  const themes = await prisma.theme.findMany({ select: { id: true, slug: true, kind: true, description: true } });
  const bySlug = new Map(themes.map((t) => [t.slug, t]));
  const dbSlug = new Map(flat.map((c) => [c.slug, slugify(c.name)]));
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const c of flat) {
    const s = dbSlug.get(c.slug)!;
    if (seen.has(s)) problems.push(`분류 이름 slug 중복: ${s}`);
    seen.add(s);
    const hit = bySlug.get(s);
    if (hit && hit.kind !== 'CATEGORY') problems.push(`상황 갤러리와 slug 충돌: ${s}`);
  }
  for (const s of seed.situations) {
    const t = bySlug.get(s.slug);
    if (!t || t.kind !== 'SITUATION') problems.push(`상황 갤러리 없음: ${s.slug}`);
  }
  const placements = seed.situations.reduce((n, s) => n + s.categories.length, 0);
  console.log(`분류 ${flat.length}개, 배치 ${placements}건, 상황 ${seed.situations.length}개, 이미 있는 분류 ${flat.filter((c) => bySlug.get(dbSlug.get(c.slug)!)?.kind === 'CATEGORY').length}개`);
  const guideUpdates = flat.filter((c) => { const hit = bySlug.get(dbSlug.get(c.slug)!); return hit?.kind === 'CATEGORY' && shouldUpdateGuide(hit.description, c.description); });
  console.log(`설명 갱신 대상 ${guideUpdates.length}개`);
  if (problems.length) throw new Error(problems.join('\n'));
  if (dry) return;

  const idOf = new Map<string, string>(); // 영문 slug → Theme.id
  for (const c of flat) { // flat 은 부모가 자식보다 앞선다
    const s = dbSlug.get(c.slug)!;
    const existing = bySlug.get(s);
    if (existing?.kind === 'CATEGORY' && shouldUpdateGuide(existing.description, c.description)) {
      await prisma.theme.update({ where: { id: existing.id }, data: { description: c.description } });
    }
    const t = existing ?? await prisma.theme.create({
      data: { kind: 'CATEGORY', slug: s, name: c.name, description: c.description ?? null, status: 'ACTIVE', promotedAt: new Date(), parentId: c.parent ? idOf.get(c.parent)! : null },
      select: { id: true, slug: true, kind: true },
    });
    idOf.set(c.slug, t.id);
  }
  let added = 0;
  for (const s of seed.situations) {
    const situationId = bySlug.get(s.slug)!.id;
    for (const c of s.categories) {
      const categoryId = idOf.get(c)!;
      const has = await prisma.situationCategory.findUnique({ where: { situationId_categoryId: { situationId, categoryId } } });
      if (!has) { await prisma.situationCategory.create({ data: { situationId, categoryId } }); added += 1; }
    }
  }
  console.log(`완료: 배치 ${added}건 추가`);
}

main()
  .catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); })
  .finally(() => prisma.$disconnect());
