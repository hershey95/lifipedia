import Link from 'next/link';
import type { Metadata } from 'next';
import { unstable_cache } from 'next/cache';
import { loadProtectedItems } from '@/lib/protection-service';
import { PROTECTION_RULES as R, protectionLabel, reasonText } from '@/lib/protection';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: '보호 중인 문서',
  description: '규칙으로 계산한 반보호·확장 보호 문서 목록',
};

const cached = unstable_cache(() => loadProtectedItems(), ['protected-items'], { revalidate: 60 });

export default async function ProtectedPage() {
  const docs = await cached();
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold text-fg">보호 중인 문서</h1>
        <p className="mt-1 text-sm text-fg-muted">
          운영자가 정하지 않고 규칙으로 계산합니다(1분마다 갱신, 문서 화면은 바로 반영). 최근 {R.EDIT_WAR_WINDOW_HOURS}시간
          되돌리기 {R.EDIT_WAR_SEMI_REVERTS}회 이상, 가격대 1위, 서로 다른 {R.OPEN_REPORTERS_SEMI}명 이상의 신고 중 하나면
          반보호이고, 되돌리기 {R.EDIT_WAR_EXTENDED_REVERTS}회 이상이면 확장 보호입니다. 조건이 사라지면 자동으로 풀립니다.{' '}
          <Link href="/how-ranking-works#protection">보호 규칙</Link>
        </p>
      </header>
      {docs.length === 0 ? (
        <p className="text-sm text-fg-muted">지금 보호 중인 문서가 없습니다.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border" tabIndex={0} role="region" aria-label="보호 중인 문서 표">
          <table className="w-full text-left text-sm">
            <thead className="bg-bg-subtle text-fg-muted">
              <tr>
                <th scope="col" className="p-3 font-medium">문서</th>
                <th scope="col" className="p-3 font-medium">분류 갤러리</th>
                <th scope="col" className="p-3 font-medium">단계</th>
                <th scope="col" className="p-3 font-medium">사유</th>
              </tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.href} className="border-t border-border">
                  <td className="p-3"><Link href={d.href} className="font-semibold">{d.name}</Link></td>
                  <td className="p-3 text-fg-muted">{d.gallery}</td>
                  <td className="p-3">{protectionLabel(d.level)}</td>
                  <td className="p-3 text-fg-muted">{d.reasons.map((r) => reasonText(r, d.signals)).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
