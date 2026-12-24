import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Motion from '@/components/Motion';
import { getFilms, getSettings } from '@/lib/films';
import { SITE_URL } from '@/lib/site';

export const revalidate = 30;

// Sofia Sans, SIL Open Font License. Bundled so builds never wait on Google Fonts.
const text = localFont({ variable: '--font-text', src: '../../fonts/sofia-sans-400.woff2', weight: '400' });
const caps = localFont({
  variable: '--font-caps',
  src: [
    { path: '../../fonts/sofia-sans-extra-condensed-500.woff2', weight: '500' },
    { path: '../../fonts/sofia-sans-extra-condensed-700.woff2', weight: '700' },
    { path: '../../fonts/sofia-sans-extra-condensed-800.woff2', weight: '800' },
  ],
});

const description = 'Jamin Ugoh is a Nigerian-born writer, director, producer and musician based in England, making films about memory, identity and grief.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Jamin Ugoh, writer and director', template: '%s, Jamin Ugoh' },
  description,
  openGraph: { siteName: 'Jamin Ugoh', locale: 'en_GB', type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  // CMS errors are thrown on purpose: Next.js then keeps serving the last good page.
  const [films, settings] = await Promise.all([getFilms(), getSettings()]);
  const watch = films.find((film) => film.group === 'feature' && film.youtubeUrl) ?? null;

  return (
    <html lang="en" className={`${text.variable} ${caps.variable}`}>
      <body>
        <Header
          watch={watch && { title: watch.title, slug: watch.slug }}
          hasVisuals={settings?.hasVisuals ?? false}
          hasMusic={settings?.hasMusic ?? false}
        />
        {children}
        <Footer settings={settings} />
        <Motion />
      </body>
    </html>
  );
}
