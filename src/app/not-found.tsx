import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="card mx-auto max-w-lg text-center">
      <h1 className="text-2xl font-extrabold">문서를 찾을 수 없습니다</h1>
      <p className="mt-2 text-sm text-fg-muted">
        주소가 바뀌었거나, 아직 아무도 작성하지 않은 문서일 수 있습니다.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Link href="/themes" className="btn-primary no-underline">분류·상황 갤러리 둘러보기</Link>
        <Link href="/themes/new" className="btn-ghost no-underline">상황 갤러리 제안</Link>
      </div>
    </div>
  );
}
