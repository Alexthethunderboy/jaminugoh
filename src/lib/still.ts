import type { Image } from 'sanity';
import { enlarged, wide, type EnlargedStill } from '@/content/media';
import { urlForImage } from '@/sanity/lib/image';

export interface StillSource {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
}

const WIDTHS = [640, 1280, 1920, 2560];

const fromFile = ({ name, width, height, large }: EnlargedStill): StillSource => ({
  src: `/film/${name}-hd.avif`,
  srcSet: `/film/${name}-hd.avif ${width}w, /film/${name}-4k.avif ${large}w`,
  width,
  height,
});

/** The full-screen crop of a portrait poster, where one has been prepared. */
export function wideStill(image: Image | null): StillSource | null {
  const file = wide[image?.asset?._ref ?? ''];
  return file ? fromFile(file) : null;
}

/** Finds the best files for a Studio image or image link. */
export function resolveStill(image: Image | null, url: string | null): StillSource | null {
  const ref = image?.asset?._ref;
  const key = url || ref;
  if (!key) return null;
  if (enlarged[key]) return fromFile(enlarged[key]);
  if (url || !image) return { src: key, width: 1280, height: 720 };

  const [width, height] = (ref?.match(/-(\d+)x(\d+)-/)?.slice(1) ?? [1280, 720]).map(Number);
  const at = (w: number) => urlForImage(image).width(w).url();
  const widths = [...WIDTHS.filter((w) => w < width), width];
  return { src: at(Math.min(width, 1280)), srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '), width, height };
}
