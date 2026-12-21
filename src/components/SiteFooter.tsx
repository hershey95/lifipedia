// 서버 컴포넌트. 링크는 모두 <a> 다(푸터는 전체 새로고침이어도 되고, 렌더 테스트가 라우터에 묶이지 않는다).
const BY_SA = 'https://creativecommons.org/licenses/by-sa/4.0/deed.ko';
const BY = 'https://creativecommons.org/licenses/by/4.0/deed.ko';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border py-8 text-xs text-fg-subtle">
      <div className="wrap flex flex-col gap-2 sm:flex-row sm:justify-between">
        <p>Lifipedia — 비교하고 찾는 수고는 저희가 줄여드릴게요.</p>
        <nav className="flex flex-wrap gap-4">
          <a href="/how-ranking-works">순위 산정 방식</a>
          <a href="/themes/new">상황 갤러리 만들기</a>
          <a href="/moderation-log">공개 기록</a>
        </nav>
      </div>
      <div className="wrap mt-2">
        <p>
          문서 본문은{' '}
          <a href={BY_SA} rel="license" className="underline">
            CC BY-SA 4.0
          </a>
          , 데이터는{' '}
          <a href={BY} rel="license" className="underline">
            CC BY 4.0
          </a>{' '}
          으로 이용할 수 있습니다.
        </p>
      </div>
    </footer>
  );
}
