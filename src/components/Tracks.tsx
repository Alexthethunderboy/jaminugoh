'use client';

import { useRef } from 'react';
import Still from '@/components/Still';
import type { StillSource } from '@/lib/still';

export interface TrackItem {
  id: string;
  title: string;
  detail: string;
  cover: StillSource | null;
  audioUrl: string | null;
  listenUrl: string | null;
}

/** Tracks with a player each. Starting one pauses the one before. */
export default function Tracks({ tracks }: { tracks: TrackItem[] }) {
  const current = useRef<HTMLAudioElement>(null);
  const started = (audio: HTMLAudioElement) => {
    if (current.current !== audio) current.current?.pause();
    current.current = audio;
  };

  return (
    <ol className="tracks">
      {tracks.map(({ id, title, detail, cover, audioUrl, listenUrl }) => (
        <li key={id}>
          {cover && <Still still={cover} alt="" sizes="240px" />}
          <div>
            <h2>{title}</h2>
            {detail && <p>{detail}</p>}
            {audioUrl && <audio src={audioUrl} aria-label={title} controls preload="none" onPlay={(event) => started(event.currentTarget)} />}
            {listenUrl && <p><a href={listenUrl} target="_blank" rel="noopener noreferrer">Listen on {new URL(listenUrl).hostname.replace(/^(www|open|music)\./, '')}</a></p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
