import type { Metadata } from 'next';
import Link from 'next/link';
import { LlamadaContacto, Portada } from '@/components/Comunes.tsx';
import { sitio, telHref } from '@/lib/sitio.ts';

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description:
    'Equipo multidisciplinar con más de 20 años en valoración y consultoría inmobiliaria. Dirigido por Javier Naves Arambarri, MRICS y Valorador Registrado RICS.',
  alternates: { canonical: '/quienes-somos' },
};

const equipo = ['Economistas', 'Arquitectos', 'Arquitectos técnicos', 'Licenciados en Derecho'];

export default function QuienesSomos() {
  return (
    <>
      <Portada migas={[{ texto: 'Quiénes somos' }]} eyebrow="Quiénes somos" titulo="Más de 20 años valorando con independencia">
        <p>
          Consultasa es una compañía formada por un equipo multidisciplinar dedicado a la valoración y la consultoría
          inmobiliaria, con oficinas en Cádiz y Madrid.
        </p>
      </Portada>

      <section className="bg-white py-16 sm:py-20">
        <div className="contenedor grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div className="prosa">
            <p>
              Nuestros técnicos son miembros de la prestigiosa <strong>Royal Institution of Chartered Surveyors (RICS)</strong>.
              Elaboramos informes periciales, valoraciones RICS y fiscales, y comprobaciones de valor para la Administración y
              para clientes privados.
            </p>
            <p>
              Nuestra estrategia diferenciadora es el <strong>trato cercano y personalizado</strong> en cada caso. Generamos
              confianza y seguridad realizando las valoraciones conforme a las normas profesionales y los principios éticos y
              de integridad más estrictos.
            </p>
            <p>
              Prestamos un alto nivel de servicio, exigiendo los máximos estándares de integridad a todos nuestros
              colaboradores, actuando con respeto hacia terceros, habilidad, cuidado y diligencia, y asumiendo la
              responsabilidad correspondiente.
            </p>
            <p>
              Evitamos todo tipo de conflicto de interés que amenace nuestra independencia, actuando de manera objetiva en
              todos los trabajos que realizamos. Nuestra misión es crear relaciones a largo plazo con los clientes, basadas en
              la confianza y en la seguridad del trabajo realizado.
            </p>
          </div>

          <aside aria-labelledby="director" className="h-fit border border-linea bg-papel p-7 sm:p-8">
            <p className="eyebrow">Dirección</p>
            <h2 id="director" className="mt-3 text-2xl font-semibold">
              {sitio.director.nombre}
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-tinta/85">
              {sitio.director.credenciales.map((c) => (
                <li key={c} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-laton" />
                  {c}
                </li>
              ))}
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-laton" />
                Más de 20 años de experiencia en el sector inmobiliario
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-papel py-16 sm:py-20">
        <div className="contenedor grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Equipo</p>
            <h2 className="mt-3 text-3xl font-semibold">Un equipo de colaboradores multidisciplinar</h2>
            <p className="mt-5 leading-relaxed text-gris">
              Más allá de la valoración, contamos con profesionales de distintas disciplinas para acompañar al cliente en
              todo el ciclo de un inmueble: desde el estudio previo a su adquisición hasta la dirección de obra y su puesta en
              uso.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {equipo.map((e) => (
                <li key={e} className="border border-linea bg-white px-3 py-1.5 text-sm">
                  {e}
                </li>
              ))}
            </ul>
            <Link href="/servicios/consultoria-tecnica" className="enlace mt-8 inline-block text-sm">
              Ver consultoría y servicios técnicos
            </Link>
          </div>

          <div>
            <p className="eyebrow">Oficinas</p>
            <h2 className="mt-3 text-3xl font-semibold">Cádiz y Madrid</h2>
            <dl className="mt-6 divide-y divide-linea border-y border-linea">
              {sitio.telefonos.map((t) => (
                <div key={t.numero} className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-sm text-gris">{t.etiqueta}</dt>
                  <dd>
                    <a href={telHref(t.numero)} className="font-semibold text-marino hover:underline">
                      {t.numero}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-sm text-gris">Correo</dt>
                <dd>
                  <a href={`mailto:${sitio.email}`} className="font-semibold text-marino hover:underline">
                    {sitio.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <LlamadaContacto titulo="Hablemos de su inmueble" />
    </>
  );
}
