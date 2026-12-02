import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE_ADMIN, tokenValido } from './lib/admin-auth.ts';

/**
 * - Protege el panel /admin (salvo la página de acceso).
 * - En modo propuesta, o en el panel, añade X-Robots-Tag para que no se indexe nada.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const esAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (esAdmin && pathname !== '/admin/acceso' && !tokenValido(request.cookies.get(COOKIE_ADMIN)?.value)) {
    const url = request.nextUrl.clone();
    url.pathname = '/admin/acceso';
    url.search = '';
    return NextResponse.redirect(url);
  }

  const res = NextResponse.next();
  if (esAdmin || process.env.MODO_PROPUESTA !== 'false') res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  if (esAdmin) res.headers.set('Cache-Control', 'no-store');
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|icon\\.svg|favicon\\.ico).*)'],
};
