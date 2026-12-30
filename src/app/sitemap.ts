import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { attractionPath, attractions, nearbyPath } from '@/lib/nearby';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url;
  const routes = [
    '',
    '/horario-como-llegar',
    nearbyPath,
    '/travel-map',
    '/fotos',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-settings',
    ...attractions.map((place) => attractionPath(place.slug)),
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
  }

  return sitemap;
}
