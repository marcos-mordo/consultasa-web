'use server';

import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { exigirAdmin } from '@/lib/admin-sesion.ts';
import { getDb, schema } from '@/lib/db/index.ts';
import { slugificar } from '@/lib/publicaciones.ts';

const id = (form: FormData) => z.coerce.number().int().positive().parse(form.get('id'));

// --- Mensajes ------------------------------------------------------------------------------

export async function marcarLeido(form: FormData) {
  await exigirAdmin();
  const leido = form.get('leido') === 'true';
  const db = await getDb();
  await db.update(schema.mensajes).set({ leido }).where(eq(schema.mensajes.id, id(form)));
  revalidatePath('/admin');
}

export async function borrarMensaje(form: FormData) {
  await exigirAdmin();
  const db = await getDb();
  await db.delete(schema.mensajes).where(eq(schema.mensajes.id, id(form)));
  revalidatePath('/admin');
}

// --- Publicaciones -------------------------------------------------------------------------

export type EstadoPublicacion = { error?: string };

const esquemaPublicacion = z.object({
  titulo: z.string().trim().min(3, 'El título es obligatorio.').max(200),
  slug: z.string().trim().max(90).optional(),
  resumen: z.string().trim().min(10, 'Escriba un resumen (mínimo 10 caracteres).').max(400, 'El resumen admite 400 caracteres.'),
  cuerpo: z.string().trim().min(10, 'El texto es obligatorio.'),
  documentoUrl: z.union([z.url({ protocol: /^https?$/, error: 'El enlace al documento debe empezar por https://' }), z.literal('')]).optional(),
  fecha: z.iso.date({ error: 'Revise la fecha.' }),
  publicado: z.boolean(),
});

export async function guardarPublicacion(_prev: EstadoPublicacion, form: FormData): Promise<EstadoPublicacion> {
  await exigirAdmin();
  const datos = esquemaPublicacion.safeParse({
    titulo: form.get('titulo'),
    slug: form.get('slug') || undefined,
    resumen: form.get('resumen'),
    cuerpo: form.get('cuerpo'),
    documentoUrl: form.get('documentoUrl') ?? '',
    fecha: form.get('fecha'),
    publicado: form.get('publicado') === 'on',
  });
  if (!datos.success) return { error: datos.error.issues[0]?.message ?? 'Revise los campos.' };

  const d = datos.data;
  const slug = slugificar(d.slug || d.titulo);
  if (!slug) return { error: 'La dirección (slug) no es válida.' };
  const valores = {
    titulo: d.titulo,
    slug,
    resumen: d.resumen,
    cuerpo: d.cuerpo,
    documentoUrl: d.documentoUrl || null,
    fecha: new Date(`${d.fecha}T09:00:00Z`),
    publicado: d.publicado,
    actualizadoEn: new Date(),
  };

  const db = await getDb();
  const existente = form.get('id') ? id(form) : null;
  try {
    if (existente) await db.update(schema.publicaciones).set(valores).where(eq(schema.publicaciones.id, existente));
    else await db.insert(schema.publicaciones).values(valores);
  } catch (e) {
    if (String((e as { cause?: unknown })?.cause ?? e).includes('unique')) {
      return { error: 'Ya existe una publicación con esa dirección (slug). Cambie el título o el slug.' };
    }
    throw e;
  }
  revalidatePath('/admin/publicaciones');
  redirect('/admin/publicaciones');
}

export async function borrarPublicacion(form: FormData) {
  await exigirAdmin();
  const db = await getDb();
  await db.delete(schema.publicaciones).where(eq(schema.publicaciones.id, id(form)));
  revalidatePath('/admin/publicaciones');
  redirect('/admin/publicaciones');
}
