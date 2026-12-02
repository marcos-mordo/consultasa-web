import 'server-only';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import * as schema from './schema.ts';
import { sembrar } from './semilla.ts';

/**
 * Conexión a base de datos.
 * - Con DATABASE_URL: PostgreSQL (Neon en producción).
 * - Sin ella: PGlite, PostgreSQL embebido en ./.data/pglite (desarrollo, sin instalar nada).
 * Las migraciones de ./drizzle se aplican al arrancar y, si la base está vacía, se cargan las
 * publicaciones iniciales.
 */
async function connect() {
  const migrationsFolder = path.join(process.cwd(), 'drizzle');
  const url = process.env.DATABASE_URL;
  if (url) {
    const { drizzle } = await import('drizzle-orm/postgres-js');
    const { migrate } = await import('drizzle-orm/postgres-js/migrator');
    const postgres = (await import('postgres')).default;
    // Neon añade «channel_binding=require», que postgres.js reenviaría como parámetro del servidor.
    const cleanUrl = new URL(url);
    cleanUrl.searchParams.delete('channel_binding');
    const db = drizzle(postgres(cleanUrl.toString(), { max: 5 }), { schema, casing: 'snake_case' });
    await migrate(db, { migrationsFolder });
    await sembrar(db);
    return db;
  }
  if (process.env.NODE_ENV === 'production') {
    console.warn('DATABASE_URL no está definida: se usa PGlite local. Los datos se perderán al redesplegar.');
  }
  const { PGlite } = await import('@electric-sql/pglite');
  const { drizzle } = await import('drizzle-orm/pglite');
  const { migrate } = await import('drizzle-orm/pglite/migrator');
  const dataDir = path.join(process.cwd(), '.data', 'pglite');
  mkdirSync(path.dirname(dataDir), { recursive: true });
  const db = drizzle(new PGlite(dataDir), { schema, casing: 'snake_case' });
  await migrate(db, { migrationsFolder });
  const typed = db as unknown as Awaited<ReturnType<typeof import('drizzle-orm/postgres-js').drizzle<typeof schema>>>;
  await sembrar(typed);
  return typed;
}

export type Db = Awaited<ReturnType<typeof connect>>;

// Una sola conexión por proceso (sobrevive a la recarga en caliente de desarrollo).
const globalForDb = globalThis as unknown as { dbPromise?: Promise<Db> };

export function getDb(): Promise<Db> {
  globalForDb.dbPromise ??= connect().catch((e) => {
    globalForDb.dbPromise = undefined;
    throw e;
  });
  return globalForDb.dbPromise;
}

export { schema };
