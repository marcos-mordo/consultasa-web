'use client';

import Link from 'next/link';
import { useActionState, useEffect, useRef } from 'react';
import { servicios } from '@/lib/servicios.ts';
import { enviarContacto, type EstadoContacto } from './actions.ts';

const inicial: EstadoContacto = { ok: false };

function MensajeError({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-red-700">
      {texto}
    </p>
  );
}

export function FormularioContacto({ servicioInicial }: { servicioInicial?: string }) {
  const [estado, accion, enviando] = useActionState(enviarContacto, inicial);
  const tiempo = useRef<HTMLInputElement>(null);
  const aviso = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tiempo.current) tiempo.current.value = String(Date.now());
  }, []);
  useEffect(() => {
    if (estado.mensaje) aviso.current?.focus();
  }, [estado]);

  if (estado.ok) {
    return (
      <div ref={aviso} tabIndex={-1} role="status" className="border border-emerald-200 bg-emerald-50 p-8">
        <h2 className="text-2xl font-semibold text-emerald-900">Mensaje enviado</h2>
        <p className="mt-3 text-emerald-900/85">{estado.mensaje}</p>
        <Link href="/" className="enlace mt-6 inline-block text-sm">
          Volver a la portada
        </Link>
      </div>
    );
  }

  const v = estado.valores ?? {};
  const e = estado.errores ?? {};
  const err = (campo: keyof typeof e) =>
    e[campo] ? { 'aria-invalid': true as const, 'aria-describedby': `error-${campo}` } : {};

  return (
    <form action={accion} noValidate className="space-y-6">
      {estado.mensaje && (
        <div ref={aviso} tabIndex={-1} role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {estado.mensaje}
        </div>
      )}

      {/* Antispam: campo trampa (oculto a personas) y hora de carga. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          No rellene este campo
          <input type="text" name="web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={tiempo} type="hidden" name="t" defaultValue="" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="etiqueta">
            Nombre y apellidos <span className="text-laton">*</span>
          </label>
          <input id="nombre" name="nombre" required autoComplete="name" defaultValue={v.nombre} className="campo" {...err('nombre')} />
          <MensajeError id="error-nombre" texto={e.nombre} />
        </div>
        <div>
          <label htmlFor="email" className="etiqueta">
            Correo electrónico <span className="text-laton">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={v.email}
            className="campo"
            {...err('email')}
          />
          <MensajeError id="error-email" texto={e.email} />
        </div>
        <div>
          <label htmlFor="telefono" className="etiqueta">
            Teléfono <span className="font-normal text-gris">(opcional)</span>
          </label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            defaultValue={v.telefono}
            className="campo"
            {...err('telefono')}
          />
          <MensajeError id="error-telefono" texto={e.telefono} />
        </div>
        <div>
          <label htmlFor="servicio" className="etiqueta">
            Servicio
          </label>
          <select id="servicio" name="servicio" defaultValue={v.servicio ?? servicioInicial ?? ''} className="campo">
            <option value="">Seleccione una opción</option>
            {servicios.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.titulo}
              </option>
            ))}
            <option value="otro">Otro / no lo sé</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="mensaje" className="etiqueta">
          Mensaje <span className="text-laton">*</span>
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={6}
          defaultValue={v.mensaje}
          placeholder="Tipo de inmueble, ubicación, finalidad de la valoración, plazos…"
          className="campo resize-y"
          {...err('mensaje')}
        />
        <MensajeError id="error-mensaje" texto={e.mensaje} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-tinta/85">
          <input
            type="checkbox"
            name="privacidad"
            required
            className="mt-1 size-4 shrink-0 accent-marino"
            {...err('privacidad')}
          />
          <span>
            He leído y acepto la{' '}
            <Link href="/privacidad" className="enlace" target="_blank">
              política de privacidad
            </Link>
            . Consultasa usará estos datos solo para responder a mi consulta.
          </span>
        </label>
        <MensajeError id="error-privacidad" texto={e.privacidad} />
      </div>

      <button type="submit" disabled={enviando} className="btn-primario w-full disabled:opacity-60 sm:w-auto">
        {enviando ? 'Enviando…' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
