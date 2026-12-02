import type { Metadata } from 'next';
import { Portada } from '@/components/Comunes.tsx';
import { dato, titular } from '@/lib/legal.ts';

export const metadata: Metadata = { title: 'Aviso legal', alternates: { canonical: '/aviso-legal' } };

export default function AvisoLegal() {
  return (
    <>
      <Portada migas={[{ texto: 'Aviso legal' }]} titulo="Aviso legal" />
      <section className="bg-white py-16">
        <div className="contenedor prosa">
          <h2>Titular del sitio web</h2>
          <p>
            En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio
            Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:
          </p>
          <ul>
            <li>Titular: {dato(titular.razonSocial)}</li>
            <li>NIF: {dato(titular.nif)}</li>
            <li>Domicilio: {dato(titular.domicilio)}</li>
            {titular.registro && <li>Datos registrales: {titular.registro}</li>}
            <li>
              Correo electrónico: <a href={`mailto:${titular.email}`}>{titular.email}</a>
            </li>
          </ul>
          <p>
            Datos profesionales: Arquitecto Técnico colegiado nº 1787 del Colegio Oficial de Aparejadores y Arquitectos
            Técnicos de Cádiz. Miembro de la Royal Institution of Chartered Surveyors (RICS), Valorador Registrado nº
            6187623.
          </p>

          <h2>Condiciones de uso</h2>
          <p>
            El acceso a este sitio web es gratuito y atribuye la condición de usuario, que acepta estas condiciones. El
            usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o
            contrarias a la buena fe.
          </p>

          <h2>Propiedad intelectual</h2>
          <p>
            Los textos, diseños y demás contenidos de este sitio web son titularidad del titular o se usan con autorización.
            Queda prohibida su reproducción, distribución o transformación sin autorización expresa, salvo para uso
            personal y privado.
          </p>

          <h2>Responsabilidad</h2>
          <p>
            La información de este sitio web tiene carácter general y no constituye una valoración ni un asesoramiento
            profesional para un caso concreto. El titular no se responsabiliza de las decisiones tomadas a partir de ella ni
            de los contenidos de sitios de terceros enlazados.
          </p>

          <h2>Legislación aplicable</h2>
          <p>Estas condiciones se rigen por la legislación española.</p>
        </div>
      </section>
    </>
  );
}
