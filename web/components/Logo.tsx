/** Logotipo provisional (monograma + nombre). Sustituir por el logotipo oficial cuando el cliente lo facilite. */
export function Logo({ claro = false, lemaClass = 'block' }: { claro?: boolean; lemaClass?: string }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="2" fill={claro ? '#fff' : '#1b3a5c'} />
        <path
          d="M27.5 13.2A9.5 9.5 0 1 0 27.5 26.8"
          fill="none"
          stroke={claro ? '#1b3a5c' : '#fff'}
          strokeWidth="3.2"
          strokeLinecap="square"
        />
        <rect x="24.5" y="18.4" width="6" height="3.2" fill="#c9a55a" />
      </svg>
      <span className="leading-none">
        <span className={`block font-serif text-xl font-semibold tracking-wide ${claro ? 'text-white' : 'text-tinta'}`}>
          CONSULTASA
        </span>
        <span className={`mt-1 ${lemaClass} text-[0.68rem] tracking-[0.14em] uppercase ${claro ? 'text-white/70' : 'text-gris'}`}>
          Valoración y consultoría inmobiliaria
        </span>
      </span>
    </span>
  );
}
