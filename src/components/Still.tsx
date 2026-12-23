import type { StillSource } from '@/lib/still';

interface StillProps {
  still: StillSource;
  alt: string;
  sizes: string;
  eager?: boolean;
}

export default function Still({ still, alt, sizes, eager = false }: StillProps) {
  return (
    // Files are already sized and compressed, so the image optimiser adds nothing.
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} sizes={`(max-width:760px) 100vw, ${sizes}`} loading={eager ? 'eager' : 'lazy'} {...still} />
  );
}
