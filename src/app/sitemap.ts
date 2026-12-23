import type { MetadataRoute } from 'next';
import { getFilms } from '@/lib/films';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const films = await getFilms();
  return ['', '/about', ...films.map(({ slug }) => `/projects/${slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
