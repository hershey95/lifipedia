import { notFound, permanentRedirect } from 'next/navigation';
import { safeDecode } from '@/lib/api';

/** 갤러리 화면은 /theme/[slug] 로 통합됐다(308). */
export default async function GalleryRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decoded = safeDecode(slug);
  if (decoded === null) notFound();
  permanentRedirect(`/theme/${encodeURIComponent(decoded)}`);
}
