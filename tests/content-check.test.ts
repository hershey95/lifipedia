import { describe, expect, it } from 'vitest';
import { checkContent } from '@/lib/content-check';

const GAL = ['캠핑·차박 갤러리', '주방 & 미식 갤러리'];
const item = (over: Record<string, unknown> = {}) => ({
  name: '브랜드A 모델1',
  tier: 'BUDGET',
  priceKrw: 10000,
  specSummary: null,
  description: '가'.repeat(250),
  recommendReason: null,
  sources: [
    { title: 'a', url: 'https://shop.example/product/1', accessedAt: '2026-10-09' },
    { title: 'b', url: 'https://maker.example/p/1', accessedAt: '2026-10-09' },
  ],
  purchaseLinks: [{ label: 'x', url: 'https://shop.example/product/1' }],
  ...over,
});
const run = (items: unknown[], gallery = '캠핑·차박 갤러리') => checkContent({ gallery, items }, GAL);
const errors = (items: unknown[]) => run(items).filter((i) => i.level === 'error').map((i) => i.msg);

describe('checkContent', () => {
  it('정상 아이템은 오류가 없다', () => {
    expect(errors([item()])).toEqual([]);
  });

  it('교차링크는 분류 이름도 허용하지만, 파일의 gallery 는 상황 갤러리만 허용(안티 12-11 G1)', () => {
    const doc = (gallery: string) => ({ gallery, items: [item({ description: '[[초소형 충전식 LED 랜턴]] ' + '가'.repeat(250) })] });
    const errs = (gallery: string, links?: string[]) =>
      checkContent(doc(gallery), GAL, links).filter((i) => i.level === 'error').map((i) => i.msg).join();
    expect(errs('캠핑·차박 갤러리')).toContain('교차링크');
    expect(errs('캠핑·차박 갤러리', [...GAL, '초소형 충전식 LED 랜턴'])).toBe('');
    expect(errs('초소형 충전식 LED 랜턴', [...GAL, '초소형 충전식 LED 랜턴'])).toContain('알 수 없는 갤러리');
  });

  describe('구매 판단형 문서 문체(2026-12-10)', () => {
    const warns = (over: Record<string, unknown>) =>
      run([item(over)]).filter((i) => i.level === 'warn').map((i) => i.msg).join('\n');

    it('소제목에 가격 숫자를 박으면 경고(가격이 바뀌면 본문이 어긋난다)', () => {
      expect(warns({ description: '## 237만 원을 쓰는 이유\n' + '가'.repeat(250) })).toContain('소제목에 가격');
      expect(warns({ description: '## 99,000원 대 랜턴\n' + '가'.repeat(250) })).toContain('소제목에 가격');
      expect(warns({ description: '## 이 제품을 고르는 이유\n' + '가'.repeat(250) })).not.toContain('소제목에 가격');
    });

    it('추천 이유가 검증 기록 말투면 경고', () => {
      expect(warns({ recommendReason: '공식 사양과 가격이 확인되는 텐트입니다.' })).toContain('추천 이유');
      expect(warns({ recommendReason: '눈이 많이 오는 겨울 산행을 자주 가는 분께 맞습니다.' })).not.toContain('추천 이유');
    });

    it('고가 제품을 "오버스펙·과한 사양"으로 깎아내리면 경고', () => {
      expect(warns({ description: '여름 캠핑에는 오버스펙입니다.\n' + '가'.repeat(250) })).toContain('오버스펙');
      expect(warns({ recommendReason: '대부분에게 과한 사양입니다.' })).toContain('오버스펙');
    });

    it('본문의 "공식 페이지는 ~라고 설명합니다" 반복은 경고', () => {
      expect(warns({ description: '공식 페이지는 적설 하중을 잘 견딘다고 설명합니다.\n' + '가'.repeat(250) })).toContain('공식 페이지는');
      expect(warns({ description: '공식 페이지가 무게를 안내합니다.\n' + '가'.repeat(250) })).toContain('공식 페이지는');
      expect(warns({ description: '공식몰은 방수 등급을 표기합니다.\n' + '가'.repeat(250) })).toContain('공식 페이지는');
    });

    it('KC 미인증·직구 제품은 경고(가스·전기·배터리 안전 인증, 2026-12-13)', () => {
      const pad = '가'.repeat(250);
      expect(warns({ name: '강염 버너', description: '- KC 미인증 직구 제품이라 주의\n' + pad })).toContain('KC');
      expect(warns({ name: '강염 버너', description: '- KC 인증 국내 정식 유통\n' + pad })).not.toContain('KC 미인증');
      // 인증 대상이 아닌 제품(테이블 등)의 해외직구 가격 기준은 경고하지 않는다
      expect(warns({ name: '롤 테이블', description: pad + '\n가격 기준: 해외직구 기준' })).not.toContain('KC 미인증');
    });
    it('가스·연소 기구에 밀폐 공간·일산화탄소 경고가 없으면 경고(2026-12-13 해바라기 버너)', () => {
      const pad = '가'.repeat(250);
      expect(warns({ name: '강염 버너', specSummary: '8,500kcal/h', description: '## 안전·관리\n- 화기 주의\n' + pad })).toContain('일산화탄소');
      expect(warns({ name: '강염 버너', description: '## 안전·관리\n- 텐트 안 사용 금지(일산화탄소 중독)\n' + pad })).not.toContain('일산화탄소');
      expect(warns({ name: '폴딩 체어', description: pad })).not.toContain('일산화탄소');
    });
    it('본문·요약에 영어 시간 단위(35 hours, 50H)가 있으면 경고, 인용문은 제외(2026-12-13)', () => {
      const pad = '가'.repeat(250);
      expect(warns({ description: '- 최대 35 hours 재생\n' + pad })).toContain('영어 단위');
      expect(warns({ specSummary: 'ANC 켜짐 50H' })).toContain('영어 단위');
      expect(warns({ description: '- 최대 35시간 재생\n' + pad })).not.toContain('영어 단위');
    });

    it('본문 문단에 가격 숫자가 있으면 경고, 가격 기준 줄과 출처란은 제외(2026-12-10 안티 프로브)', () => {
      const pad = '가'.repeat(250);
      expect(warns({ description: '## 이 제품을 고르는 이유\n- 판매가는 10,000원입니다.\n' + pad })).toContain('본문에 가격');
      expect(warns({ description: '## 대안\n- 3만 원대 제품도 있습니다.\n' + pad })).toContain('본문에 가격');
      expect(
        warns({ description: `## 이 제품을 고르는 이유\n${pad}\n\n## 출처\n- [1] 공식몰 69,000원 페이지\n\n가격 기준: 공식몰 62,000원, 2026-12-10 확인` }),
      ).not.toContain('본문에 가격');
    });
  });

  it('출처가 2개 미만이면 오류', () => {
    expect(errors([item({ sources: [item().sources[0]] })]).join()).toContain('출처가 1개');
  });

  it('브랜드/카테고리 목록 URL 은 출처·구매링크 모두 오류', () => {
    const bad = errors([
      item({
        sources: [
          { title: 'a', url: 'https://www.kolonmall.com/Brands/coleman', accessedAt: '2026-10-09' },
          { title: 'b', url: 'https://www.kolonmall.com/Category/List/133021000540', accessedAt: '2026-10-09' },
        ],
        purchaseLinks: [{ label: 'x', url: 'https://www.costco.co.kr/Kovea/c/Kovea' }],
      }),
    ]);
    expect(bad.filter((m) => m.includes('목록/브랜드 페이지'))).toHaveLength(3);
  });

  it('서로 다른 제품이 같은 구매링크를 쓰면 오류', () => {
    const link = [{ label: 'x', url: 'https://shop.example/product/9' }];
    const bad = errors([item({ name: '가 모델', purchaseLinks: link }), item({ name: '나 모델', purchaseLinks: link })]);
    expect(bad.join()).toContain('같은 구매링크');
  });

  it('구매링크가 다른 제품의 출처로 쓰이면 경고', () => {
    const other = item({ name: '나 모델', purchaseLinks: [{ label: 'x', url: 'https://shop.example/product/2' }] });
    const warn = run([item(), { ...other, sources: [...other.sources.slice(1), { title: 'c', url: 'https://shop.example/product/1', accessedAt: '2026-10-09' }] }]);
    expect(warn.some((i) => i.level === 'warn' && i.msg.includes('같은 URL'))).toBe(true);
  });

  it('광고 문구·잘못된 교차링크·확인일 누락·잘못된 가격을 잡는다', () => {
    const bad = errors([
      item({
        description: '가'.repeat(250) + ' 최고의 선택 [[없는 갤러리]]',
        priceKrw: -5,
        sources: [
          { title: 'a', url: 'https://a.example/p/1', accessedAt: '어제' },
          { title: 'b', url: 'https://b.example/p/1', accessedAt: '2026-10-09' },
        ],
      }),
    ]).join('|');
    expect(bad).toContain('광고성');
    expect(bad).toContain('[[없는 갤러리]]');
    expect(bad).toContain('priceKrw');
    expect(bad).toContain('확인일');
  });

  it('브랜드 쏠림과 빈 티어는 경고, 알 수 없는 갤러리는 오류', () => {
    const many = ['A', 'B', 'C', 'D'].map((n, i) =>
      item({ name: `콜맨 ${n}`, purchaseLinks: [{ label: 'x', url: `https://shop.example/product/${i + 10}` }] }),
    );
    expect(run(many).filter((i) => i.level === 'warn').map((i) => i.msg).join()).toContain('브랜드 쏠림');
    expect(run([item()], '없는 갤러리').some((i) => i.level === 'error')).toBe(true);
  });

  it('본문 "40시간" 은 영문 인용 "40H"·"40 hours" 로 뒷받침된다(단위 정규화, 2026-12-13 안티 제안)', () => {
    const w = (quote: string) =>
      run([item({ description: '- 최대 40시간 재생\n' + '가'.repeat(250), evidence: [{ claim: '배터리 사양 표기', source: 1, quote }] })])
        .filter((i) => i.level === 'warn').map((i) => i.msg).join();
    expect(w('Playtime: up to 40H with ANC off')).not.toContain('인용문에 없');
    expect(w('Playtime: up to 40 hours with ANC off')).not.toContain('인용문에 없');
    expect(w('Playtime: up to 30 hours with ANC off')).toContain('인용문에 없');
  });

  it('evidence 는 선택이지만 있으면 형식과 출처 번호를 검사한다', () => {
    expect(errors([item({ evidence: [{ claim: '무게 0.89kg', source: 1, quote: '결합 무게 0.89kg' }] })])).toEqual([]);
    const bad = errors([item({ evidence: [{ claim: '', source: 3, quote: '' }] })]).join('|');
    expect(bad).toContain('claim 과 quote');
    expect(bad).toContain('출처 번호');
    expect(errors([item({ evidence: 'x' })]).join()).toContain('배열');
    expect(errors([item({ evidence: [{ claim: '무게', source: 1, quote: '2.0' }] })]).join()).toContain('12자');
  });

  it('claim 수치가 quote 에 없으면 오류, 설명 수치가 evidence 에 없으면 경고', () => {
    const base = { sources: item().sources, description: '가'.repeat(250) + ' 총중량 363g 입니다.' };
    const bad = errors([item({ ...base, evidence: [{ claim: '총중량 363g', source: 1, quote: 'Spark Ultralight Down Sleeping Bag Title' }] })]).join();
    expect(bad).toContain('363g');
    const ok = run([item({ ...base, evidence: [{ claim: '총중량 363g', source: 1, quote: 'Total weight: 363g (12.8 oz)' }] })]);
    expect(ok.filter((i) => i.level !== 'warn' || i.msg.includes('수치'))).toEqual([]);
    const warn = run([item({ ...base, evidence: [{ claim: '제품명 확인', source: 1, quote: 'Spark Ultralight Down Sleeping Bag Title' }] })]);
    expect(warn.some((i) => i.level === 'warn' && i.msg.includes('363g'))).toBe(true);
  });

  it('가격 순서와 어긋난 티어는 오류', () => {
    const mk = (name: string, tier: string, priceKrw: number, n: number) =>
      item({ name, tier, priceKrw, purchaseLinks: [{ label: 'x', url: `https://shop.example/product/${n}` }] });
    expect(errors([mk('싼데 중가', 'MID', 62000, 1), mk('비싼데 저가', 'BUDGET', 193200, 2)]).join()).toContain('티어 역전');
    expect(errors([mk('저가', 'BUDGET', 62000, 3), mk('중가', 'MID', 193200, 4), mk('고가', 'PREMIUM', 413100, 5)]).join()).not.toContain('티어 역전');
  });

  it('"약" 접두로 수치 근거 검사를 우회할 수 없다 (실제 환산만 면제)', () => {
    const d = { description: '가'.repeat(250) + ' 총중량 약 363g 입니다.', sources: item().sources };
    const w = (quote: string) => run([item({ ...d, evidence: [{ claim: '무게', source: 1, quote }] })]).filter((i) => i.level === 'warn' && i.msg.includes('363g'));
    expect(w('Spark Ultralight Down Sleeping Bag Title')).toHaveLength(1);
    expect(w('Packed weight: 12.8 oz total')).toHaveLength(0);
  });

  it('한글 단위(루멘)와 IP 등급도 근거가 필요하다', () => {
    const d = { description: '가'.repeat(250) + ' 최대 밝기 800루멘, IP54 방진방수를 지원합니다.', sources: item().sources };
    const msg = run([item({ ...d, evidence: [{ claim: '제품명', source: 1, quote: 'Claymore 3Face mini lantern page' }] })])
      .filter((i) => i.level === 'warn').map((i) => i.msg).join();
    expect(msg).toContain('800lm'); // 루멘·lm 은 같은 단위로 정규화해 보고
    expect(msg).toContain('ip54');
    const ok = run([item({ ...d, evidence: [{ claim: '밝기', source: 1, quote: '최대 밝기 800루멘 / IP54 방진방수 지원' }] })]);
    expect(ok.filter((i) => i.level === 'warn' && i.msg.includes('수치'))).toEqual([]);
  });

  it('가격 근거는 인용문에 "원" 없이 같은 금액 숫자가 있어도 인정한다', () => {
    const d = { description: '가'.repeat(250) + ' 가격 기준: 다나와 최저가(193,200원).', sources: item().sources };
    const w = (quote: string) => run([item({ ...d, evidence: [{ claim: '다나와 최저가 193,200원', source: 1, quote }] })]).filter((i) => i.msg.includes('193200'));
    expect(w('써머레스트 네오에어 : 다나와 가격비교 (193,200+무료배송)')).toHaveLength(0);
    expect(w('써머레스트 네오에어 : 다나와 가격비교 (293,200+무료배송)').length).toBeGreaterThan(0);
  });

  describe('분류 시드 분기', () => {
    const seed = (over: Record<string, unknown> = {}) => ({
      categories: [{ slug: 'camp', name: '캠핑', parent: null }, { slug: 'tent', name: '텐트', parent: 'camp' }],
      situations: [{ slug: 'trip', name: '여행', categories: ['tent'] }],
      ...over,
    });
    it('올바른 시드는 오류가 없다', () => {
      expect(checkContent(seed(), GAL)).toEqual([]);
    });
    it('없는 부모는 오류 1건이고 slug 가 문장에 있다', () => {
      const r = checkContent(seed({ categories: [{ slug: 'tent', name: '텐트', parent: 'nope' }], situations: [] }), GAL);
      expect(r).toHaveLength(1);
      expect(r[0].msg).toContain('nope');
    });
    it('categories 만 있으면 갤러리 파일 검사를 탄다', () => {
      expect(checkContent({ categories: [] }, GAL)[0].msg).toContain('gallery 와 items');
    });
  });
});
