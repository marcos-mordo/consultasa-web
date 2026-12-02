import { boolean, index, integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

/** Mensajes del formulario de contacto. */
export const mensajes = pgTable(
  'mensajes',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    nombre: text().notNull(),
    email: text().notNull(),
    telefono: text(),
    servicio: text(),
    mensaje: text().notNull(),
    // Hash de la IP (no la IP en claro), solo para limitar envíos repetidos.
    ipHash: text(),
    leido: boolean().notNull().default(false),
    correoEnviado: boolean().notNull().default(false),
    creadoEn: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.creadoEn), index().on(t.ipHash, t.creadoEn)],
);

/** Artículos y notas técnicas de la sección «Publicaciones». */
export const publicaciones = pgTable(
  'publicaciones',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    slug: text().notNull().unique(),
    titulo: text().notNull(),
    resumen: text().notNull(),
    // Texto con formato sencillo: párrafos, «## » para subtítulos, «- » para listas, **negrita** y [enlaces](https://…).
    cuerpo: text().notNull(),
    // Enlace opcional a un PDF u otro documento.
    documentoUrl: text(),
    publicado: boolean().notNull().default(true),
    fecha: timestamp({ withTimezone: true }).notNull().defaultNow(),
    actualizadoEn: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index().on(t.publicado, t.fecha)],
);

export type Mensaje = typeof mensajes.$inferSelect;
export type Publicacion = typeof publicaciones.$inferSelect;
