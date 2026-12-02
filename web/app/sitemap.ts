import type { MetadataRoute } from 'next';
import { publicacionesVisibles } from '@/lib/publicaciones.ts';
import { servicios } from '@/lib/servicios.ts';
import { siteUrl } from '@/lib/sitio.ts';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const fijas = ['', '/quienes-somos', '/servicios', '/publicaciones', '/contacto'].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: 'monthly' as const,
    priority: p === '' ? 1 : 0.8,
  }));
  const deServicios = servicios.map((s) => ({ url: `${base}/servicios/${s.slug}`, changeFrequency: 'yearly' as const, priority: 0.9 }));
  let dePublicaciones: MetadataRoute.Sitemap = [];
  try {
    dePublicaciones = (await publicacionesVisibles()).map((p) => ({
      url: `${base}/publicaciones/${p.slug}`,
      lastModified: p.actualizadoEn,
      priority: 0.6,
    }));
  } catch (e) {
    console.error('sitemap: no se pudieron leer las publicaciones', e);
  }
  return [...fijas, ...deServicios, ...dePublicaciones];
}
