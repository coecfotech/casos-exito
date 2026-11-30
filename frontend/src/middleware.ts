import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const LOCALES = ['es', 'en'] as const;
type Locale = (typeof LOCALES)[number];

// Paths that live outside the locale tree and must never be redirected
const EXCLUDED_PREFIXES = ['/api/'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (EXCLUDED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'))) {
    return NextResponse.next();
  }

  const firstSegment = pathname.split('/')[1] ?? '';

  if (LOCALES.includes(firstSegment as Locale)) {
    // Pass through and tag with locale so root layout can set html[lang]
    const res = NextResponse.next();
    res.headers.set('x-locale', firstSegment);
    return res;
  }

  // Redirect bare root or legacy slug paths to the default locale
  const url = request.nextUrl.clone();
  url.pathname = '/es' + (pathname === '/' ? '' : pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon\\.ico|.*\\..*).)'],
};
