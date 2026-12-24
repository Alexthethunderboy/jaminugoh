import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Tracks from '@/components/Tracks';
import { getTracks, PERSON } from '@/lib/films';
import { resolveStill } from '@/lib/still';

export const revalidate = 60;

export const metadata: Metadata = { title: 'Music', description: `Music written and recorded by ${PERSON}.`, alternates: { canonical: '/music' } };

export default async function MusicPage() {
  const tracks = await getTracks();
  if (!tracks.length) notFound();

  return (
    <>
      <header className="scene plain">
        <div className="say"><h1 className="cut" style={{ '--letters': 5, '--words': 1 } as CSSProperties}><span>Music</span></h1></div>
      </header>
      <main>
        <Tracks
          tracks={tracks.map(({ _id, title, category, year, duration, cover, audioUrl, listenUrl }) => ({
            id: _id, title, audioUrl, listenUrl, cover: resolveStill(cover, null), detail: [category, year, duration].filter(Boolean).join(', '),
          }))}
        />
      </main>
    </>
  );
}
