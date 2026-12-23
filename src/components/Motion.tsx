'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';

const REDUCED = '(prefers-reduced-motion: reduce)';
const subscribe = (changed: () => void) => {
  const query = matchMedia(REDUCED);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];

/** Drives every scroll effect, and plays silent clips only while they are on screen. */
export default function Motion() {
  const path = usePathname();
  const reduced = useSyncExternalStore(subscribe, () => matchMedia(REDUCED).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const playing = choice ?? !reduced;

  useEffect(() => {
    const nav = document.querySelector('.nav');
    const [open] = all('.open');
    const scenes = all('.reel .scene');
    const lines = all('.roll > *');
    let queued = 0;

    const frame = () => {
      queued = 0;
      const height = innerHeight;
      nav?.toggleAttribute('data-stuck', scrollY > height * (open && !reduced ? 1.08 : 0.12));
      if (reduced) return;
      open?.style.setProperty('--wipe', clamp((scrollY / height - 0.05) / 0.85).toFixed(4));
      scenes.forEach((scene) => scene.style.setProperty('--enter', clamp((height - scene.getBoundingClientRect().top) / height).toFixed(4)));
      lines.forEach((line) => line.toggleAttribute('data-lit', line.getBoundingClientRect().top < height * 0.78));
    };
    const queue = () => { queued ||= requestAnimationFrame(frame); };

    const reveal = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.setAttribute('data-in', '');
      reveal.unobserve(target);
    }), { threshold: 0.1 });
    all('.say, .row, .cut').forEach((element) => reveal.observe(element));

    frame();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(queued);
      reveal.disconnect();
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, [path, reduced]);

  useEffect(() => {
    const clips = [...document.querySelectorAll<HTMLVideoElement>('video:not([data-film])')];
    const shown = new Set<Element>();
    const watch = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        const clip = target as HTMLVideoElement;
        shown[isIntersecting ? 'add' : 'delete'](clip);
        clip.muted = true;
        if (isIntersecting && playing) clip.play().catch(() => { /* The poster stays if the browser blocks playback. */ });
        else clip.pause();
      });
      setVisible(shown.size > 0);
    }, { threshold: 0.05 });
    clips.forEach((clip) => watch.observe(clip));
    return () => {
      watch.disconnect();
      setVisible(false);
    };
  }, [path, playing]);

  return (
    <button
      type="button"
      className="motion"
      hidden={!visible}
      data-off={playing ? undefined : ''}
      aria-label={playing ? 'Pause video' : 'Play video'}
      onClick={() => setChoice(!playing)}
    />
  );
}
