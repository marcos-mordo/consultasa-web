import type { Metadata } from 'next';
import { Portada } from '@/components/Comunes.tsx';

export const metadata: Metadata = { title: 'Política de cookies', alternates: { canonical: '/cookies' } };

export default function Cookies() {
  return (
    <>
      <Portada migas={[{ texto: 'Cookies' }]} titulo="Política de cookies" />
      <section className="bg-white py-16">
        <div className="contenedor prosa">
          <p>
            Este sitio web <strong>no utiliza cookies de análisis, publicidad ni de terceros</strong>, por lo que no necesita
            mostrarle un aviso de consentimiento.
          </p>
          <p>
            La única cookie que se usa es técnica: se crea solo cuando el personal de Consultasa accede al panel de gestión
            interno, para mantener su sesión iniciada. Los visitantes de la web no la reciben.
          </p>
          <p>
            Las fuentes tipográficas se sirven desde nuestro propio servidor, sin conexiones a servicios externos.
          </p>
          <p>
            Si en el futuro se incorporan herramientas que usen cookies no técnicas, se actualizará esta política y se
            solicitará su consentimiento antes de instalarlas.
          </p>
        </div>
      </section>
    </>
  );
}
