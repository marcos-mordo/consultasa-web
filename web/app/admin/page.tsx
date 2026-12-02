import type { Metadata } from 'next';
import { asc, desc } from 'drizzle-orm';
import { exigirAdmin } from '@/lib/admin-sesion.ts';
import { correoConfigurado } from '@/lib/correo.ts';
import { getDb, schema } from '@/lib/db/index.ts';
import { BotonConfirmar } from './BotonConfirmar.tsx';
import { borrarMensaje, marcarLeido } from './actions.ts';

export const metadata: Metadata = { title: { absolute: 'Mensajes · Panel Consultasa' } };
export const dynamic = 'force-dynamic';

const fecha = new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Madrid' });

export default async function Mensajes() {
  await exigirAdmin();
  const db = await getDb();
  const lista = await db
    .select()
    .from(schema.mensajes)
    .orderBy(asc(schema.mensajes.leido), desc(schema.mensajes.creadoEn))
    .limit(200);
  const sinLeer = lista.filter((m) => !m.leido).length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Mensajes</h1>
          <p className="mt-1 text-sm text-gris">
            {lista.length} {lista.length === 1 ? 'mensaje' : 'mensajes'} · {sinLeer} sin leer
          </p>
        </div>
        {!correoConfigurado() && (
          <p className="max-w-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            El aviso por correo no está configurado (SMTP). Los mensajes solo se ven aquí.
          </p>
        )}
      </div>

      {lista.length === 0 ? (
        <p className="mt-8 border border-linea bg-white p-8 text-center text-gris">Todavía no hay mensajes.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {lista.map((m) => (
            <li key={m.id} className={`border bg-white p-5 sm:p-6 ${m.leido ? 'border-linea' : 'border-l-4 border-marino'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">
                    {m.nombre}
                    {!m.leido && <span className="ml-2 bg-marino px-1.5 py-0.5 text-[0.65rem] font-semibold text-white uppercase">Nuevo</span>}
                  </p>
                  <p className="mt-1 text-sm text-gris">
                    <a href={`mailto:${m.email}`} className="enlace">
                      {m.email}
                    </a>
                    {m.telefono && (
                      <>
                        {' · '}
                        <a href={`tel:${m.telefono.replace(/\s/g, '')}`} className="enlace">
                          {m.telefono}
                        </a>
                      </>
                    )}
                    {m.servicio && <> · {m.servicio}</>}
                  </p>
                </div>
                <time dateTime={m.creadoEn.toISOString()} className="text-xs text-gris">
                  {fecha.format(m.creadoEn)}
                </time>
              </div>
              <p className="mt-4 text-[0.95rem] leading-relaxed whitespace-pre-line">{m.mensaje}</p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-linea pt-4 text-sm">
                <a
                  href={`mailto:${m.email}?subject=${encodeURIComponent('Consultasa: respuesta a su consulta')}`}
                  className="btn-primario min-h-9 px-3 py-1.5"
                >
                  Responder
                </a>
                <form action={marcarLeido}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="leido" value={String(!m.leido)} />
                  <button type="submit" className="btn-secundario min-h-9 px-3 py-1.5">
                    {m.leido ? 'Marcar como no leído' : 'Marcar como leído'}
                  </button>
                </form>
                <form action={borrarMensaje}>
                  <input type="hidden" name="id" value={m.id} />
                  <BotonConfirmar pregunta={`¿Borrar definitivamente el mensaje de ${m.nombre}?`}>Borrar</BotonConfirmar>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
