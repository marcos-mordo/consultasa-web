import type { Metadata } from 'next';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { exigirAdmin } from '@/lib/admin-sesion.ts';
import { getDb, schema } from '@/lib/db/index.ts';
import { BotonConfirmar } from '../../BotonConfirmar.tsx';
import { borrarPublicacion } from '../../actions.ts';
import { EditorPublicacion } from '../EditorPublicacion.tsx';

export const metadata: Metadata = { title: 'Editar publicación' };
export const dynamic = 'force-dynamic';

export default async function EditarPublicacion({ params }: PageProps<'/admin/publicaciones/[id]'>) {
  await exigirAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const db = await getDb();
  const [p] = await db.select().from(schema.publicaciones).where(eq(schema.publicaciones.id, id)).limit(1);
  if (!p) notFound();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold">Editar publicación</h1>
        <form action={borrarPublicacion}>
          <input type="hidden" name="id" value={p.id} />
          <BotonConfirmar pregunta={`¿Borrar definitivamente «${p.titulo}»?`}>Borrar publicación</BotonConfirmar>
        </form>
      </div>
      <EditorPublicacion publicacion={p} />
    </>
  );
}
