'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import type { Publicacion } from '@/lib/db/schema.ts';
import { guardarPublicacion, type EstadoPublicacion } from '../actions.ts';

export function EditorPublicacion({ publicacion }: { publicacion?: Publicacion }) {
  const [estado, accion, guardando] = useActionState<EstadoPublicacion, FormData>(guardarPublicacion, {});
  const p = publicacion;
  const hoy = new Date().toISOString().slice(0, 10);

  return (
    <form action={accion} className="mt-6 space-y-6 border border-linea bg-white p-6 sm:p-8">
      {p && <input type="hidden" name="id" value={p.id} />}
      {estado.error && (
        <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {estado.error}
        </p>
      )}

      <div>
        <label htmlFor="titulo" className="etiqueta">
          Título
        </label>
        <input id="titulo" name="titulo" required defaultValue={p?.titulo} className="campo" />
      </div>

      <div className="grid gap-6 sm:grid-cols-[1fr_12rem]">
        <div>
          <label htmlFor="slug" className="etiqueta">
            Dirección <span className="font-normal text-gris">(opcional, se genera del título)</span>
          </label>
          <input id="slug" name="slug" defaultValue={p?.slug} placeholder="analisis-de-mercado-2027" className="campo" />
        </div>
        <div>
          <label htmlFor="fecha" className="etiqueta">
            Fecha
          </label>
          <input
            id="fecha"
            name="fecha"
            type="date"
            required
            defaultValue={p ? p.fecha.toISOString().slice(0, 10) : hoy}
            className="campo"
          />
        </div>
      </div>

      <div>
        <label htmlFor="resumen" className="etiqueta">
          Resumen <span className="font-normal text-gris">(aparece en el listado y en Google; máx. 400 caracteres)</span>
        </label>
        <textarea id="resumen" name="resumen" required rows={3} maxLength={400} defaultValue={p?.resumen} className="campo" />
      </div>

      <div>
        <label htmlFor="cuerpo" className="etiqueta">
          Texto
        </label>
        <p className="mt-1 text-xs leading-relaxed text-gris">
          Deje una línea en blanco entre párrafos. «## » al principio de una línea para un subtítulo, «- » para listas,
          **texto** para negrita y [texto](https://enlace) para enlaces.
        </p>
        <textarea id="cuerpo" name="cuerpo" required rows={16} defaultValue={p?.cuerpo} className="campo font-mono text-sm" />
      </div>

      <div>
        <label htmlFor="documentoUrl" className="etiqueta">
          Enlace a documento PDF <span className="font-normal text-gris">(opcional)</span>
        </label>
        <input
          id="documentoUrl"
          name="documentoUrl"
          type="url"
          defaultValue={p?.documentoUrl ?? ''}
          placeholder="https://…"
          className="campo"
        />
      </div>

      <label className="flex items-center gap-3 text-sm font-medium">
        <input type="checkbox" name="publicado" defaultChecked={p?.publicado ?? true} className="size-4 accent-marino" />
        Publicada (visible en la web)
      </label>

      <div className="flex flex-wrap gap-3 border-t border-linea pt-6">
        <button type="submit" disabled={guardando} className="btn-primario disabled:opacity-60">
          {guardando ? 'Guardando…' : 'Guardar'}
        </button>
        <Link href="/admin/publicaciones" className="btn-secundario">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
