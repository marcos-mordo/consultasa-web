import type { MetadataRoute } from 'next';
import { modoPropuesta, siteUrl } from '@/lib/sitio.ts';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  if (modoPropuesta()) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
