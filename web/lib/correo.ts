import 'server-only';
import nodemailer from 'nodemailer';
import type { Mensaje } from './db/schema.ts';

/** ¿Hay SMTP configurado para avisar por correo de cada mensaje? */
export function correoConfigurado() {
  return Boolean(process.env.SMTP_HOST && process.env.MAIL_TO);
}

const limpio = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

/** Envía el aviso de un mensaje nuevo. Devuelve false si no está configurado o falla (el mensaje ya está guardado). */
export async function avisarMensaje(m: Mensaje): Promise<boolean> {
  if (!correoConfigurado()) return false;
  const seguro = process.env.SMTP_SECURE === 'ssl';
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || (seguro ? 465 : 587)),
    secure: seguro,
    requireTLS: process.env.SMTP_SECURE === 'tls',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
  });
  try {
    await transport.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.MAIL_TO,
      replyTo: { name: limpio(m.nombre), address: m.email },
      subject: limpio(`Web: mensaje de ${m.nombre}${m.servicio ? ` (${m.servicio})` : ''}`),
      text: [
        `Nombre: ${m.nombre}`,
        `Correo: ${m.email}`,
        `Teléfono: ${m.telefono || '—'}`,
        `Servicio: ${m.servicio || '—'}`,
        '',
        m.mensaje,
        '',
        '—',
        'Recibido desde el formulario de la web. También está guardado en el panel /admin.',
      ].join('\n'),
    });
    return true;
  } catch (e) {
    console.error('Error al enviar el aviso por correo', e);
    return false;
  }
}
