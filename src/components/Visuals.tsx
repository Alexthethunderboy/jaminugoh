'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import Slides from '@/components/Slides';
import Still from '@/components/Still';
import type { Slide } from '@/lib/slides';
import { useReducedMotion } from '@/lib/use-reduced-motion';

const SWIPE = 40;

interface VisualsProps {
  title: string;
  shots: Slide[];
  categories: string[];
}

/** A slideshow that flips to a contact sheet of every shot. */
export default function Visuals({ title, shots, categories }: VisualsProps) {
  const [category, setCategory] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [sound, setSound] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const from = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const playing = choice ?? !reduced;
  const shown = category ? shots.filter((shot) => shot.category === category) : shots;
  const count = shown.length;
  const shot = shown[index];

  const move = useCallback((step: number) => setIndex((i) => (i + step + count) % count), [count]);
  const next = useCallback(() => move(1), [move]);
  const flip = (open: boolean) => {
    setSheet(open);
    scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    if (sheet) return;
    const keys = (event: KeyboardEvent) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step || event.metaKey || event.altKey || event.ctrlKey) return;
      event.preventDefault();
      move(step);
    };
    addEventListener('keydown', keys);
    return () => removeEventListener('keydown', keys);
  }, [sheet, move]);

  // A swipe follows the finger; a click goes back on the left third and on elsewhere.
  const release = (event: PointerEvent<HTMLDivElement>) => {
    if (from.current === null) return;
    const moved = event.clientX - from.current;
    from.current = null;
    if (Math.abs(moved) > SWIPE) move(moved < 0 ? 1 : -1);
    else if (event.pointerType === 'mouse') move(event.clientX < innerWidth / 3 ? -1 : 1);
  };

  if (sheet) {
    return (
      <main className="sheet">
        <div className="bar">
          <h1>{title}</h1>
          <button type="button" className="btn" onClick={() => flip(false)}>Slideshow</button>
        </div>
        {categories.length > 1 && (
          <div className="filters" role="group" aria-label="Show">
            {[null, ...categories].map((name) => (
              <button key={name ?? 'all'} type="button" aria-pressed={category === name} onClick={() => { setCategory(name); setIndex(0); }}>{name ?? 'All'}</button>
            ))}
          </div>
        )}
        <ul className="frames">
          {shown.map((item, i) => (
            <li key={item.key} style={{ '--ratio': item.still ? item.still.width / item.still.height : ratios[item.key] ?? 16 / 9 } as CSSProperties}>
              <button type="button" aria-label={`Open ${item.name || `shot ${i + 1}`}`} onClick={() => { setIndex(i); flip(false); }}>
                <span className={item.still ? undefined : 'moving'}>
                  {item.still ? <Still still={item.still} alt="" sizes="33vw" />
                    // The poster keeps a prepared video light.
                    : <video src={item.preview ? undefined : `${item.videoUrl}#t=0.1`} poster={item.preview ? `/film/${item.preview}-poster.jpg` : undefined} preload="metadata" muted playsInline data-film onLoadedMetadata={({ currentTarget: v }) => setRatios((known) => ({ ...known, [item.key]: v.videoWidth / v.videoHeight }))} />}
                </span>
                <small><b>{i + 1}</b> {item.name}</small>
              </button>
            </li>
          ))}
        </ul>
      </main>
    );
  }

  return (
    <main className="projector" aria-roledescription="slideshow" aria-label={title}>
      <div className="stage-area" onPointerDown={(event) => { from.current = event.clientX; }} onPointerUp={release} onPointerCancel={() => { from.current = null; }}>
        <Slides slides={shown} index={index} playing={playing} sound={sound} onNext={next} />
      </div>
      <div className="panel">
        <div aria-live={playing ? 'off' : 'polite'}>
          <h1>{title}</h1>
          <p className="caption">{shot.name}</p>
          <p>{shot.detail && <span>{shot.detail}</span>}<span>{index + 1} / {count}</span></p>
        </div>
        <div className="controls">
          {shot.videoUrl && <button type="button" onClick={() => setSound(!sound)}>{sound ? 'Mute' : 'Sound on'}</button>}
          {count > 1 && <button type="button" onClick={() => move(-1)}>Previous</button>}
          {count > 1 && <button type="button" onClick={next}>Next</button>}
          <button type="button" onClick={() => setChoice(!playing)}>{playing ? 'Pause' : 'Play'}</button>
          <button type="button" className="btn" onClick={() => flip(true)}>All shots</button>
        </div>
      </div>
    </main>
  );
}
