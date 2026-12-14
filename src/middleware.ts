import { NextResponse, type NextRequest } from 'next/server';
import { isCrossSiteWrite, requestHost } from '@/lib/origin';

/** 다른 사이트에서 보낸 쓰기 요청을 막는다(W52 O). /api/auth 는 NextAuth 자체 CSRF, /api/cron 은 Bearer. */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/api/auth/') || pathname.startsWith('/api/cron/')) return NextResponse.next();
  const blocked = isCrossSiteWrite({
    method: request.method,
    origin: request.headers.get('origin'),
    host: requestHost(request.headers),
    secFetchSite: request.headers.get('sec-fetch-site'),
  });
  return blocked ? NextResponse.json({ error: '허용되지 않은 요청입니다.' }, { status: 403 }) : NextResponse.next();
}

export const config = { matcher: '/api/:path*' };
