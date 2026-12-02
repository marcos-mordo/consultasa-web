import Link from 'next/link';
import { Flecha, LlamadaContacto } from '@/components/Comunes.tsx';
import { servicios } from '@/lib/servicios.ts';
import { sitio, siteUrl, telHref } from '@/lib/sitio.ts';

const principios = [
  {
    titulo: 'Integridad',
    texto:
      'Actuamos con respeto hacia terceros, habilidad, cuidado y diligencia, y exigimos los mismos estándares a todos nuestros colaboradores.',
  },
  {
    titulo: 'Independencia',
    texto:
      'Evitamos cualquier conflicto de interés que pueda comprometer nuestra objetividad. El valor lo determina el inmueble y el mercado, no el encargo.',
  },
  {
    titulo: 'Rigor normativo',
    texto:
      'Cada valoración se realiza conforme a las normas profesionales más estrictas: estándares RICS e IVS, Orden ECO/805/2003 y normativa fiscal.',
  },
  {
    titulo: 'Trato cercano',
    texto:
      'Atención directa y personalizada para cada caso. Nuestra misión es construir relaciones a largo plazo basadas en la confianza.',
  },
];

const cifras = [
  { valor: '+20', texto: 'años de experiencia en valoración' },
  { valor: 'RICS', texto: 'Valorador Registrado (MRICS)' },
  { valor: '2', texto: 'oficinas: Cádiz y Madrid' },
];

export default function Inicio() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Consultasa',
    description: sitio.descripcion,
    url: siteUrl(),
    email: sitio.email,
    telephone: sitio.telefonos.map((t) => t.numero),
    areaServed: ['Cádiz', 'Madrid', 'España'],
    founder: { '@type': 'Person', name: sitio.director.nombre, jobTitle: 'MRICS, RICS Registered Valuer' },
    knowsAbout: ['Valoración inmobiliaria', 'Valoraciones RICS', 'Tasación hipotecaria', 'Tasación pericial contradictoria'],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Portada */}
      <section className="trama relative overflow-hidden bg-marino text-white">
        <div className="contenedor grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow text-laton-claro">Valoración y consultoría inmobiliaria · Cádiz y Madrid</p>
            <h1 className="mt-5 text-4xl leading-[1.1] font-semibold sm:text-5xl lg:text-[3.5rem]">
              Valoraciones inmobiliarias con el rigor de un valorador registrado RICS
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Un equipo multidisciplinar con más de 20 años de experiencia. Valoraciones RICS, hipotecarias, fiscales y
              periciales para particulares, empresas, despachos y la Administración.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contacto" className="btn-claro">
                Solicitar una valoración <Flecha />
              </Link>
              <Link href="/servicios" className="btn-borde-claro">
                Ver servicios
              </Link>
            </div>
          </div>

          <aside aria-label="Credenciales" className="relative border border-white/15 bg-tinta/40 p-7 backdrop-blur-sm sm:p-8">
            <span aria-hidden="true" className="absolute -top-px left-8 h-0.5 w-16 bg-laton-claro" />
            <p className="eyebrow text-laton-claro">Director</p>
            <p className="mt-3 font-serif text-2xl font-semibold">{sitio.director.nombre}</p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/80">
              {sitio.director.credenciales.map((c) => (
                <li key={c} className="flex gap-3">
                  <svg viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0 text-laton-claro" aria-hidden="true">
                    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Cifras */}
      <section aria-label="Consultasa en cifras" className="border-b border-linea bg-white">
        <dl className="contenedor grid divide-linea sm:grid-cols-3 sm:divide-x">
          {cifras.map((c) => (
            <div key={c.texto} className="flex items-baseline gap-4 border-b border-linea py-6 last:border-0 sm:flex-col sm:gap-1 sm:border-0 sm:px-8 sm:first:pl-0">
              <dt className="sr-only">{c.texto}</dt>
              <dd className="font-serif text-4xl font-semibold text-marino">{c.valor}</dd>
              <dd className="text-sm text-gris">{c.texto}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Servicios */}
      <section className="bg-white py-20">
        <div className="contenedor">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Servicios</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Una valoración adecuada para cada finalidad</h2>
            </div>
            <Link href="/servicios" className="enlace inline-flex items-center gap-2 text-sm">
              Todos los servicios <Flecha />
            </Link>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden border border-linea bg-linea sm:grid-cols-2">
            {servicios.map((s, i) => (
              <li key={s.slug} className="bg-white">
                <Link
                  href={`/servicios/${s.slug}`}
                  className="group flex h-full flex-col p-7 transition-colors hover:bg-papel sm:p-9"
                >
                  <span className="font-serif text-sm text-laton">0{i + 1}</span>
                  <h3 className="mt-3 text-2xl font-semibold group-hover:text-marino">{s.titulo}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-gris">{s.resumen}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.destacados.map((d) => (
                      <li key={d} className="border border-linea px-2.5 py-1 text-xs text-tinta/75">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-marino">
                    Más información <Flecha className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principios */}
      <section className="bg-papel py-20">
        <div className="contenedor grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">Cómo trabajamos</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Confianza y seguridad en cada valoración</h2>
            <p className="mt-5 leading-relaxed text-gris">
              Nuestra premisa es que clientes y terceros tengan la seguridad de que una valoración firmada por Consultasa
              se ha realizado conforme a las normas profesionales más estrictas.
            </p>
            <Link href="/quienes-somos" className="enlace mt-6 inline-flex items-center gap-2 text-sm">
              Conozca al equipo <Flecha />
            </Link>
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {principios.map((p) => (
              <li key={p.titulo} className="border-t-2 border-laton pt-5">
                <h3 className="text-xl font-semibold">{p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-gris">{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Para quién */}
      <section className="bg-white py-20">
        <div className="contenedor">
          <p className="eyebrow">Clientes</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">Trabajamos para</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Particulares', 'Herencias, donaciones, compraventas y comprobaciones de valor de Hacienda.'],
              ['Empresas e inversores', 'Valoraciones RICS, de inversión y a efectos contables para operaciones nacionales e internacionales.'],
              ['Despachos y juzgados', 'Informes periciales y tasaciones periciales contradictorias.'],
              ['Administración', 'Comprobaciones de valor y valoraciones para expedientes públicos.'],
            ].map(([t, d]) => (
              <li key={t} className="border border-linea p-6">
                <h3 className="font-sans text-base font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gris">{d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-gris">
            ¿Prefiere hablar directamente?{' '}
            <a href={telHref(sitio.telefonos[0]!.numero)} className="enlace">
              Llámenos al {sitio.telefonos[0]!.numero}
            </a>{' '}
            o escriba a{' '}
            <a href={`mailto:${sitio.email}`} className="enlace">
              {sitio.email}
            </a>
            .
          </p>
        </div>
      </section>

      <LlamadaContacto />
    </>
  );
}
