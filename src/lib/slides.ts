import { previews } from '@/content/media';
import type { Shot } from '@/lib/films';
import { resolveStill, type StillSource } from '@/lib/still';

export interface Slide {
  key: string;
  name: string;
  detail: string;
  category: string | null;
  still: StillSource | null;
  videoUrl: string | null;
  /** A light silent version of the video, where one has been prepared. */
  preview: string | null;
}

export const slidesOf = (shots: Shot[]): Slide[] => shots.map((shot) => ({
  key: shot._key,
  name: shot.caption ?? '',
  detail: [shot.place, shot.year].filter(Boolean).join(', '),
  category: shot.category,
  still: resolveStill(shot.photo, null),
  videoUrl: shot.videoUrl,
  preview: previews[shot.videoRef ?? ''] ?? null,
}));
