/** Datos de la empresa. Todo lo que sale en cabecera, pie, contacto y datos estructurados. */
export const sitio = {
  nombre: 'Consultasa',
  lema: 'Valoración y consultoría inmobiliaria',
  descripcion:
    'Valoraciones inmobiliarias RICS, hipotecarias, fiscales y periciales en Cádiz y Madrid. Más de 20 años de experiencia, con valorador registrado RICS (MRICS).',
  email: 'info@consultasa.es',
  telefonos: [
    { etiqueta: 'Cádiz', numero: '+34 956 54 25 93' },
    { etiqueta: 'Madrid', numero: '+34 912 00 28 71' },
    { etiqueta: 'Móvil', numero: '+34 661 56 65 71' },
    { etiqueta: 'Móvil', numero: '+34 636 39 02 44' },
  ],
  oficinas: ['Cádiz', 'Madrid'],
  director: {
    nombre: 'Javier Naves Arambarri',
    cargo: 'Director',
    credenciales: [
      'Miembro de la Royal Institution of Chartered Surveyors (MRICS)',
      'Chartered Valuation Surveyor',
      'Valorador Registrado por RICS (RICS Registered Valuer), nº 6187623',
      'Arquitecto Técnico colegiado nº 1787 del COAAT de Cádiz',
      'Máster en Valoraciones Inmobiliarias por la UPC',
    ],
  },
};

export function telHref(numero: string) {
  return `tel:${numero.replace(/\s/g, '')}`;
}

export function siteUrl() {
  return (process.env.SITE_URL || 'https://www.consultasa.es').replace(/\/$/, '');
}

/** Modo propuesta: noindex, robots.txt bloqueando todo y aviso visible. Activo salvo que se ponga «false». */
export function modoPropuesta() {
  return process.env.MODO_PROPUESTA !== 'false';
}

export const navegacion = [
  { href: '/', texto: 'Inicio' },
  { href: '/quienes-somos', texto: 'Quiénes somos' },
  { href: '/servicios', texto: 'Servicios' },
  { href: '/publicaciones', texto: 'Publicaciones' },
  { href: '/contacto', texto: 'Contacto' },
];
