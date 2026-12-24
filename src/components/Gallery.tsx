'use client';

import { useRef, type CSSProperties, type KeyboardEvent } from 'react';
import Still from '@/components/Still';
import type { StillSource } from '@/lib/still';

export interface GalleryItem {
  key: string;
  caption: string;
  still: StillSource | null;
  clipUrl: string | null;
}

const ratioOf = ({ still }: GalleryItem) => (still ? still.width / still.height : 16 / 9);

/** Fills each row until it is about as wide as the screen, so every photo keeps its own shape. */
function rowsOf(items: GalleryItem[]) {
  const rows: { items: GalleryItem[]; ratio: number }[] = [];
  for (const item of items) {
    const last = rows.at(-1);
    if (last && last.ratio < 2.2) {
      last.items.push(item);
      last.ratio += ratioOf(item);
    } else rows.push({ items: [item], ratio: ratioOf(item) });
  }
  // A narrow photo left alone at the end joins the row above.
  if (rows.length > 1 && rows[rows.length - 1].ratio < 1.2) {
    const [above, alone] = rows.splice(-2);
    rows.push({ items: [...above.items, ...alone.items], ratio: above.ratio + alone.ratio });
  }
  return rows;
}

export default function Gallery({ title, items }: { title: string; items: GalleryItem[] }) {
  const screen = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const photos = items.filter((item) => item.still);

  const open = (index: number) => {
    screen.current?.showModal();
    strip.current?.scrollTo({ left: index * strip.current.clientWidth, behavior: 'instant' });
    strip.current?.focus();
  };
  const move = (step: number) => strip.current?.scrollBy({ left: step * strip.current.clientWidth });
  const keys = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    move(step);
  };

  return (
    <>
      {rowsOf(items).map((row) => (
        <div className="row shots" key={row.items[0].key} style={{ '--sum': row.ratio } as CSSProperties}>
          {row.items.map((item) => (
            <figure key={item.key} style={{ '--ratio': ratioOf(item) } as CSSProperties}>
              {item.still ? (
                <button type="button" className="im" aria-label={`Enlarge: ${item.caption || title}`} onClick={() => open(photos.indexOf(item))}>
                  <Still still={item.still} alt="" sizes={`${Math.ceil((ratioOf(item) / row.ratio) * 100)}vw`} />
                </button>
              ) : item.clipUrl && (
                // The time fragment makes iPhones show a first frame.
                <video src={`${item.clipUrl}#t=0.1`} aria-label={item.caption || title} controls preload="metadata" playsInline data-film />
              )}
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ))}
      <dialog ref={screen} className="screen" aria-label={title} onKeyDown={keys}>
        <button type="button" className="close" onClick={() => screen.current?.close()}>Close</button>
        <div className="strip" ref={strip} tabIndex={-1}>
          {photos.map((item, i) => (
            <figure key={item.key}>
              {item.still && <Still still={item.still} alt={item.caption || `${title}, photo ${i + 1}`} sizes="100vw" />}
              <figcaption>{item.caption} <span>{i + 1} / {photos.length}</span></figcaption>
            </figure>
          ))}
        </div>
        {photos.length > 1 && (
          <p className="step">
            <button type="button" onClick={() => move(-1)}>Previous</button>
            <button type="button" onClick={() => move(1)}>Next</button>
          </p>
        )}
      </dialog>
    </>
  );
}
