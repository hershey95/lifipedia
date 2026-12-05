/**
 * ADR 0006 일회성 정리(2026-12-06, 사용자 승인): 상황 갤러리의 조사 문서를 소분류로 옮기고, 시드 일반명 문서는 숨긴다(삭제 아님).
 *   npx tsx scripts/reassign-docs-2026-12-06.ts --dry
 * 매핑은 docs/reviews/2026-12-06-user-view-review.md 의 표와 같다. 맞는 소분류가 없는 문서는 건드리지 않는다.
 */
import { PrismaClient } from '@prisma/client';
import { planReassignment } from '../src/lib/taxonomy';

const MOVE: Record<string, string> = { // 문서 이름 → 소분류 이름
  '헬리녹스 체어원 클래식 (Helinox Chair One Classic)': '초경량 패킹 폴딩 체어',
  '벤딕트 차박 에어매트 프로 (Vendict Air Mat Pro)': '차박용 자충·에어 매트',
  '코도리 가스 버너 세트 (코돌이 해바라기 버너)': '해바라기 고화력 가스 버너',
  '에코플로우 RIVER 2 (256Wh)': '소형 파워뱅크 (200~500Wh)',
  '에코플로우 DELTA 2 Max (2048Wh)': '대용량 차박 파워뱅크 (1000~2000Wh)',
  '잭커리 포터블 파워뱅크 1000 Plus + 솔라패널 세트': '대용량 차박 파워뱅크 (1000~2000Wh)',
  '크레모아 쓰리페이스 미니 (CLAYMORE 3FACE mini)': '초소형 충전식 LED 랜턴',
  '골제로 라이트하우스 마이크로 플래시 (Goal Zero Lighthouse Micro Flash)': '초소형 충전식 LED 랜턴',
  '써머레스트 네오에어 엑스라이트 NXT R (Therm-a-Rest NeoAir XLite NXT Regular)': '경량 백패킹 에어 매트리스',
  '네이처하이크 클라우드피크 2 텐트 20D (Naturehike Cloud Peak 2 20D Tent)': '1~2인 경량 백패킹 텐트',
  '씨투써밋 스파크 7도 레귤러 850필파워 구스다운침낭 (Sea to Summit Spark 7C Down Sleeping Bag)': '구스·덕다운 경량 백패킹 침낭',
  '힐레베르그 알락 2 (Hilleberg Allak 2)': '1~2인 경량 백패킹 텐트',
};
const HIDE = [ // prisma/seed.ts 의 일반명 문서(가짜 표가 붙어 있음)
  '1구 인덕션', '6kg 드럼세탁기', '무선 스틱청소기', '버티컬 인체공학 마우스', '27인치 4K UHD 모니터', '자동 출산 분유제조기',
  '가성비 ANC 헤드폰', '프리미엄 ANC 무선 헤드폰', '알루미늄 롤 테이블', '3계절 침낭', '돔형 4인 텐트',
];

const prisma = new PrismaClient();
const dry = process.argv.includes('--dry');

async function main() {
  const cats = await prisma.theme.findMany({ where: { kind: 'CATEGORY' }, select: { id: true, name: true, parentId: true } });
  const catByName = new Map(cats.map((c) => [c.name, c.id]));
  const items = await prisma.item.findMany({ where: { name: { in: [...Object.keys(MOVE), ...HIDE] } }, select: { id: true, name: true, themeId: true, isRemoved: true } });
  const mapping: Record<string, string> = {};
  for (const it of items) if (MOVE[it.name]) mapping[it.id] = catByName.get(MOVE[it.name]) ?? '';
  const plan = planReassignment(items.filter((i) => MOVE[i.name]), mapping, cats);
  const missing = Object.keys(MOVE).filter((n) => !items.some((i) => i.name === n));
  const hide = items.filter((i) => HIDE.includes(i.name) && !i.isRemoved);
  console.log(`이동 ${plan.moves.length}, 그대로 ${plan.unchanged.length}, 미매핑 ${plan.unmapped.length}, 숨김 ${hide.length}, DB 에 없는 문서 ${missing.length}`);
  if (plan.unmapped.length || missing.length) throw new Error(`중단: 미매핑 ${plan.unmapped.join(',')} / 없음 ${missing.join(',')}`);
  if (dry) return;
  for (const m of plan.moves) await prisma.item.update({ where: { id: m.itemId }, data: { themeId: m.to } });
  await prisma.item.updateMany({ where: { id: { in: hide.map((h) => h.id) } }, data: { isRemoved: true } });
  console.log('완료');
}

main()
  .catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); })
  .finally(() => prisma.$disconnect());
