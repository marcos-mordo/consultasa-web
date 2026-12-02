'use server';

import { createHash } from 'node:crypto';
import { and, count, eq, gt } from 'drizzle-orm';
import { headers } from 'next/headers';
import { z } from 'zod';
import { avisarMensaje } from '@/lib/correo.ts';
import { getDb, schema } from '@/lib/db/index.ts';
import { servicios } from '@/lib/servicios.ts';

export type EstadoContacto = {
  ok: boolean;
  mensaje?: string;
  errores?: Partial<Record<'nombre' | 'email' | 'telefono' | 'mensaje' | 'privacidad', string>>;
  valores?: Record<string, string>;
};

const esquema = z.object({
  nombre: z.string().trim().min(2, 'Indique su nombre.').max(120, 'El nombre es demasiado largo.'),
  email: z.email('Revise el correo electrónico.').trim().max(200),
  telefono: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d\s().-]*$/, 'Revise el teléfono: solo números, espacios y «+».')
    .optional(),
  servicio: z.enum([...servicios.map((s) => s.slug), 'otro', '']).optional(),
  mensaje: z.string().trim().min(10, 'Cuéntenos algo más (mínimo 10 caracteres).').max(5000, 'El mensaje es demasiado largo.'),
  privacidad: z.literal('on', { error: 'Debe aceptar la política de privacidad.' }),
});

const LIMITE_ENVIOS = 5;
const VENTANA_MS = 10 * 60 * 1000;
const TIEMPO_MINIMO_MS = 3000;

function hashIp(ip: string) {
  const sal = process.env.ADMIN_SECRET || 'consultasa';
  return createHash('sha256').update(`${sal}:${ip}`).digest('hex').slice(0, 32);
}

export async function enviarContacto(_prev: EstadoContacto, form: FormData): Promise<EstadoContacto> {
  const valores = Object.fromEntries(
    ['nombre', 'email', 'telefono', 'servicio', 'mensaje'].map((k) => [k, String(form.get(k) ?? '')]),
  );

  // Antispam: campo trampa invisible y tiempo mínimo de relleno (si hay JavaScript).
  const trampa = String(form.get('web') ?? '');
  const inicio = Number(form.get('t') || 0);
  if (trampa || (inicio > 0 && Date.now() - inicio < TIEMPO_MINIMO_MS)) {
    return { ok: true, mensaje: 'Gracias. Hemos recibido su mensaje.' };
  }

  const datos = esquema.safeParse({
    ...valores,
    telefono: valores.telefono || undefined,
    privacidad: form.get('privacidad') ?? undefined,
  });
  if (!datos.success) {
    const errores: EstadoContacto['errores'] = {};
    for (const issue of datos.error.issues) {
      const campo = issue.path[0] as keyof NonNullable<EstadoContacto['errores']>;
      errores[campo] ??= issue.message;
    }
    return { ok: false, mensaje: 'Revise los campos marcados.', errores, valores };
  }

  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'desconocida';
  const ipHash = hashIp(ip);

  try {
    const db = await getDb();
    const [reciente] = await db
      .select({ n: count() })
      .from(schema.mensajes)
      .where(and(eq(schema.mensajes.ipHash, ipHash), gt(schema.mensajes.creadoEn, new Date(Date.now() - VENTANA_MS))));
    if ((reciente?.n ?? 0) >= LIMITE_ENVIOS) {
      return {
        ok: false,
        mensaje: 'Ha enviado varios mensajes seguidos. Espere unos minutos o llámenos por teléfono.',
        valores,
      };
    }

    const d = datos.data;
    const servicio = d.servicio ? (servicios.find((s) => s.slug === d.servicio)?.titulo ?? 'Otro') : null;
    const [guardado] = await db
      .insert(schema.mensajes)
      .values({ nombre: d.nombre, email: d.email, telefono: d.telefono || null, servicio, mensaje: d.mensaje, ipHash })
      .returning();

    if (guardado && (await avisarMensaje(guardado))) {
      await db.update(schema.mensajes).set({ correoEnviado: true }).where(eq(schema.mensajes.id, guardado.id));
    }
  } catch (e) {
    console.error('Error al guardar el mensaje de contacto', e);
    return {
      ok: false,
      mensaje: 'No hemos podido enviar el mensaje por un error técnico. Inténtelo de nuevo o escríbanos a info@consultasa.es.',
      valores,
    };
  }

  return { ok: true, mensaje: 'Gracias. Hemos recibido su mensaje y le responderemos lo antes posible.' };
}
