'use client';

import { useRef, useState } from 'react';

interface WatchProps {
  title: string;
  label: string;
  youtubeId: string | null;
  videoUrl: string | null;
}

/** Opens the film over the whole screen. Nothing loads until the visitor asks for it. */
export default function Watch({ title, label, youtubeId, videoUrl }: WatchProps) {
  const screen = useRef<HTMLDialogElement>(null);
  const held = useRef<HTMLVideoElement[]>([]);
  const [playing, setPlaying] = useState(false);

  const open = () => {
    // Background clips rest while the film plays.
    held.current = [...document.querySelectorAll<HTMLVideoElement>('video:not([data-film])')].filter((clip) => !clip.paused);
    held.current.forEach((clip) => clip.pause());
    screen.current?.showModal();
    setPlaying(true);
  };
  const closed = () => {
    setPlaying(false);
    held.current.forEach((clip) => clip.play().catch(() => { /* The browser may keep it paused. */ }));
  };

  return (
    <>
      <button type="button" className="btn" onClick={open}>{label}<span className="sr">: {title}</span></button>
      <dialog ref={screen} className="screen" aria-label={title} onClose={closed}>
        <button type="button" className="close" onClick={() => screen.current?.close()}>Close</button>
        {playing && (youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : videoUrl && <video src={videoUrl} title={title} controls autoPlay playsInline data-film />)}
      </dialog>
    </>
  );
}
