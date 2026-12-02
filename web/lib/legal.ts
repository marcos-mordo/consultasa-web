/**
 * Datos legales del titular. PENDIENTES de confirmar por Consultasa (ver PENDIENTES.md):
 * mientras falten, las páginas legales muestran el aviso «pendiente».
 */
export const titular = {
  razonSocial: '', // p. ej. «Consultasa Valoraciones, S.L.»
  nif: '',
  domicilio: '',
  registro: '', // datos del Registro Mercantil, si es sociedad
  email: 'info@consultasa.es',
};

export function dato(valor: string) {
  return valor || '[pendiente de completar]';
}
