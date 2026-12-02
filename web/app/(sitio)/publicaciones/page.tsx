import type { Metadata } from 'next';
import Link from 'next/link';
import { Flecha, LlamadaContacto, Portada } from '@/components/Comunes.tsx';
import { fechaLarga, publicacionesVisibles } from '@/lib/publicaciones.ts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Publicaciones',
  description: 'Artículos y notas técnicas de Consultasa sobre valoración inmobiliaria, fiscalidad y mercado.',
  alternates: { canonical: '/publicaciones' },
};

export default async function Publicaciones() {
  const lista = await publicacionesVisibles();

  return (
    <>
      <Portada migas={[{ texto: 'Publicaciones' }]} eyebrow="Publicaciones" titulo="Artículos y notas técnicas">
        <p>Análisis y criterios sobre valoración inmobiliaria, fiscalidad y mercado.</p>
      </Portada>

      <section className="bg-white py-16 sm:py-20">
        <div className="contenedor">
          {lista.length === 0 ? (
            <p className="text-gris">Todavía no hay publicaciones.</p>
          ) : (
            <ul className="divide-y divide-linea border-y border-linea">
              {lista.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/publicaciones/${p.slug}`}
                    className="group grid gap-3 py-8 sm:grid-cols-[11rem_1fr_auto] sm:gap-8"
                  >
                    <time dateTime={p.fecha.toISOString()} className="text-sm text-gris sm:pt-1.5">
                      {fechaLarga(p.fecha)}
                    </time>
                    <div>
                      <h2 className="text-2xl font-semibold group-hover:text-marino">{p.titulo}</h2>
                      <p className="mt-2 max-w-2xl leading-relaxed text-gris">{p.resumen}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-marino sm:pt-2">
                      Leer <Flecha className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <LlamadaContacto />
    </>
  );
}
