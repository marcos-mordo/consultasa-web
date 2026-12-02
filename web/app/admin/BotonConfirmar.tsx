'use client';

/** Botón de envío que pide confirmación antes de una acción irreversible. */
export function BotonConfirmar({ pregunta, children }: { pregunta: string; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm(pregunta)) e.preventDefault();
      }}
      className="inline-flex min-h-9 items-center rounded-sm border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50"
    >
      {children}
    </button>
  );
}
