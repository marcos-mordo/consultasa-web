import type { NextConfig } from 'next';

/** Direcciones de la web antigua (Joomla) → nuevas, con 301 para conservar el posicionamiento. */
const antiguas: Array<[string, string]> = [
  ['/index.php', '/'],
  ['/index.php/quienes-somos', '/quienes-somos'],
  ['/index.php/servicios', '/servicios'],
  ['/index.php/servicios/valoraciones', '/servicios'],
  ['/index.php/servicios/valoraciones/valoraciones-rics', '/servicios/valoraciones-rics'],
  ['/index.php/servicios/valoraciones/valoraciones-hipotecarias', '/servicios/valoraciones-hipotecarias'],
  ['/index.php/servicios/valoraciones/valoraciones-otras', '/servicios/otras-valoraciones'],
  ['/index.php/servicios/consultoria', '/servicios/consultoria-tecnica'],
  ['/index.php/actualidad', '/publicaciones'],
  ['/index.php/contacta', '/contacto'],
];

const seguridad = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
];

const nextConfig: NextConfig = {
  // Servidor autónomo para el contenedor de producción (ver Dockerfile).
  output: 'standalone',
  poweredByHeader: false,
  serverExternalPackages: ['@electric-sql/pglite'],
  async redirects() {
    return [
      ...antiguas.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Cualquier otra URL antigua de Joomla (componentes, feeds, etc.) va a la portada.
      { source: '/index.php/:resto*', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: seguridad }];
  },
};

export default nextConfig;
