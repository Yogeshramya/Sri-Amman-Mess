import type { MetadataRoute } from 'next';
import { getSiteBaseUrl } from '@/lib/seo';

const ROUTES = [
  '',
  '/breakfast',
  '/veg-meals',
  '/non-veg-meals',
  '/fish-fry',
  '/menu',
  '/about',
  '/gallery',
  '/contact',
  '/privacy-policy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteBaseUrl();
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    const enUrl = `${baseUrl}/en${route}`;
    const taUrl = `${baseUrl}/ta${route}`;
    const priority =
      route === ''
        ? 1.0
        : route === '/menu' ||
            route === '/fish-fry' ||
            route === '/breakfast' ||
            route === '/veg-meals' ||
            route === '/non-veg-meals'
          ? 0.9
          : 0.7;

    for (const locale of ['en', 'ta'] as const) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified,
        changeFrequency: route === '' || route === '/menu' ? 'weekly' : 'monthly',
        priority,
        alternates: {
          languages: {
            en: enUrl,
            ta: taUrl,
          },
        },
      });
    }
  }

  return entries;
}
