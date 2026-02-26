import { NextResponse, type NextRequest } from 'next/server';

// Hide admin panel behind a secret key.
// Usage:
// 1) Set ADMIN_KEY in environment.
// 2) Open /admin?key=YOUR_KEY once to set cookie.
// 3) Afterwards /admin works without query param until cookie cleared.

export function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  if (!pathname.startsWith('/admin')) return NextResponse.next();

  const key = process.env.ADMIN_KEY;
  // If key is not set, keep it unreachable in production.
  if (!key) {
    return NextResponse.rewrite(new URL('/not-found', req.url));
  }

  const cookieKey = req.cookies.get('admin_key')?.value;
  if (cookieKey === key) return NextResponse.next();

  const q = searchParams.get('key');
  if (q && q === key) {
    const res = NextResponse.next();
    res.cookies.set('admin_key', key, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/admin',
      maxAge: 60 * 60 * 24 * 14
    });
    return res;
  }

  // pretend it doesn't exist
  return NextResponse.rewrite(new URL('/not-found', req.url));
}

export const config = {
  matcher: ['/admin/:path*']
};
