import { sql } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db/index.ts';

export const dynamic = 'force-dynamic';

/** Comprobación de salud para Render: la app responde y la base de datos también. */
export async function GET() {
  try {
    const db = await getDb();
    await db.execute(sql`select 1`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('health', e);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
