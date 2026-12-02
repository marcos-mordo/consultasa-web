import type { Metadata } from 'next';
import Link from 'next/link';
import { desc } from 'drizzle-orm';
import { exigirAdmin } from '@/lib/admin-sesion.ts';
import { getDb, schema } from '@/lib/db/index.ts';
import { fechaLarga } from '@/lib/publicaciones.ts';

export const metadata: Metadata = { title: 'Publicaciones' };
export const dynamic = 'force-dynamic';

export default async function PublicacionesAdmin() {
  await exigirAdmin();
  const db = await getDb();
  const lista = await db.select().from(schema.publicaciones).orderBy(desc(schema.publicaciones.fecha));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold">Publicaciones</h1>
        <Link href="/admin/publicaciones/nueva" className="btn-primario">
          Nueva publicación
        </Link>
      </div>
      {lista.length === 0 ? (
        <p className="mt-8 border border-linea bg-white p-8 text-center text-gris">No hay publicaciones.</p>
      ) : (
        <ul className="mt-6 divide-y divide-linea border border-linea bg-white">
          {lista.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="font-semibold">
                  {p.titulo}
                  {!p.publicado && (
                    <span className="ml-2 bg-gris/15 px-1.5 py-0.5 text-[0.65rem] font-semibold text-gris uppercase">Borrador</span>
                  )}
                </p>
                <p className="mt-1 text-sm text-gris">
                  {fechaLarga(p.fecha)} · /publicaciones/{p.slug}
                </p>
              </div>
              <div className="flex gap-2 text-sm">
                {p.publicado && (
                  <Link href={`/publicaciones/${p.slug}`} className="btn-secundario min-h-9 px-3 py-1.5" target="_blank">
                    Ver
                  </Link>
                )}
                <Link href={`/admin/publicaciones/${p.id}`} className="btn-primario min-h-9 px-3 py-1.5">
                  Editar
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
