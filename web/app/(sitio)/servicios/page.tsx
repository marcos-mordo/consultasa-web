import type { Metadata } from 'next';
import Link from 'next/link';
import { Flecha, LlamadaContacto, Portada } from '@/components/Comunes.tsx';
import { servicios } from '@/lib/servicios.ts';

export const metadata: Metadata = {
  title: 'Servicios de valoración y consultoría inmobiliaria',
  description:
    'Valoraciones RICS, tasaciones hipotecarias, valoraciones fiscales y periciales, due diligence e informes técnicos en Cádiz y Madrid.',
  alternates: { canonical: '/servicios' },
};

export default function Servicios() {
  return (
    <>
      <Portada migas={[{ texto: 'Servicios' }]} eyebrow="Servicios" titulo="Valoración y consultoría inmobiliaria">
        <p>
          Cada valoración tiene una finalidad y una norma que la rige. Le asesoramos sobre el tipo de informe que necesita y
          lo elaboramos con el máximo rigor.
        </p>
      </Portada>

      <section className="bg-white py-16 sm:py-20">
        <ul className="contenedor space-y-6">
          {servicios.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/servicios/${s.slug}`}
                className="group grid gap-6 border border-linea p-7 transition-colors hover:border-marino/40 hover:bg-papel sm:p-9 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-10"
              >
                <span className="font-serif text-3xl text-laton">0{i + 1}</span>
                <div>
                  <h2 className="text-2xl font-semibold group-hover:text-marino">{s.titulo}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed text-gris">{s.resumen}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.destacados.map((d) => (
                      <li key={d} className="border border-linea bg-white px-2.5 py-1 text-xs text-tinta/75">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold whitespace-nowrap text-marino">
                  Ver detalle <Flecha className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <LlamadaContacto titulo="¿No sabe qué valoración necesita?" />
    </>
  );
}
