import type { Metadata } from 'next';
import { exigirAdmin } from '@/lib/admin-sesion.ts';
import { EditorPublicacion } from '../EditorPublicacion.tsx';

export const metadata: Metadata = { title: 'Nueva publicación' };
export const dynamic = 'force-dynamic';

export default async function NuevaPublicacion() {
  await exigirAdmin();
  return (
    <>
      <h1 className="text-3xl font-semibold">Nueva publicación</h1>
      <EditorPublicacion />
    </>
  );
}
