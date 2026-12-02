import type { Metadata } from 'next';
import { Portada } from '@/components/Comunes.tsx';
import { servicios } from '@/lib/servicios.ts';
import { sitio, telHref } from '@/lib/sitio.ts';
import { FormularioContacto } from './FormularioContacto.tsx';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Solicite una valoración o un presupuesto. Oficinas en Cádiz y Madrid. Teléfono +34 956 54 25 93.',
  alternates: { canonical: '/contacto' },
};

export default async function Contacto({ searchParams }: PageProps<'/contacto'>) {
  const pedido = (await searchParams).servicio;
  const servicioInicial = typeof pedido === 'string' && servicios.some((s) => s.slug === pedido) ? pedido : undefined;

  return (
    <>
      <Portada migas={[{ texto: 'Contacto' }]} eyebrow="Contacto" titulo="Cuéntenos qué necesita">
        <p>Indíquenos el inmueble y la finalidad de la valoración y le enviaremos un presupuesto sin compromiso.</p>
      </Portada>

      <section className="bg-white py-16 sm:py-20">
        <div className="contenedor grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div className="relative">
            <FormularioContacto servicioInicial={servicioInicial} />
          </div>

          <aside aria-labelledby="datos-contacto" className="h-fit space-y-8">
            <div className="border border-linea bg-papel p-7">
              <h2 id="datos-contacto" className="text-2xl font-semibold">
                Teléfono y correo
              </h2>
              <dl className="mt-5 divide-y divide-linea">
                {sitio.telefonos.map((t) => (
                  <div key={t.numero} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-sm text-gris">{t.etiqueta}</dt>
                    <dd>
                      <a href={telHref(t.numero)} className="font-semibold text-marino hover:underline">
                        {t.numero}
                      </a>
                    </dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-sm text-gris">Correo</dt>
                  <dd>
                    <a href={`mailto:${sitio.email}`} className="font-semibold text-marino hover:underline">
                      {sitio.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="border border-linea p-7">
              <h2 className="text-xl font-semibold">Oficinas</h2>
              <p className="mt-3 leading-relaxed text-gris">
                Cádiz y Madrid. Para valoraciones en otras provincias, consúltenos.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
