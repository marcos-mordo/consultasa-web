import type { Metadata } from 'next';
import { FormularioAcceso } from './FormularioAcceso.tsx';

export const metadata: Metadata = { title: 'Acceso' };

export default function Acceso() {
  return (
    <div className="mx-auto mt-10 max-w-sm border border-linea bg-white p-8">
      <h1 className="text-2xl font-semibold">Acceso al panel</h1>
      <p className="mt-2 text-sm text-gris">Mensajes del formulario y publicaciones de la web.</p>
      <FormularioAcceso />
    </div>
  );
}
