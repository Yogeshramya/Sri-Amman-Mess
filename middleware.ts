import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_SESSION_COOKIE } from '@/lib/session';

const SUPPORTED_LOCALES = ['en', 'ta'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/images') ||
    pathname === '/favicon.ico' ||
    pathname === '/logo.png' ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt' ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Admin routes: prevent locale redirect; strict HMAC verification runs in Node Server Components & API routes
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    const hasSessionCookie = Boolean(
      request.cookies.get(ADMIN_SESSION_COOKIE)?.value
    );

    if (pathname === '/admin/login') {
      return NextResponse.next();
    }

    if (!hasSessionCookie) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    if (pathname === '/admin') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }

    return NextResponse.next();
  }

  const hasLocale = SUPPORTED_LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );

  if (hasLocale) {
    return NextResponse.next();
  }

  const targetUrl = request.nextUrl.clone();
  targetUrl.pathname = pathname === '/' ? '/en' : `/en${pathname}`;
  return NextResponse.redirect(targetUrl, 308);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
