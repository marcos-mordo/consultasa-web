import 'server-only';
import { and, desc, eq } from 'drizzle-orm';
import { getDb, schema } from './db/index.ts';

const { publicaciones } = schema;

export async function publicacionesVisibles() {
  const db = await getDb();
  return db
    .select({
      slug: publicaciones.slug,
      titulo: publicaciones.titulo,
      resumen: publicaciones.resumen,
      fecha: publicaciones.fecha,
      actualizadoEn: publicaciones.actualizadoEn,
    })
    .from(publicaciones)
    .where(eq(publicaciones.publicado, true))
    .orderBy(desc(publicaciones.fecha));
}

export async function publicacionPorSlug(slug: string) {
  const db = await getDb();
  const [p] = await db
    .select()
    .from(publicaciones)
    .where(and(eq(publicaciones.slug, slug), eq(publicaciones.publicado, true)))
    .limit(1);
  return p;
}

const formatoFecha = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });

export function fechaLarga(d: Date) {
  return formatoFecha.format(d);
}

export function slugificar(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
}
