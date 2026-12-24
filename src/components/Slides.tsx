'use client';

import { useEffect, useRef, useState } from 'react';
import Clip from '@/components/Clip';
import Still from '@/components/Still';
import type { Slide } from '@/lib/slides';

const PHOTO = 7;
const LONGEST_SILENT_VIDEO = 20;

interface SlidesProps {
  slides: Slide[];
  index: number;
  playing: boolean;
  sound?: boolean;
  onNext: () => void;
}

/** The picture itself: one shot on screen, its neighbours loaded and waiting. */
export default function Slides({ slides, index, playing, sound = false, onNext }: SlidesProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [lengths, setLengths] = useState<Record<string, number>>({});
  const [shapes, setShapes] = useState<Record<string, number>>({});
  const count = slides.length;
  const near = [...new Set([index, (index + 1) % count, (index - 1 + count) % count])];
  const { key, still } = slides[index];

  const read = (id: string, video: HTMLVideoElement) => {
    if (!video.videoWidth) return;
    setLengths((known) => ({ ...known, [id]: video.duration }));
    setShapes((known) => ({ ...known, [id]: video.videoWidth / video.videoHeight }));
  };

  // A video can load before React listens for it, so ask it to report again.
  useEffect(() => {
    stage.current?.querySelectorAll('video').forEach((video) => {
      if (video.readyState) video.dispatchEvent(new Event('loadedmetadata'));
    });
  }, []);

  useEffect(() => {
    stage.current?.querySelectorAll('video').forEach((video) => {
      const on = Boolean(video.closest('[data-on]'));
      video.muted = !(on && sound);
      if (on && playing) video.play().catch(() => { /* The first frame stays if the browser blocks playback. */ });
      else video.pause();
    });
  }, [key, playing, sound]);

  // Photos stay a moment. Videos play through, or for a while when silent; short ones repeat.
  const length = lengths[key] ?? LONGEST_SILENT_VIDEO;
  const stay = still ? PHOTO : Math.max(PHOTO, sound ? length : Math.min(length, LONGEST_SILENT_VIDEO));
  useEffect(() => {
    if (!playing || count < 2) return;
    const timer = setTimeout(onNext, stay * 1000);
    return () => clearTimeout(timer);
  }, [key, playing, stay, count, onNext]);

  return (
    <div className="slides" ref={stage} data-still={playing ? undefined : ''}>
      {near.map((i) => {
        const slide = slides[i];
        const on = i === index;
        const ratio = slide.still ? slide.still.width / slide.still.height : shapes[slide.key] ?? 16 / 9;
        return (
          <div key={slide.key} data-on={on ? '' : undefined} data-tall={ratio < 1.2 ? '' : undefined} aria-hidden={!on} onLoadedMetadataCapture={(event) => read(slide.key, event.target as HTMLVideoElement)}>
            {slide.still ? <Still still={slide.still} alt={slide.name} sizes="100vw" eager />
              : slide.preview && !(on && sound) ? <Clip name={slide.preview} label={slide.name} eager={on} driven />
                // The time fragment makes iPhones show a first frame.
                : <video src={`${slide.videoUrl}#t=0.1`} aria-label={slide.name} preload={on ? 'auto' : 'metadata'} muted loop playsInline data-film />}
          </div>
        );
      })}
    </div>
  );
}
