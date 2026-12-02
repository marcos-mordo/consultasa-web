import Link from 'next/link';
import { servicios } from '@/lib/servicios.ts';
import { sitio, telHref } from '@/lib/sitio.ts';
import { Logo } from './Logo.tsx';

export function Pie() {
  return (
    <footer className="trama bg-tinta text-white/80">
      <div className="contenedor grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo claro />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            Más de 20 años valorando inmuebles con independencia, rigor y trato cercano. Oficinas en Cádiz y Madrid.
          </p>
          <p className="mt-4 text-xs tracking-[0.14em] text-laton-claro uppercase">MRICS · RICS Registered Valuer</p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-wide text-white">Servicios</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {servicios.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="hover:text-white hover:underline">
                  {s.titulo}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-wide text-white">Consultasa</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/quienes-somos" className="hover:text-white hover:underline">
                Quiénes somos
              </Link>
            </li>
            <li>
              <Link href="/publicaciones" className="hover:text-white hover:underline">
                Publicaciones
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="hover:text-white hover:underline">
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-wide text-white">Contacto</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {sitio.telefonos.map((t) => (
              <li key={t.numero}>
                <a href={telHref(t.numero)} className="hover:text-white hover:underline">
                  <span className="text-white/50">{t.etiqueta}:</span> {t.numero}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${sitio.email}`} className="hover:text-white hover:underline">
                {sitio.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="contenedor flex flex-col gap-3 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Consultasa. Valoración y consultoría inmobiliaria.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link href="/aviso-legal" className="hover:text-white hover:underline">
                Aviso legal
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="hover:text-white hover:underline">
                Privacidad
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-white hover:underline">
                Cookies
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
