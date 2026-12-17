/** 서버 조회가 끝나기 전 자리표시. 레이아웃(헤더·사이드바)은 그대로 두고 본문 자리만 채운다. */
export default function Loading() {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">불러오는 중</span>
      <div aria-hidden className="h-8 w-1/3 rounded bg-surface-raised motion-safe:animate-pulse" />
      <div aria-hidden className="card space-y-3">
        <div className="h-4 w-full rounded bg-surface-raised motion-safe:animate-pulse" />
        <div className="h-4 w-5/6 rounded bg-surface-raised motion-safe:animate-pulse" />
        <div className="h-4 w-2/3 rounded bg-surface-raised motion-safe:animate-pulse" />
      </div>
    </div>
  );
}
