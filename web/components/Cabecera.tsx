'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { navegacion, sitio, telHref } from '@/lib/sitio.ts';
import { Logo } from './Logo.tsx';

function activo(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function Cabecera() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const telefono = sitio.telefonos[0]!;

  // Cierra el menú móvil al cambiar de página.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-linea bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="contenedor flex h-18 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Consultasa, ir a la portada">
          <Logo lemaClass="hidden sm:block lg:hidden xl:block" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navegacion.slice(1).map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={activo(pathname, n.href) ? 'page' : undefined}
                  className="relative px-3 py-2 text-sm font-medium whitespace-nowrap text-tinta/80 transition-colors hover:text-marino aria-[current=page]:text-marino after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:scale-x-0 after:bg-laton after:transition-transform aria-[current=page]:after:scale-x-100"
                >
                  {n.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={telHref(telefono.numero)}
            className="hidden text-sm font-semibold whitespace-nowrap text-marino hover:text-tinta xl:inline"
          >
            {telefono.numero}
          </a>
          <Link href="/contacto" className="btn-primario whitespace-nowrap">
            Solicitar valoración
          </Link>
        </div>

        <details ref={menu} className="group lg:hidden">
          <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-sm text-marino hover:bg-papel [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Abrir menú</span>
            <svg viewBox="0 0 24 24" className="size-6 group-open:hidden" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" fill="none" />
            </svg>
            <svg viewBox="0 0 24 24" className="hidden size-6 group-open:block" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" fill="none" />
            </svg>
          </summary>
          <nav
            aria-label="Principal (móvil)"
            className="absolute inset-x-0 top-full border-b border-linea bg-white shadow-lg"
          >
            <ul className="contenedor divide-y divide-linea py-2">
              {navegacion.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={activo(pathname, n.href) ? 'page' : undefined}
                    className="block py-3.5 text-base font-medium text-tinta aria-[current=page]:text-marino aria-[current=page]:underline aria-[current=page]:decoration-laton aria-[current=page]:underline-offset-4"
                  >
                    {n.texto}
                  </Link>
                </li>
              ))}
              <li className="flex flex-col gap-3 py-4 sm:flex-row">
                <Link href="/contacto" className="btn-primario">
                  Solicitar valoración
                </Link>
                <a href={telHref(telefono.numero)} className="btn-secundario">
                  Llamar al {telefono.numero}
                </a>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
