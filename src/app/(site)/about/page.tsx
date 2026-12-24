import type { Metadata } from 'next';
import { PortableText } from '@portabletext/react';
import Still from '@/components/Still';
import { getSettings, PERSON } from '@/lib/films';
import { resolveStill } from '@/lib/still';

export const revalidate = 60;

export const metadata: Metadata = { title: 'About', alternates: { canonical: '/about' } };

export default async function AboutPage() {
  const settings = await getSettings();
  const portrait = resolveStill(settings?.headshot ?? null, null);
  const partners = settings?.clientRoster ?? [];

  return (
    <main className="about">
      <div className="por">{portrait && <Still still={portrait} alt={`Portrait of ${PERSON}`} sizes="50vw" eager />}</div>
      <div>
        <h1>Two homes, one archive</h1>
        {settings?.bio && <PortableText value={settings.bio} />}
        <p>Earlier films credit him as Benjamin Ugoh.</p>
        {partners.length > 0 && (
          <>
            <h2>Worked with</h2>
            <ul>{partners.map((partner) => <li key={partner}>{partner}</li>)}</ul>
          </>
        )}
      </div>
    </main>
  );
}
