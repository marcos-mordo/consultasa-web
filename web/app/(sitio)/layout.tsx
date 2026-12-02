import { Cabecera } from '@/components/Cabecera.tsx';
import { AvisoPropuesta } from '@/components/Comunes.tsx';
import { Pie } from '@/components/Pie.tsx';
import { modoPropuesta } from '@/lib/sitio.ts';

export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-50 bg-white px-4 py-2 font-semibold text-marino focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Saltar al contenido
      </a>
      {modoPropuesta() && <AvisoPropuesta />}
      <Cabecera />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <Pie />
    </>
  );
}
