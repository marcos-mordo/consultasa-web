'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="flex flex-1 items-center bg-white py-24">
      <div className="contenedor max-w-xl text-center">
        <h1 className="text-3xl font-semibold">Algo ha fallado</h1>
        <p className="mt-4 text-gris">
          Inténtelo de nuevo en unos segundos. Si el problema continúa, escríbanos a{' '}
          <a href="mailto:info@consultasa.es" className="enlace">
            info@consultasa.es
          </a>
          .
        </p>
        <button type="button" onClick={reset} className="btn-primario mt-8">
          Reintentar
        </button>
      </div>
    </section>
  );
}
