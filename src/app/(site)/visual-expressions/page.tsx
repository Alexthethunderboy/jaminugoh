import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Clip from '@/components/Clip';
import Gallery from '@/components/Gallery';
import WatchFilm from '@/components/WatchFilm';
import { getFilms, getVisualSets, PERSON } from '@/lib/films';
import { resolveStill } from '@/lib/still';

export const revalidate = 60;

const TITLE = 'Visual Expressions';
const description = `Landscapes, buildings and nature, photographed and filmed by ${PERSON}.`;

export const metadata: Metadata = { title: TITLE, description, alternates: { canonical: '/visual-expressions' } };

export default async function VisualExpressionsPage() {
  const [films, sets] = await Promise.all([getFilms(), getVisualSets()]);
  if (!sets.length) notFound();
  const volumes = films.filter((film) => film.title.startsWith(TITLE));

  return (
    <>
      <header className="scene solo bright">
        <div className="shot"><Clip name="ve" label="Trees against a grey sky" eager /></div>
        <div className="say">
          <h1 className="cut" style={{ '--letters': 11, '--words': 2 } as CSSProperties}><span>{TITLE}</span></h1>
          <div>
            <p>{description}</p>
            {volumes.map((film) => <WatchFilm key={film._id} film={film} label={`Watch ${film.title.slice(TITLE.length).trim()}`} />)}
          </div>
        </div>
      </header>
      <main className="work">
        {sets.map((set) => (
          <section key={set._id}>
            <h2 className="cut"><span>{set.title}</span></h2>
            {set.intro && <p className="intro">{set.intro}</p>}
            <Gallery
              title={set.title}
              items={set.shots.map(({ _key, caption, photo, videoUrl }) => ({ key: _key, caption: caption ?? '', still: resolveStill(photo, null), videoUrl }))}
            />
          </section>
        ))}
      </main>
    </>
  );
}
