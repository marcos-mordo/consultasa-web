import Link from 'next/link';

export default function NoEncontrada() {
  return (
    <section className="bg-white py-24">
      <div className="contenedor max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-4xl font-semibold">No encontramos esta página</h1>
        <p className="mt-4 text-gris">
          Puede que la dirección haya cambiado con la nueva web. Estas son las secciones principales:
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primario">
            Ir a la portada
          </Link>
          <Link href="/servicios" className="btn-secundario">
            Servicios
          </Link>
          <Link href="/contacto" className="btn-secundario">
            Contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
