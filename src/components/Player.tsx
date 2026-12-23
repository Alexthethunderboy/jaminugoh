'use client';

import { useState, type ReactNode } from 'react';

interface PlayerProps {
  title: string;
  youtubeId: string | null;
  videoUrl: string | null;
  /** The still shown until the film starts. */
  children?: ReactNode;
}

/** Loads the full film only after the visitor asks for it. */
export default function Player({ title, youtubeId, videoUrl, children }: PlayerProps) {
  const [playing, setPlaying] = useState(false);

  if (playing && youtubeId) {
    return (
      <iframe
        ref={(frame) => frame?.focus()}
        className="player"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }
  if (playing && videoUrl) return <video className="player" src={videoUrl} title={title} controls autoPlay playsInline data-film />;

  return (
    <button type="button" className="start" onClick={() => setPlaying(true)}>
      {children}
      <span className="btn">Watch the film</span>
    </button>
  );
}
