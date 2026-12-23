import type { CSSProperties } from 'react';
import Link from 'next/link';
import Clip from '@/components/Clip';
import Scene from '@/components/Scene';
import Still from '@/components/Still';
import { clips } from '@/content/media';
import { creditFor, getFilms, getSettings, PERSON, sentence, type Film, type Group } from '@/lib/films';
import { resolveStill } from '@/lib/still';

export const revalidate = 30;

const groups: { key: Group; title: string }[] = [
  { key: 'directed', title: 'Also directed' },
  { key: 'shot', title: 'Shot' },
  { key: 'produced', title: 'Produced' },
];

const pairs = (films: Film[]) => films.flatMap((_, i) => (i % 2 ? [] : [films.slice(i, i + 2)]));

function Tile({ film }: { film: Film }) {
  const clip = clips[film.slug];
  const still = resolveStill(film.poster, film.posterUrl);
  const ratio = clip || !still ? 16 / 9 : still.width / still.height;

  return (
    <Link href={`/projects/${film.slug}`} style={{ '--ratio': ratio } as CSSProperties}>
      <span className="im">{clip ? <Clip {...clip} /> : still && <Still still={still} alt="" sizes="50vw" />}</span>
      <strong>{film.title}</strong>
      <small>{film.role}, {film.year}</small>
    </Link>
  );
}

export default async function Home() {
  const [films, settings] = await Promise.all([getFilms(), getSettings()]);
  const roles = sentence(settings?.roles ?? []);

  return (
    <>
      <header className="open">
        <div className="stage">
          <div className="half eng">
            <div className="pic"><Clip name="spire" label="The Crooked Spire, Chesterfield" eager /></div>
            <h1 className="name" aria-label={PERSON}><span>Jamin</span> <span>Ugoh</span></h1>
            <p className="place"><b><i>based in</i> England</b><span>Films about memory, identity and grief</span></p>
          </div>
          <div className="half nga">
            <div className="pic"><Clip name="lagos" label="Lagos from the air" eager /></div>
            <div className="name" aria-hidden="true"><span>Jamin</span> <span>Ugoh</span></div>
            <p className="place"><b><i>born in</i> Nigeria</b><span>{roles}</span></p>
          </div>
        </div>
      </header>
      <main>
        <div className="reel">
          {films.filter((film) => film.group === 'feature').map((film) => (
            <Scene key={film._id} film={film}>
              <p className="credit"><i>{creditFor(film.role)}</i> {PERSON}, {film.year}</p>
              {film.summary && <p>{film.summary}</p>}
              <Link className="btn" href={`/projects/${film.slug}`}>
                {film.youtubeUrl || film.videoUrl ? 'Watch the film' : 'About the film'}
                <span className="sr">: {film.title}</span>
              </Link>
            </Scene>
          ))}
        </div>
        <div className="work" id="work">
          {groups.map(({ key, title }) => {
            const group = films.filter((film) => film.group === key);
            return group.length > 0 && (
              <section key={key}>
                <h2 className="cut"><span>{title}</span></h2>
                {pairs(group).map((pair) => (
                  <div className="row" key={pair[0]._id}>{pair.map((film) => <Tile key={film._id} film={film} />)}</div>
                ))}
              </section>
            );
          })}
        </div>
        <dl className="roll">
          {films.map((film) => (
            <div key={film._id}><dt>{film.role.toLowerCase()}</dt><dd>{film.title}</dd></div>
          ))}
        </dl>
      </main>
    </>
  );
}
