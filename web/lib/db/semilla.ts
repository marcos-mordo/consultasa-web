import { count } from 'drizzle-orm';
import type { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import * as schema from './schema.ts';

/**
 * Publicación inicial, recuperada de la web antigua (sección «Actualidad», marzo de 2017).
 * Solo se inserta si la tabla está vacía; después se gestiona desde /admin.
 */
const iniciales: Array<typeof schema.publicaciones.$inferInsert> = [
  {
    slug: 'analisis-regresion-multiple-valoracion-inmuebles',
    titulo: 'El análisis de regresión múltiple en la valoración de inmuebles',
    resumen:
      'Uso del análisis de regresión como técnica estadística para valorar inmuebles por el método de comparación y para revisar las comprobaciones de valor de la Administración en ITP-AJD y Sucesiones y Donaciones.',
    // Texto original de la web antigua. El artículo completo era un PDF (pendiente de recuperar).
    cuerpo: [
      'El presente artículo se basa en la utilización del **análisis de regresión** como técnica matemático-estadística para la valoración de inmuebles por el método de comparación, así como su utilización en las comprobaciones de valoraciones del Impuesto de Transmisiones Patrimoniales, Actos Jurídicos Documentados y Sucesiones y Donaciones.',
      'Actualmente, para la comprobación de valores de dichos impuestos, se viene utilizando por parte de la Administración la aplicación de un coeficiente multiplicador sobre el valor catastral de la fecha del hecho imponible.',
    ].join('\n\n'),
    fecha: new Date('2017-03-01T09:00:00Z'),
  },
];

export async function sembrar(db: PostgresJsDatabase<typeof schema>) {
  const [fila] = await db.select({ n: count() }).from(schema.publicaciones);
  if ((fila?.n ?? 0) > 0) return;
  await db.insert(schema.publicaciones).values(iniciales).onConflictDoNothing();
}
