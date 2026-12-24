'use client';

import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import Still from '@/components/Still';
import type { StillSource } from '@/lib/still';

export interface GalleryItem {
  key: string;
  caption: string;
  still: StillSource | null;
  videoUrl: string | null;
}

interface Row {
  items: { item: GalleryItem; index: number; ratio: number }[];
  ratio: number;
}

/** Fills each row until it is about as wide as the screen, so every shot keeps its own shape. */
function rowsOf(items: GalleryItem[], videoRatios: Record<string, number>) {
  const rows: Row[] = [];
  items.forEach((item, index) => {
    const ratio = item.still ? item.still.width / item.still.height : videoRatios[item.key] ?? 16 / 9;
    const last = rows.at(-1);
    if (last && last.ratio < 2.2) {
      last.items.push({ item, index, ratio });
      last.ratio += ratio;
    } else rows.push({ items: [{ item, index, ratio }], ratio });
  });
  // A narrow shot left alone at the end joins the row above.
  if (rows.length > 1 && rows[rows.length - 1].ratio < 1.2) {
    const [above, alone] = rows.splice(-2);
    rows.push({ items: [...above.items, ...alone.items], ratio: above.ratio + alone.ratio });
  }
  return rows;
}

/** Photos and videos in one grid, sharing one full-screen viewer. */
export default function Gallery({ title, items }: { title: string; items: GalleryItem[] }) {
  const screen = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [videoRatios, setVideoRatios] = useState<Record<string, number>>({});

  // The Studio does not record a video's shape, so the browser reads it from the file.
  const measure = (key: string, video: HTMLVideoElement | null) => {
    if (!video?.videoWidth) return;
    const ratio = video.videoWidth / video.videoHeight;
    setVideoRatios((known) => (known[key] === ratio ? known : { ...known, [key]: ratio }));
  };
  const videoAt = (index: number) => strip.current?.children[index]?.querySelector('video');
  /** Pauses every video except the one on screen. */
  const settle = (shown = -1) => items.forEach((_, i) => { if (i !== shown) videoAt(i)?.pause(); });

  const open = (index: number) => {
    const view = strip.current;
    screen.current?.showModal();
    view?.scrollTo({ left: index * view.clientWidth, behavior: 'instant' });
    view?.focus();
    videoAt(index)?.play().catch(() => { /* The controls remain if the browser blocks playback. */ });
  };
  const move = (step: number) => strip.current?.scrollBy({ left: step * strip.current.clientWidth });
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    // Inside a video the arrows seek.
    if (!step || event.target instanceof HTMLVideoElement) return;
    event.preventDefault();
    move(step);
  };

  return (
    <>
      {rowsOf(items, videoRatios).map((row) => (
        <div className="row shots" key={row.items[0].item.key} style={{ '--sum': row.ratio } as CSSProperties}>
          {row.items.map(({ item, index, ratio }) => (
            <figure key={item.key} style={{ '--ratio': ratio } as CSSProperties}>
              <button
                type="button"
                className={item.still ? 'im' : 'im moving'}
                aria-label={`${item.still ? 'Enlarge' : 'Play'}: ${item.caption || title}`}
                onClick={() => open(index)}
              >
                {item.still ? (
                  <Still still={item.still} alt="" sizes={`${Math.ceil((ratio / row.ratio) * 100)}vw`} />
                ) : (
                  // The time fragment makes iPhones show a first frame.
                  <video
                    ref={(video) => measure(item.key, video)}
                    src={`${item.videoUrl}#t=0.1`}
                    onLoadedMetadata={(event) => measure(item.key, event.currentTarget)}
                    preload="metadata"
                    muted
                    playsInline
                    data-film
                  />
                )}
              </button>
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ))}
      <dialog ref={screen} className="screen" aria-label={title} onKeyDown={keys} onClose={() => settle()}>
        <button type="button" className="close" onClick={() => screen.current?.close()}>Close</button>
        <div
          className="strip"
          ref={strip}
          tabIndex={-1}
          onScroll={({ currentTarget }) => settle(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))}
        >
          {items.map((item, i) => (
            <figure key={item.key}>
              {item.still
                ? <Still still={item.still} alt={item.caption || `${title}, photo ${i + 1}`} sizes="100vw" />
                : <video src={item.videoUrl ?? undefined} aria-label={item.caption || title} controls preload="none" playsInline data-film />}
              <figcaption>{item.caption} <span>{i + 1} / {items.length}</span></figcaption>
            </figure>
          ))}
        </div>
        {items.length > 1 && (
          <p className="step">
            <button type="button" onClick={() => move(-1)}>Previous</button>
            <button type="button" onClick={() => move(1)}>Next</button>
          </p>
        )}
      </dialog>
    </>
  );
}
