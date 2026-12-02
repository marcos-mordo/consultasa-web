'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  bloqueado,
  claveCorrecta,
  COOKIE_ADMIN,
  crearToken,
  DIAS_SESION,
  limpiarFallos,
  panelHabilitado,
  registrarFallo,
} from '@/lib/admin-auth.ts';

export async function entrar(_prev: string | null, form: FormData): Promise<string | null> {
  if (!panelHabilitado()) return 'El panel no está activado (falta ADMIN_PASSWORD en el servidor).';
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (bloqueado(ip)) return 'Demasiados intentos. Espere 15 minutos.';

  if (!claveCorrecta(String(form.get('clave') ?? ''))) {
    registrarFallo(ip);
    await new Promise((r) => setTimeout(r, 600));
    return 'Contraseña incorrecta.';
  }
  limpiarFallos(ip);
  (await cookies()).set(COOKIE_ADMIN, crearToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: DIAS_SESION * 24 * 60 * 60,
  });
  redirect('/admin');
}

export async function salir() {
  (await cookies()).delete(COOKIE_ADMIN);
  redirect('/admin/acceso');
}
