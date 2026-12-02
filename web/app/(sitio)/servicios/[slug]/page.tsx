import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Flecha, LlamadaContacto, Portada } from '@/components/Comunes.tsx';
import { type Bloque, servicioPorSlug, servicios } from '@/lib/servicios.ts';
import { sitio, telHref } from '@/lib/sitio.ts';
import { enLinea } from '@/lib/texto.tsx';

export const dynamicParams = false;

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<'/servicios/[slug]'>): Promise<Metadata> {
  const s = servicioPorSlug((await params).slug);
  if (!s) return {};
  return {
    title: s.titulo,
    description: s.metaDescripcion,
    alternates: { canonical: `/servicios/${s.slug}` },
    openGraph: { title: `${s.titulo} · Consultasa`, description: s.metaDescripcion },
  };
}

function Bloques({ bloques }: { bloques: Bloque[] }) {
  return (
    <div className="prosa">
      {bloques.map((b, i) => {
        switch (b.tipo) {
          case 'p':
            return <p key={i}>{enLinea(b.texto)}</p>;
          case 'h':
            return <h2 key={i}>{b.texto}</h2>;
          case 'lista':
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>{enLinea(it)}</li>
                ))}
              </ul>
            );
          case 'numerada':
            return (
              <ol key={i}>
                {b.items.map((it) => (
                  <li key={it}>{enLinea(it)}</li>
                ))}
              </ol>
            );
        }
      })}
    </div>
  );
}

export default async function ServicioPage({ params }: PageProps<'/servicios/[slug]'>) {
  const s = servicioPorSlug((await params).slug);
  if (!s) notFound();
  const otros = servicios.filter((o) => o.slug !== s.slug);
  const telefono = sitio.telefonos[0]!;

  return (
    <>
      <Portada migas={[{ href: '/servicios', texto: 'Servicios' }, { texto: s.corto }]} eyebrow="Servicios" titulo={s.titulo}>
        <p>{s.resumen}</p>
      </Portada>

      <section className="bg-white py-16 sm:py-20">
        <div className="contenedor grid gap-14 lg:grid-cols-[1fr_20rem]">
          <Bloques bloques={s.bloques} />

          <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
            <div className="border border-linea bg-papel p-6">
              <h2 className="font-sans text-base font-semibold">Solicite presupuesto</h2>
              <p className="mt-2 text-sm leading-relaxed text-gris">
                Indíquenos el inmueble y la finalidad. Le respondemos con plazo y honorarios sin compromiso.
              </p>
              <Link href={`/contacto?servicio=${s.slug}`} className="btn-primario mt-5 w-full">
                Pedir presupuesto
              </Link>
              <a href={telHref(telefono.numero)} className="btn-secundario mt-3 w-full">
                {telefono.numero}
              </a>
            </div>
            <div className="border border-linea p-6">
              <h2 className="font-sans text-base font-semibold">Otros servicios</h2>
              <ul className="mt-3 divide-y divide-linea">
                {otros.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/servicios/${o.slug}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm font-medium text-marino hover:text-tinta"
                    >
                      {o.titulo}
                      <Flecha className="size-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <LlamadaContacto />
    </>
  );
}
