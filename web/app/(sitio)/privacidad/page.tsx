import type { Metadata } from 'next';
import { Portada } from '@/components/Comunes.tsx';
import { dato, titular } from '@/lib/legal.ts';

export const metadata: Metadata = { title: 'Política de privacidad', alternates: { canonical: '/privacidad' } };

export default function Privacidad() {
  return (
    <>
      <Portada migas={[{ texto: 'Privacidad' }]} titulo="Política de privacidad" />
      <section className="bg-white py-16">
        <div className="contenedor prosa">
          <h2>Responsable del tratamiento</h2>
          <ul>
            <li>Responsable: {dato(titular.razonSocial)}</li>
            <li>NIF: {dato(titular.nif)}</li>
            <li>Domicilio: {dato(titular.domicilio)}</li>
            <li>
              Contacto: <a href={`mailto:${titular.email}`}>{titular.email}</a>
            </li>
          </ul>

          <h2>Qué datos tratamos y para qué</h2>
          <p>
            Cuando nos escribe a través del formulario de contacto tratamos su nombre, correo electrónico, teléfono (si lo
            indica) y el contenido de su mensaje, con la única finalidad de <strong>responder a su consulta</strong> y, en su
            caso, preparar el presupuesto que nos solicite.
          </p>
          <p>
            Para limitar el envío automatizado de mensajes guardamos también un identificador cifrado de la dirección IP
            desde la que se envía el formulario (no la dirección IP en sí).
          </p>

          <h2>Base jurídica</h2>
          <p>
            El consentimiento que presta al enviar el formulario (art. 6.1.a del RGPD) y, si llega a contratar nuestros
            servicios, la ejecución de las medidas precontractuales o del contrato (art. 6.1.b del RGPD).
          </p>

          <h2>Conservación</h2>
          <p>
            Conservamos los mensajes el tiempo necesario para atender la consulta y, como máximo, un año desde la última
            comunicación, salvo que se convierta en un encargo, en cuyo caso se conservarán durante los plazos legales
            aplicables.
          </p>

          <h2>Destinatarios</h2>
          <p>
            No cedemos sus datos a terceros salvo obligación legal. Los datos se alojan en proveedores de servicios
            tecnológicos (alojamiento web y base de datos) ubicados en la Unión Europea, que actúan como encargados del
            tratamiento.
          </p>

          <h2>Sus derechos</h2>
          <p>
            Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y
            portabilidad escribiendo a <a href={`mailto:${titular.email}`}>{titular.email}</a>. Si considera que no hemos
            atendido correctamente su solicitud, puede reclamar ante la Agencia Española de Protección de Datos
            (www.aepd.es).
          </p>
        </div>
      </section>
    </>
  );
}
