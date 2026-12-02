import Link from 'next/link';
import type { ReactNode } from 'react';
import { sitio, telHref } from '@/lib/sitio.ts';

export function AvisoPropuesta() {
  return (
    <div role="note" className="bg-laton px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
      Propuesta de rediseño de consultasa.es · Vista previa, no es la web oficial
    </div>
  );
}

export function Migas({ items }: { items: Array<{ href?: string; texto: string }> }) {
  return (
    <nav aria-label="Ruta de navegación" className="text-sm text-white/65">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="hover:text-white hover:underline">
            Inicio
          </Link>
        </li>
        {items.map((it) => (
          <li key={it.texto} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-white/35">
              /
            </span>
            {it.href ? (
              <Link href={it.href} className="hover:text-white hover:underline">
                {it.texto}
              </Link>
            ) : (
              <span aria-current="page" className="text-white/90">
                {it.texto}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Cabecera de página interior. */
export function Portada({
  migas,
  eyebrow,
  titulo,
  children,
}: {
  migas: Array<{ href?: string; texto: string }>;
  eyebrow?: string;
  titulo: string;
  children?: ReactNode;
}) {
  return (
    <section className="trama bg-marino text-white">
      <div className="contenedor py-12 sm:py-16">
        <Migas items={migas} />
        {eyebrow && <p className="eyebrow mt-8 text-laton-claro">{eyebrow}</p>}
        <h1 className={`${eyebrow ? 'mt-3' : 'mt-8'} max-w-3xl text-4xl font-semibold sm:text-5xl`}>{titulo}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{children}</div>}
      </div>
    </section>
  );
}

/** Franja final de llamada a la acción. */
export function LlamadaContacto({ titulo = '¿Necesita una valoración?' }: { titulo?: string }) {
  const [principal, , movil] = sitio.telefonos;
  return (
    <section className="border-t border-linea bg-papel">
      <div className="contenedor flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold">{titulo}</h2>
          <p className="mt-3 text-gris">
            Cuéntenos el inmueble y la finalidad de la valoración. Le respondemos con un presupuesto sin compromiso.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contacto" className="btn-primario">
            Escribirnos
          </Link>
          {principal && (
            <a href={telHref(principal.numero)} className="btn-secundario">
              {principal.numero}
            </a>
          )}
          {movil && (
            <a href={telHref(movil.numero)} className="btn-secundario">
              {movil.numero}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Flecha({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}
