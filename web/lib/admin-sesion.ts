import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE_ADMIN, tokenValido } from './admin-auth.ts';

/** Comprobación en servidor para páginas y acciones del panel (además de proxy.ts). */
export async function exigirAdmin() {
  const token = (await cookies()).get(COOKIE_ADMIN)?.value;
  if (!tokenValido(token)) redirect('/admin/acceso');
}
