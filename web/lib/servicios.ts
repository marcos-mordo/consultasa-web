/**
 * Contenido de las páginas de servicios, recuperado de la web antigua y ordenado.
 * Cada bloque es un párrafo, una lista o una lista numerada.
 */
export type Bloque =
  | { tipo: 'p'; texto: string }
  | { tipo: 'h'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'numerada'; items: string[] };

export type Servicio = {
  slug: string;
  titulo: string;
  corto: string;
  resumen: string;
  metaDescripcion: string;
  destacados: string[];
  bloques: Bloque[];
};

export const servicios: Servicio[] = [
  {
    slug: 'valoraciones-rics',
    titulo: 'Valoraciones RICS',
    corto: 'RICS',
    resumen:
      'Valoraciones conforme a los estándares de la Royal Institution of Chartered Surveyors, el distintivo de valoración más reconocido a nivel internacional.',
    metaDescripcion:
      'Valoraciones inmobiliarias RICS (Red Book) por un Valorador Registrado RICS: valor de mercado, renta de mercado, valor de inversión y valor razonable.',
    destacados: ['Valorador Registrado RICS', 'Estándares IVS', 'Inversores internacionales'],
    bloques: [
      {
        tipo: 'p',
        texto:
          'Realizamos valoraciones bajo el distintivo de la **Royal Institution of Chartered Surveyors (RICS)**. Javier Naves Arambarri es miembro RICS en Valoración (MRICS), Chartered Valuation Surveyor y Valorador Registrado por RICS, con el nº 6187623.',
      },
      {
        tipo: 'p',
        texto:
          'Estas valoraciones son especialmente demandadas por los mercados internacionales. Se realizan conforme a las normas profesionales de valoración de RICS, alineadas con las directrices del **International Valuation Standards Council (IVSC)**.',
      },
      { tipo: 'h', texto: 'El IVSC y los estándares internacionales' },
      {
        tipo: 'p',
        texto:
          'El IVSC es el organismo internacional que establece los estándares de valoración, de informe y de revelación de información. Su finalidad es ofrecer una hoja de ruta para la buena práctica de los valoradores de todo el mundo. Entre sus objetivos están:',
      },
      {
        tipo: 'lista',
        items: [
          'Crear y mantener procesos de valoración internacionales, transparentes y estandarizados.',
          'Desarrollar estándares de valoración efectivos, de calidad, comprensibles, prácticos y que protejan el interés público.',
          'Identificar las diferencias locales o regionales respecto a los estándares internacionales y trabajar por su armonización.',
          'Contribuir al desarrollo global de la profesión de valorador, promoviendo metodologías de calidad.',
          'Ser la voz internacional de los profesionales de la valoración.',
        ],
      },
      {
        tipo: 'p',
        texto:
          'Sus directrices son respetadas por los principales organismos reguladores. En julio de 2008, la Comisión Nacional del Mercado de Valores (CNMV) publicó sus recomendaciones para sociedades de valoración y empresas inmobiliarias, indicando que un informe de valoración debe cumplir los requerimientos de las IVS y las IFRS.',
      },
      { tipo: 'h', texto: 'Qué ofrece una valoración RICS' },
      {
        tipo: 'numerada',
        items: [
          'Coherencia en el enfoque y comprensión del proceso de valoración y, por tanto, del valor obtenido.',
          'Opiniones de valor creíbles y coherentes, emitidas por valoradores con la formación, cualificación y experiencia adecuadas.',
          'Independencia, objetividad y transparencia en el enfoque del valorador.',
          'Claridad en las condiciones de contratación, incluidos los asuntos a tratar y la información a revelar.',
          'Claridad en la base de valoración y en los supuestos y consideraciones relevantes.',
          'Claridad en el informe, con la revelación adecuada de los asuntos pertinentes cuando la valoración pueda ser utilizada por un tercero.',
        ],
      },
      { tipo: 'h', texto: 'Bases de valoración' },
      {
        tipo: 'p',
        texto:
          'Según la carta de instrucciones del cliente se determina la base de valoración, junto con cualquier supuesto o supuesto especial que corresponda. Las bases de valoración definidas por las normas RICS son:',
      },
      { tipo: 'numerada', items: ['Valor de mercado', 'Renta de mercado', 'Valor de inversión', 'Valor razonable'] },
    ],
  },
  {
    slug: 'valoraciones-hipotecarias',
    titulo: 'Valoraciones hipotecarias',
    corto: 'Hipotecarias',
    resumen:
      'Tasaciones con finalidad hipotecaria y financiera conforme a la Orden ECO/805/2003, como tasador colaborador de una sociedad homologada por el Banco de España.',
    metaDescripcion:
      'Tasaciones hipotecarias según la Orden ECO/805/2003 para préstamos, entidades aseguradoras, instituciones de inversión colectiva y fondos de pensiones.',
    destacados: ['Orden ECO/805/2003', 'Sociedad homologada por el Banco de España'],
    bloques: [
      {
        tipo: 'p',
        texto:
          'Las valoraciones hipotecarias se realizan como tasador colaborador de **Valoraciones y Tasaciones Hipotecarias (VTH)**, sociedad de tasación homologada por el Banco de España.',
      },
      {
        tipo: 'p',
        texto:
          'Se rigen por la **Orden ECO/805/2003, de 27 de marzo**, sobre normas de valoración de bienes inmuebles y de determinados derechos para ciertas finalidades financieras.',
      },
      { tipo: 'h', texto: 'Ámbitos de aplicación' },
      {
        tipo: 'numerada',
        items: [
          'Garantía hipotecaria de créditos o préstamos que formen o vayan a formar parte de la cartera de cobertura de títulos hipotecarios.',
          'Cobertura de las provisiones técnicas de las entidades aseguradoras.',
          'Determinación del patrimonio de las instituciones de inversión colectiva inmobiliarias.',
          'Determinación del patrimonio inmobiliario de los fondos de pensiones.',
        ],
      },
    ],
  },
  {
    slug: 'otras-valoraciones',
    titulo: 'Valoraciones fiscales, periciales y de mercado',
    corto: 'Otras valoraciones',
    resumen:
      'Valoraciones para compraventa, fiscalidad, herencias, procedimientos ante la Agencia Tributaria, contabilidad y urbanismo, firmadas por Arquitecto Técnico colegiado.',
    metaDescripcion:
      'Valoraciones de compraventa, fiscales, catastrales, periciales contradictorias, ITP-AJD, Sucesiones y Donaciones, contables y urbanísticas en Cádiz y Madrid.',
    destacados: ['Tasación pericial contradictoria', 'ITP-AJD y Sucesiones', 'Valor de mercado'],
    bloques: [
      {
        tipo: 'p',
        texto:
          'Realizamos valoraciones para otras finalidades como **Arquitecto Técnico colegiado nº 1787** del Colegio Oficial de Aparejadores y Arquitectos Técnicos de Cádiz.',
      },
      { tipo: 'h', texto: 'Finalidades' },
      {
        tipo: 'lista',
        items: [
          'Compraventa',
          'Valoraciones fiscales y catastrales',
          'Tasaciones periciales contradictorias ante la Agencia Tributaria',
          'Impuesto de Transmisiones Patrimoniales y Actos Jurídicos Documentados',
          'Impuesto de Sucesiones y Donaciones',
          'Valoraciones a efectos contables',
          'Valor de mercado y renta de mercado',
          'Inversiones y liquidación de activos',
          'Valoraciones urbanísticas',
          'Concesiones administrativas y derechos de superficie',
          'Derechos reales',
        ],
      },
      { tipo: 'h', texto: 'Tipos de inmueble' },
      {
        tipo: 'lista',
        items: [
          'Viviendas',
          'Oficinas',
          'Locales comerciales',
          'Inmuebles ligados a explotaciones económicas',
          'Naves industriales',
          'Solares y suelos en desarrollo',
        ],
      },
    ],
  },
  {
    slug: 'consultoria-tecnica',
    titulo: 'Consultoría y servicios técnicos',
    corto: 'Consultoría',
    resumen:
      'Un equipo de economistas, arquitectos, arquitectos técnicos y juristas para proyectos, direcciones de obra, informes periciales, due diligence y consultoría inmobiliaria.',
    metaDescripcion:
      'Due diligence técnica y legal, informes periciales, ITE, certificados de eficiencia energética, licencias de actividad y direcciones de obra en Cádiz y Madrid.',
    destacados: ['Due diligence', 'Informes periciales', 'Direcciones de obra'],
    bloques: [
      {
        tipo: 'p',
        texto:
          'Contamos con un amplio equipo de colaboradores —**economistas, arquitectos, arquitectos técnicos y licenciados en Derecho**— que nos permite acompañar al cliente más allá de la valoración.',
      },
      { tipo: 'h', texto: 'Servicios' },
      {
        tipo: 'lista',
        items: [
          'Proyectos inmobiliarios',
          'Direcciones de obra y de ejecución de obra: residencial, retail e industrial',
          'Informes periciales',
          'Certificados técnicos',
          'Certificados de eficiencia energética',
          'Inspección Técnica de Edificios (ITE)',
          'Licencias de actividad',
          'Due diligence técnica y legal',
          'Estudios para la adquisición de inmuebles',
          'Consultoría inmobiliaria y legal',
        ],
      },
    ],
  },
];

export function servicioPorSlug(slug: string) {
  return servicios.find((s) => s.slug === slug);
}
