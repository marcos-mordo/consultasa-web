import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LlamadaContacto, Portada } from '@/components/Comunes.tsx';
import { fechaLarga, publicacionPorSlug } from '@/lib/publicaciones.ts';
import { Texto } from '@/lib/texto.tsx';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: PageProps<'/publicaciones/[slug]'>): Promise<Metadata> {
  const p = await publicacionPorSlug((await params).slug);
  if (!p) return {};
  return {
    title: p.titulo,
    description: p.resumen,
    alternates: { canonical: `/publicaciones/${p.slug}` },
    openGraph: { type: 'article', title: p.titulo, description: p.resumen, publishedTime: p.fecha.toISOString() },
  };
}

export default async function PublicacionPage({ params }: PageProps<'/publicaciones/[slug]'>) {
  const p = await publicacionPorSlug((await params).slug);
  if (!p) notFound();

  return (
    <>
      <Portada migas={[{ href: '/publicaciones', texto: 'Publicaciones' }, { texto: p.titulo }]} titulo={p.titulo}>
        <p className="text-base">
          <time dateTime={p.fecha.toISOString()}>{fechaLarga(p.fecha)}</time>
        </p>
      </Portada>

      <article className="bg-white py-16 sm:py-20">
        <div className="contenedor">
          <p className="max-w-[68ch] text-xl leading-relaxed text-tinta">{p.resumen}</p>
          <div className="prosa mt-10 border-t border-linea pt-10">
            <Texto fuente={p.cuerpo} />
          </div>
          {p.documentoUrl && (
            <a href={p.documentoUrl} className="btn-primario mt-10" target="_blank" rel="noopener noreferrer">
              Descargar el documento completo
            </a>
          )}
          <p className="mt-14">
            <Link href="/publicaciones" className="enlace text-sm">
              ← Todas las publicaciones
            </Link>
          </p>
        </div>
      </article>

      <LlamadaContacto />
    </>
  );
}
