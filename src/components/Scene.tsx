import type { CSSProperties, ReactNode } from 'react';
import Clip from '@/components/Clip';
import Still from '@/components/Still';
import { clips } from '@/content/media';
import type { Film } from '@/lib/films';
import { resolveStill, wideStill } from '@/lib/still';

interface SceneProps {
  film: Film;
  /** The opening of a film page, rather than a scene on the home page. */
  opening?: boolean;
  children?: ReactNode;
}

/** One film filling the screen. */
export default function Scene({ film, opening = false, children }: SceneProps) {
  const clip = clips[film.slug];
  // A film page without footage opens on its title alone: posters carry their own lettering.
  const still = clip ? null : wideStill(film.poster) ?? (opening ? null : resolveStill(film.poster, film.posterUrl));
  const words = film.title.split(/\s+/);
  const size = { '--letters': Math.max(...words.map((w) => w.length)), '--words': words.length } as CSSProperties;
  const Title = opening ? 'h1' : 'h2';
  const Wrapper = opening ? 'header' : 'section';
  const look = [opening && (clip || still ? 'solo' : 'plain'), still && 'still', clip?.bright && 'bright'].filter(Boolean).join(' ');

  return (
    <Wrapper className={`scene ${look}`}>
      {(clip || still) && (
        <div className="shot">
          {clip ? <Clip {...clip} eager={opening} /> : still && <Still still={still} alt="" sizes="100vw" eager={opening} />}
        </div>
      )}
      <div className="say">
        <Title className="cut" style={size}><span>{film.title}</span></Title>
        {children && <div>{children}</div>}
      </div>
    </Wrapper>
  );
}
