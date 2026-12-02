'use client';

import { useActionState } from 'react';
import { entrar } from './actions.ts';

export function FormularioAcceso() {
  const [error, accion, enviando] = useActionState(entrar, null);
  return (
    <form action={accion} className="mt-6 space-y-4">
      <div>
        <label htmlFor="clave" className="etiqueta">
          Contraseña
        </label>
        <input
          id="clave"
          name="clave"
          type="password"
          required
          autoComplete="current-password"
          className="campo"
          aria-describedby={error ? 'error-acceso' : undefined}
        />
      </div>
      {error && (
        <p id="error-acceso" role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
      <button type="submit" disabled={enviando} className="btn-primario w-full disabled:opacity-60">
        {enviando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}
