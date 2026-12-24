import type { MetadataRoute } from 'next';
import { getFilms, getSettings } from '@/lib/films';
import { SITE_URL } from '@/lib/site';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [films, settings] = await Promise.all([getFilms(), getSettings()]);
  const sections = [settings?.hasVisuals && '/visual-expressions', settings?.hasMusic && '/music'].filter((path) => typeof path === 'string');
  return ['', '/about', ...sections, ...films.map(({ slug }) => `/projects/${slug}`)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
