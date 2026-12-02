import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Acceso al panel /admin con una contraseña (ADMIN_PASSWORD) y una cookie firmada (ADMIN_SECRET).
 * Sin ADMIN_PASSWORD el panel queda cerrado: nadie puede entrar.
 * Este módulo no usa APIs de Next, para poder llamarlo desde proxy.ts y desde acciones.
 */
export const COOKIE_ADMIN = 'consultasa_admin';
export const DIAS_SESION = 7;

export function panelHabilitado(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function secreto(): string {
  // Si no se define ADMIN_SECRET, se deriva de la contraseña (cambiarla cierra todas las sesiones).
  return process.env.ADMIN_SECRET || `admin:${process.env.ADMIN_PASSWORD ?? ''}`;
}

function firmar(payload: string): string {
  return createHmac('sha256', secreto()).update(payload).digest('base64url');
}

/** Valor de cookie «caducidad.firma». */
export function crearToken(ahora = Date.now()): string {
  const caduca = String(ahora + DIAS_SESION * 24 * 60 * 60 * 1000);
  return `${caduca}.${firmar(caduca)}`;
}

export function tokenValido(token: string | undefined, ahora = Date.now()): boolean {
  if (!panelHabilitado() || !token) return false;
  const [caduca, firma] = token.split('.');
  if (!caduca || !firma || Number(caduca) < ahora) return false;
  const esperado = Buffer.from(firmar(caduca));
  const recibido = Buffer.from(firma);
  return esperado.length === recibido.length && timingSafeEqual(esperado, recibido);
}

export function claveCorrecta(candidata: string): boolean {
  const esperado = createHmac('sha256', 'cmp').update(process.env.ADMIN_PASSWORD ?? '').digest();
  const recibido = createHmac('sha256', 'cmp').update(candidata).digest();
  return panelHabilitado() && timingSafeEqual(esperado, recibido);
}

/** Freno a la fuerza bruta: 5 intentos fallidos por IP cada 15 minutos (en memoria del proceso). */
const intentos = new Map<string, { n: number; desde: number }>();
const VENTANA = 15 * 60 * 1000;

export function bloqueado(ip: string): boolean {
  const r = intentos.get(ip);
  if (!r) return false;
  if (Date.now() - r.desde > VENTANA) {
    intentos.delete(ip);
    return false;
  }
  return r.n >= 5;
}

export function registrarFallo(ip: string) {
  const r = intentos.get(ip);
  if (!r || Date.now() - r.desde > VENTANA) intentos.set(ip, { n: 1, desde: Date.now() });
  else r.n++;
}

export function limpiarFallos(ip: string) {
  intentos.delete(ip);
}
