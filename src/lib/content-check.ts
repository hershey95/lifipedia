/**
 * content/*.json 결정적 검사. 토큰 없이 잡을 수 있는 오류(출처 부족, 목록 페이지 URL,
 * 제품 간 URL 공유, 광고 문구, 잘못된 교차링크)만 본다. 가격·스펙의 사실 여부는 못 본다.
 */
import { parseTaxonomySeed } from './situation';
import { slugify } from './slug';
import { TIERS } from './tier';

export type Issue = { level: 'error' | 'warn'; item?: string; msg: string };

const BANNED = ['최고', '1위', '압도', '완벽', '강력 추천', '필수템', '대박'];
/** 상품 상세가 아닌 브랜드/카테고리/목록/검색 페이지 */
const LIST_URL = /\/(brands|category|categories|list|search)(\/|\?|$)|\/c\/[^/]+\/?$/i;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- 외부 JSON 을 느슨하게 읽는 검사기
type Json = Record<string, any>;

function normUrl(raw: unknown): string | null {
  try {
    const u = new URL(String(raw));
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
    u.hash = '';
    return u.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}

/** 무게·치수·원단·용량 같은 물리 수치를 뽑는다 (예: "363g", "10d", "2.4oz"). "약" 접두는 기록만 한다. */
const FIG = /(약\s?)?(\d[\d,]*\.?\d*)(?:\s?(kg|g|oz|lb|cm|mm|wh|mah|lm|°c|°f|시간|hours?|hrs?|h|루멘|인치|그램|d|l|w|v)(?![a-z])|(원))/gi; // 가격 '원' 은 숫자에 붙은 경우만(예: '1200 원단' 제외)
const IP_RATING = /\bIP\s?(\d{2})\b/gi; // 방진방수 등급도 근거가 필요한 수치다
// 한국어 본문과 영문 인용을 같은 단위로 비교한다
const UNIT_ALIAS: Record<string, string> = { hour: '시간', hours: '시간', hr: '시간', hrs: '시간', h: '시간', 루멘: 'lm', 그램: 'g' };
const unitOf = (raw: string) => UNIT_ALIAS[raw.toLowerCase()] ?? raw.toLowerCase();
const figureList = (text: string) => [
  ...[...text.matchAll(FIG)].map((m) => ({ approx: !!m[1], unit: unitOf(m[3] ?? m[4]), key: `${m[2].replace(/,/g, '')}${unitOf(m[3] ?? m[4])}` })),
  ...[...text.matchAll(IP_RATING)].map((m) => ({ approx: false, unit: 'ip', key: `ip${m[1]}` })),
];
/** "약 N" 은 실제 단위 환산(oz·lb→g·kg, °F→°C)일 때만 면제한다. 근거 인용에 그 환산 원본 단위가 있어야 한다. */
const CONVERTS_FROM: Record<string, string[]> = { g: ['oz', 'lb'], kg: ['oz', 'lb'], '°c': ['°f'] };
/** text 의 물리 수치 중 quoteText 로 뒷받침되지 않는 것 */
function unsupported(text: string, quoteText: string): string[] {
  const q = figureList(quoteText);
  const keys = new Set(q.map((f) => f.key));
  const units = new Set(q.map((f) => f.unit));
  const digits = quoteText.replace(/,/g, '');
  // 가격은 인용문에 "원" 없이 숫자만 있어도(예: "(193,200+무료배송)") 같은 금액이면 근거로 본다
  const priceShown = (f: { unit: string; key: string }) => f.unit === '원' && new RegExp(`(?<!\\d)${f.key.slice(0, -1)}(?!\\d)`).test(digits);
  const miss = figureList(text).filter((f) => !keys.has(f.key) && !priceShown(f) && !(f.approx && (CONVERTS_FROM[f.unit] ?? []).some((u) => units.has(u))));
  return [...new Set(miss.map((f) => f.key))];
}

/** linkTargets: [[교차링크]] 로 쓸 수 있는 이름(상황 갤러리 + 분류). 생략하면 galleries. */
export function checkContent(data: unknown, galleries: string[], linkTargets: string[] = galleries): Issue[] {
  const issues: Issue[] = [];
  const add = (level: Issue['level'], msg: string, item?: string) => issues.push({ level, msg, item });
  const d = data as Json;

  // 분류 시드(content/taxonomy.json)는 categories·situations 를 둘 다 가질 때만 시드로 본다
  if (d && Array.isArray(d.categories) && Array.isArray(d.situations)) {
    return parseTaxonomySeed(d).errors.map((msg) => ({ level: 'error' as const, msg }));
  }
  if (!d || typeof d !== 'object' || !Array.isArray(d.items)) {
    return [{ level: 'error', msg: '최상위에 gallery 와 items 배열이 필요합니다' }];
  }
  if (!galleries.includes(d.gallery)) add('error', `알 수 없는 갤러리: ${JSON.stringify(d.gallery)}`);

  const slugs = new Set<string>();
  const urlUsers = new Map<string, Set<string>>(); // url -> 사용한 아이템
  const buyUsers = new Map<string, Set<string>>(); // purchaseLinks 전용

  for (const it of d.items as Json[]) {
    const name = typeof it.name === 'string' ? it.name.trim() : '';
    const tag = name || '(이름 없음)';
    if (!name) add('error', 'name 이 비어 있습니다', tag);
    else if (slugs.has(slugify(name))) add('error', '파일 안에 같은 이름의 아이템이 중복됩니다', tag);
    else slugs.add(slugify(name));

    if (!TIERS.includes(it.tier)) add('error', `tier 는 ${TIERS.join('/')} 중 하나여야 합니다`, tag);
    if (it.priceKrw !== null && !(Number.isInteger(it.priceKrw) && it.priceKrw > 0)) {
      add('error', 'priceKrw 는 양의 정수 또는 null 이어야 합니다', tag);
    }

    const text = `${it.description ?? ''}\n${it.recommendReason ?? ''}`;
    if (typeof it.description !== 'string' || it.description.length < 200) add('warn', 'description 이 200자 미만입니다', tag);
    const hit = BANNED.filter((w) => text.includes(w));
    if (hit.length) add('error', `광고성·근거 없는 표현: ${hit.join(', ')}`, tag);

    // 구매 판단형 문서 문체(2026-12-10, CONTENT_RESEARCH_GUIDELINE §4)
    const desc = String(it.description ?? '');
    if (/^#{2,3}[^\n]*\d[\d,]*\s*(만\s*)?원/m.test(desc)) add('warn', '소제목에 가격 숫자가 있습니다. 가격은 priceKrw 와 가격 기준 줄에만 둡니다', tag);
    if (/확인되는|확인됩니다/.test(String(it.recommendReason ?? ''))) add('warn', '추천 이유가 검증 기록 말투입니다. 누구에게 맞는지 고르는 기준으로 씁니다', tag);
    if (/\d\s?(hours?|hrs?|H)\b/.test(`${text}\n${it.specSummary ?? ''}`)) add('warn', '영어 단위(hours·H)가 있습니다. "35시간"처럼 한국어 단위로 씁니다(인용문은 원문 그대로)', tag);
    const certTarget = /버너|스토브|가스|난로|화로|kcal|배터리|파워뱅크|mAh|Wh\b|충전|전기|히터|랜턴/i.test(`${name}\n${it.specSummary ?? ''}`);
    if (certTarget && /KC\s?(미인증|인증\s?없)|직구/.test(text)) add('warn', 'KC 미인증·직구 제품입니다. 가스·전기·배터리 제품은 국내 인증 제품만 추천합니다', tag);
    // 연소 기구는 밀폐 공간 일산화탄소 경고가 필수(2026-12-13). 이름·요약으로 판정한다.
    if (/버너|스토브|가스\s?렌지|난로|화로|kcal/i.test(`${name}\n${it.specSummary ?? ''}`) && !/일산화탄소/.test(desc)) {
      add('warn', '가스·연소 기구인데 "텐트·차량 등 밀폐 공간 사용 금지(일산화탄소)" 안내가 없습니다', tag);
    }
    if (/오버\s?스펙|과한 사양/.test(text)) add('warn', '"오버스펙·과한 사양" 표현이 있습니다. 고가 제품의 단점은 무게·부피·추가 구매품 같은 실제 트레이드오프로 씁니다', tag);
    // 소제목·"## 출처" 이후·"가격 기준" 줄을 뺀 본문
    const body = desc.split(/^##\s*출처/m)[0].split('\n').filter((l) => !/^(#|가격 기준)/.test(l.trim())).join('\n');
    if (/\d[\d,]*\s*(만\s*)?원/.test(body)) add('warn', '본문에 가격 숫자가 있습니다. 가격은 priceKrw 와 가격 기준 줄에만 둡니다', tag);
    if (/공식\s*(페이지|사이트|몰)(은|는|이|가)[^\n.]*(설명|소개|안내|표기)합니다/.test(desc)) add('warn', '본문에 "공식 페이지는 ~설명합니다"가 있습니다. 출처는 출처란에 두고 내용만 씁니다', tag);

    const links = [...String(it.description ?? '').matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1]);
    for (const l of links) if (!linkTargets.includes(l)) add('error', `존재하지 않는 교차링크 [[${l}]]`, tag);
    if (links.length > 2) add('warn', `교차링크가 ${links.length}개입니다 (0~2개 권장)`, tag);

    const sources: Json[] = Array.isArray(it.sources) ? it.sources : [];
    if (sources.length < 2) add('error', `출처가 ${sources.length}개입니다 (2개 이상 필요)`, tag);
    const track = (map: Map<string, Set<string>>, url: string) => map.set(url, (map.get(url) ?? new Set()).add(tag));
    for (const s of sources) {
      const u = normUrl(s?.url);
      if (!u) add('error', `출처 URL 이 올바르지 않습니다: ${s?.url}`, tag);
      else {
        if (LIST_URL.test(u)) add('error', `출처가 상품 상세가 아닌 목록/브랜드 페이지입니다: ${u}`, tag);
        track(urlUsers, u);
      }
      if (!DATE.test(String(s?.accessedAt))) add('error', `출처에 확인일(YYYY-MM-DD)이 없습니다: ${s?.url}`, tag);
    }
    // 선택 필드: 서술별 근거 인용문. 검증자가 "인용문이 실제 페이지에 있는가"만 대조하면 되게 한다.
    if (it.evidence !== undefined) {
      if (!Array.isArray(it.evidence)) add('error', 'evidence 는 배열이어야 합니다', tag);
      else {
        for (const e of it.evidence as Json[]) {
          const n = Number(e?.source);
          if (!String(e?.claim ?? '').trim() || !String(e?.quote ?? '').trim()) add('error', 'evidence 항목에는 claim 과 quote 가 모두 필요합니다', tag);
          else if (String(e.quote).trim().length < 12) add('error', `evidence.quote 는 원문의 문장·표 행 단위로 12자 이상 복사해야 합니다 ("${String(e.quote).trim()}")`, tag);
          if (!Number.isInteger(n) || n < 1 || n > sources.length) add('error', `evidence.source 는 1~${sources.length} 사이의 출처 번호여야 합니다`, tag);
        }
      }
    }
    // 수치 근거: claim 의 물리 수치는 같은 quote 에 있어야 하고, 설명의 물리 수치는 어느 quote 에든 있어야 한다.
    // "약 N" 은 oz→g 같은 실제 환산일 때만 면제된다(근거 인용에 원본 단위가 있어야 함).
    if (Array.isArray(it.evidence)) {
      const evs = it.evidence as Json[];
      for (const e of evs) {
        for (const f of unsupported(String(e?.claim ?? ''), String(e?.quote ?? ''))) {
          add('error', `evidence 의 claim 수치 ${f} 가 quote 에 없습니다 (claim: "${String(e?.claim).slice(0, 40)}")`, tag);
        }
      }
      const missing = unsupported(String(it.description ?? ''), evs.map((e) => String(e?.quote ?? '')).join('\n'));
      if (missing.length) add('warn', `설명의 수치가 evidence 인용문에 없습니다("약"은 oz→g 같은 실제 환산만 면제): ${missing.join(', ')}`, tag);
    }
    for (const p of Array.isArray(it.purchaseLinks) ? it.purchaseLinks : []) {
      const u = normUrl(p?.url);
      if (!u) add('error', `purchaseLinks URL 이 올바르지 않습니다: ${p?.url}`, tag);
      else {
        if (LIST_URL.test(u)) add('error', `구매링크가 상품 상세가 아닌 목록/브랜드 페이지입니다: ${u}`, tag);
        track(urlUsers, u);
        track(buyUsers, u);
      }
    }
  }

  for (const [u, who] of buyUsers) {
    if (who.size > 1) add('error', `서로 다른 제품이 같은 구매링크를 씁니다: ${u} ← ${[...who].join(' / ')}`);
  }
  for (const [u, who] of urlUsers) {
    if (who.size > 1 && (buyUsers.get(u)?.size ?? 0) <= 1) {
      add('warn', `여러 제품이 같은 URL 을 출처로 씁니다(제품이 맞는지 확인): ${u} ← ${[...who].join(' / ')}`);
    }
  }

  const items = d.items as Json[];
  const rank: Record<string, number> = { BUDGET: 0, MID: 1, PREMIUM: 2 };
  const priced = items.filter((it) => Number.isInteger(it.priceKrw) && it.priceKrw > 0 && it.tier in rank);
  for (const a of priced) {
    const higher = priced.find((b) => rank[b.tier] > rank[a.tier] && b.priceKrw < a.priceKrw);
    if (higher) {
      const w = (n: number) => `${n.toLocaleString('ko-KR')}원`;
      add('error', `티어 역전: ${a.tier} ${w(a.priceKrw)} 이(가) ${higher.tier} ${w(higher.priceKrw)}(${higher.name}) 보다 비쌉니다`, a.name);
    }
  }
  const brands = new Map<string, number>();
  for (const it of items) {
    const b = String(it.name ?? '').split(/\s+/)[0];
    if (b) brands.set(b, (brands.get(b) ?? 0) + 1);
  }
  const [topBrand, topN] = [...brands].sort((a, b) => b[1] - a[1])[0] ?? ['', 0];
  if (items.length >= 4 && topN / items.length > 0.5) add('warn', `브랜드 쏠림: ${topBrand} ${topN}/${items.length}`);
  for (const t of TIERS) if (!items.some((it) => it.tier === t)) add('warn', `${t} 티어 아이템이 없습니다`);

  return issues;
}
