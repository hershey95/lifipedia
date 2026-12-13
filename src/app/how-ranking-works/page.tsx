import Link from 'next/link';
import type { Metadata } from 'next';
import { RANKING_CONSTANTS } from '@/lib/ranking';
import { PROTECTION_RULES } from '@/lib/protection';
import { ABUSE_LIMITS } from '@/lib/abuse';
import { BADGE_THRESHOLDS } from '@/lib/trust';
import { POPULARITY_RULES } from '@/lib/popularity';
import { MONTHLY_POPULAR_RULES } from '@/lib/situation';
import { BLOCKED_DOMAINS,MASS_DELETE_MIN_BODY, MASS_DELETE_RATIO, PRICE_SWING_RATIO } from '@/lib/edit-filter';
import { THEME_LIFECYCLE, promotionThreshold } from '@/lib/theme-lifecycle';

export const metadata: Metadata = {
  title: '순위는 어떻게 정해지나요',
  description: 'Lifipedia 의 랭킹 산정식과 어뷰징 방지 기준을 전부 공개합니다. 운영자는 순위에 개입하지 않습니다.',
};

export default function HowRankingWorksPage() {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold">순위는 어떻게 정해지나요</h1>
        <p className="mt-3 text-fg">
          Lifipedia 에는 &lsquo;편집장&rsquo;이 없습니다. 운영자는 어떤 제품에도 가점을 줄 수 없고,
          Top 1을 지정하는 버튼도 존재하지 않습니다. 순위는 아래 공개된 식에 유저 활동을 넣어 나온 결과일 뿐입니다.
        </p>
      </header>

      <Section title="1. 점수 계산식">
        <pre className="overflow-x-auto rounded-lg bg-bg-subtle p-4 text-sm leading-6">
{`점수 = Wilson하한(유효찬성, 유효전체) × log10(1 + 유효전체) × 100

유효찬성 = Σ (추천표의 가중치 × 시간감쇠)
유효비추천 = Σ (비추천표의 가중치 × 시간감쇠)
유효전체 = 유효찬성 + 유효비추천
시간감쇠 = 0.5 ^ (표의 나이(일) / ${RANKING_CONSTANTS.VOTE_HALF_LIFE_DAYS})`}
        </pre>
      </Section>

      <Section title="2. 왜 이렇게 계산하나요">
        <dl className="flex flex-col gap-4">
          <Item term="시간 감쇠 — 오래된 표는 가벼워집니다">
            표는 {RANKING_CONSTANTS.VOTE_HALF_LIFE_DAYS}일마다 영향력이 절반이 됩니다. 3년 전에 1위였던 제품이
            신제품을 영원히 막아서는 일을 방지하고, 순위가 지금의 트렌드를 반영하게 합니다.
          </Item>
          <Item term="Wilson 하한 — 표가 적으면 보수적으로">
            추천 3개짜리 만장일치(100%)가 추천 300개짜리 90% 지지를 이기면 안 됩니다. Wilson 신뢰구간의
            하한을 쓰면 표본이 작을수록 점수가 자동으로 깎여, 표가 쌓여야만 제 실력이 드러납니다.
          </Item>
          <Item term="참여 보정 — 많은 사람이 지지할수록">
            유효 표수에 로그를 취해 곱합니다. 참여가 많을수록 유리하되, 로그라서 표 수만으로 무한히
            치고 올라가지는 못합니다.
          </Item>
          <Item term="최소 참여 인원 — 아니면 '미정'">
            참여자가 {RANKING_CONSTANTS.MIN_DISTINCT_VOTERS}명 미만인 가격대의 Top 1은 확정하지 않고
            &lsquo;미정&rsquo;으로 둡니다. 소수의 표로 1위가 결정되는 것보다 비워두는 편이 정직합니다.
          </Item>
          <Item term="동점 처리">
            점수가 같으면 참여 인원이 많은 쪽, 그다음 먼저 등록된 쪽이 앞섭니다. 완전히 같으면
            내부 ID 순으로 정렬해 누가 다시 계산해도 같은 결과가 나오게 합니다.
          </Item>
        </dl>
      </Section>

      <Section title="3. 한 표의 무게 — 유저 신뢰도">
        <p className="text-fg">
          모든 표가 똑같지는 않습니다. 기여 이력이 쌓인 유저의 표는 조금 더 무겁습니다.
          단, 가중치는 <strong>투표한 그 순간에 고정</strong>되므로 나중에 신뢰도가 바뀌어도
          과거 순위는 그대로 재현됩니다.
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-bg-subtle p-4 text-sm leading-6">
{`신뢰도 = min(1 + log10(1 + 기여수), ${RANKING_CONSTANTS.MAX_VOTE_WEIGHT})
가입 ${RANKING_CONSTANTS.NEW_ACCOUNT_DAYS}일 미만 계정의 표 = 신뢰도 × ${RANKING_CONSTANTS.NEW_ACCOUNT_MULTIPLIER}`}
        </pre>
        <p className="mt-3 text-sm text-fg-muted">
          가중치 상한이 {RANKING_CONSTANTS.MAX_VOTE_WEIGHT}인 이유는, 고신뢰 유저 몇 명이 다수의 의견을
          뒤집지 못하게 하기 위해서입니다. 신뢰도는 오직 기여로만 오르며 운영자가 손댈 수 없습니다.
        </p>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-fg-subtle">
              <th className="py-1 font-medium">뱃지</th>
              <th className="py-1 font-medium">필요 기여 수</th>
            </tr>
          </thead>
          <tbody>
            {[...BADGE_THRESHOLDS].reverse().map((badge) => (
              <tr key={badge.level} className="border-b border-border">
                <td className="py-1">{badge.level}</td>
                <td className="py-1 tabular-nums">{badge.minContributions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="4. 어뷰징 방지">
        <ul className="flex list-disc flex-col gap-2 pl-5 text-fg">
          <li>한 유저는 한 문서에 한 표만 가집니다. 같은 버튼을 다시 누르면 투표가 취소됩니다.</li>
          <li>시간당 투표 {ABUSE_LIMITS.VOTES_PER_HOUR}회, 편집 {ABUSE_LIMITS.EDITS_PER_HOUR}회, 하루 상황 갤러리 제안{ABUSE_LIMITS.THEME_PROPOSALS_PER_DAY}회로 제한합니다.</li>
          <li>
            가입 {RANKING_CONSTANTS.NEW_ACCOUNT_DAYS}일 미만 계정의 표는 {RANKING_CONSTANTS.NEW_ACCOUNT_MULTIPLIER}배로 축소됩니다.
            계정을 대량 생성해도 순위를 흔들 수 없습니다.
          </li>
          <li>
            {ABUSE_LIMITS.BURST_WINDOW_MINUTES}분 내 {ABUSE_LIMITS.BURST_VOTE_THRESHOLD}회 이상 몰아서 투표하면 검토 큐에 기록됩니다.
            차단하지는 않습니다 — 오탐으로 정상 참여를 막지 않기 위해서입니다.
          </li>
          <li>운영자가 제재하는 대상은 &lsquo;규칙 위반&rsquo;뿐이며, 콘텐츠가 마음에 드는지 여부는 제재 사유가 될 수 없습니다.</li>
        </ul>
      </Section>

      <Section title="5. 상황 갤러리는 어떻게 정식이 되나요">
        <p className="text-fg">
          누구나 상황 갤러리를 제안할 수 있습니다. 팔로워가 <strong>{promotionThreshold()}명</strong>에 도달하는 순간
          운영자 승인 없이 자동으로 정식 상황 갤러리가 되고, 위키 작성과 순위 산정, 게시판 글쓰기가 열립니다.
          {THEME_LIFECYCLE.dormantAfterDays}일 동안 활동이 없으면 휴면 처리되어 읽기 전용이 됩니다.
        </p>
      </Section>

      <Section title="6. 순위는 언제 박제되나요">
        <p className="text-fg">
          매달 1일에 지난달 순위가, 매년 1월 1일에 지난해 순위가 스냅샷으로 저장됩니다. 스냅샷은
          <strong> 그 기간에 들어온 표만으로 </strong>다시 계산되므로, &lsquo;2024년의 1위&rsquo;와 &lsquo;지금의 1위&rsquo;는
          서로 독립적인 기록입니다. <Link href="/rankings">아카이브 보기</Link>
        </p>
      </Section>

      <Section title="7. 문서 보호" id="protection">
        <p className="text-fg">
          보호 단계는 저장하지 않고 매번 계산하며, 조건이 사라지면 자동으로 풀립니다. 보호는 편집과 되돌리기에만
          적용되고 투표·토론·신고는 막지 않습니다. 지금 보호 중인 문서는 <Link href="/protected">보호 중인 문서</Link>에서
          볼 수 있습니다.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-fg">
          <li>
            <strong>반보호</strong>: 최근 {PROTECTION_RULES.EDIT_WAR_WINDOW_HOURS}시간 되돌리기{' '}
            {PROTECTION_RULES.EDIT_WAR_SEMI_REVERTS}회 이상, 가격대 1위 문서, 또는 서로 다른{' '}
            {PROTECTION_RULES.OPEN_REPORTERS_SEMI}명(계정 {PROTECTION_RULES.SEMI_MIN_ACCOUNT_DAYS}일 이상)의 미처리 신고.
            계정 {PROTECTION_RULES.SEMI_MIN_ACCOUNT_DAYS}일·기여 {PROTECTION_RULES.SEMI_MIN_CONTRIBUTIONS}건 이상이면 편집할 수 있습니다.
          </li>
          <li>
            <strong>확장 보호</strong>: 같은 기간 되돌리기 {PROTECTION_RULES.EDIT_WAR_EXTENDED_REVERTS}회 이상.
            계정 {PROTECTION_RULES.EXTENDED_MIN_ACCOUNT_DAYS}일·기여 {PROTECTION_RULES.EXTENDED_MIN_CONTRIBUTIONS}건 이상이면 편집할 수 있습니다.
          </li>
        </ul>
      </Section>

      <Section title="인기 (상황 갤러리 안의 분류 정렬)" id="popularity">
        <p className="text-fg">
          인기는 점수와 별개입니다. 문서 순위에는 들어가지 않습니다(ADR 0001). 상황 갤러리의 분류 카드를 정렬하는 데만 씁니다.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-fg">
          <li>최근 {POPULARITY_RULES.WINDOW_DAYS}일 안의 활동만 셉니다.</li>
          <li>가중 투표 합 + 편집 1건당 {POPULARITY_RULES.EDIT_WEIGHT}점 + 댓글 1건당 {POPULARITY_RULES.COMMENT_WEIGHT}점.</li>
          <li>추천과 비추천 모두 활동으로 셉니다.</li>
          <li>
            조회는 1회당 {POPULARITY_RULES.VIEW_WEIGHT}점이며, 조회 지표가 {POPULARITY_RULES.VIEW_MIN_TRACKED_DAYS}일 이상 쌓인 뒤부터 반영합니다.
          </li>
          <li>동점은 팔로워 수로 가릅니다. 운영자 가점은 없습니다.</li>
        </ul>
      </Section>

      <Section title="이번 달 인기 문서 (중·대분류)" id="monthly-popular">
        <p className="text-fg-muted">
          순위가 아니며 문서 점수를 바꾸지 않습니다. 위의 &lsquo;인기&rsquo;와도 다른 지표입니다.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-fg-muted">
          <li>
            티어마다 하위 소분류 문서 가운데, 최근 {MONTHLY_POPULAR_RULES.WINDOW_DAYS}일 안에 처음 던진 표의 가중 (추천 −
            비추천) 합이 가장 큰 문서 1개를 보여 줍니다.
          </li>
          <li>합이 0 이하인 티어는 비웁니다. 합이 같으면 점수가 높은 문서가 앞섭니다.</li>
          <li>조회수는 넣지 않습니다. 함께 적는 순위는 그 소분류 안의 현재 순위입니다.</li>
        </ul>
      </Section>

      <Section title="편집 필터" id="edit-filter">
        <p className="text-fg-muted">편집 필터는 저장하려는 내용만 보고 계산하며, 걸린 기록을 따로 저장하지 않습니다.</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-fg-muted">
          <li>
            <strong>차단</strong>: 아래 단축 URL 을 구매 링크·문서 본문에 새로 넣거나, 게시판 글·댓글·토론에 쓰면 저장하지 않습니다.
            그런 주소가 되살아나는 되돌리기도 막습니다.
          </li>
          <li>
            <strong>확인</strong>: 가격이 {PRICE_SWING_RATIO * 100}% 넘게 바뀌거나 지워질 때, 본문({MASS_DELETE_MIN_BODY}자 이상)이{' '}
            {MASS_DELETE_RATIO * 100}% 넘게 줄 때는 한 번 더 확인합니다. 되돌리기에는 적용하지 않습니다.
          </li>
          <li>
            <strong>안내</strong>: 가격을 바꾸면서 새 출처 URL 을 붙이지 않으면 저장한 뒤 알려 드립니다.
          </li>
        </ul>
        <p className="mt-3 text-sm text-fg-muted [overflow-wrap:anywhere]">차단하는 도메인(하위 도메인 포함): {BLOCKED_DOMAINS.join(', ')}</p>
      </Section>

      <p className="rounded-xl bg-accent/5 p-4 text-sm text-fg">
        이 문서에 적힌 상수는 실제 코드(<code>src/lib/ranking.ts</code>)에서 직접 읽어와 표시됩니다.
        문서와 구현이 어긋날 수 없습니다.
      </p>
    </article>
  );
}

function Section({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="mb-3 border-b border-border pb-2 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Item({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-semibold">{term}</dt>
      <dd className="mt-1 text-fg">{children}</dd>
    </div>
  );
}
