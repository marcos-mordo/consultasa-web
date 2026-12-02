import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { COOKIE_ADMIN, tokenValido } from '@/lib/admin-auth.ts';
import { salir } from './acceso/actions.ts';

export const metadata: Metadata = {
  title: { default: 'Panel', template: '%s · Panel Consultasa' },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const dentro = tokenValido((await cookies()).get(COOKIE_ADMIN)?.value);
  return (
    <div className="flex min-h-screen flex-col bg-papel">
      <header className="border-b border-linea bg-tinta text-white">
        <div className="contenedor flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/admin" className="font-serif text-lg font-semibold tracking-wide">
              CONSULTASA <span className="font-sans text-xs font-normal tracking-normal text-white/60">· panel</span>
            </Link>
            {dentro && (
              <nav aria-label="Panel" className="flex gap-4 text-sm">
                <Link href="/admin" className="text-white/80 hover:text-white">
                  Mensajes
                </Link>
                <Link href="/admin/publicaciones" className="text-white/80 hover:text-white">
                  Publicaciones
                </Link>
              </nav>
            )}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-white/70 hover:text-white">
              Ver web
            </Link>
            {dentro && (
              <form action={salir}>
                <button type="submit" className="text-white/70 hover:text-white">
                  Salir
                </button>
              </form>
            )}
          </div>
        </div>
      </header>
      <main className="contenedor flex-1 py-8">{children}</main>
    </div>
  );
}
