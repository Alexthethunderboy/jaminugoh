'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Slides from '@/components/Slides';
import type { Slide } from '@/lib/slides';
import { useReducedMotion } from '@/lib/use-reduced-motion';

/** The home page's window onto Visual Expressions. */
export default function Strip({ shots }: { shots: Slide[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useReducedMotion();
  const playing = choice ?? !reduced;
  const next = useCallback(() => setIndex((i) => (i + 1) % shots.length), [shots.length]);

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (strip.current) watch.observe(strip.current);
    return () => watch.disconnect();
  }, []);

  return (
    <div className="window" ref={strip}>
      <Link href="/visual-expressions" aria-label="Open Visual Expressions">
        <Slides slides={shots} index={index} playing={playing && visible} onNext={next} />
      </Link>
      <button type="button" className="hold" data-off={playing ? undefined : ''} aria-label={playing ? 'Pause the slideshow' : 'Play the slideshow'} onClick={() => setChoice(!playing)} />
    </div>
  );
}
