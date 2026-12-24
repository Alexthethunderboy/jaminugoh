const LARGE = '(min-width:1921px),(min-width:1200px) and (min-resolution:1.5dppx)';
const AV1 = 'video/mp4; codecs="av01.0.12M.08"';

interface ClipProps {
  name: string;
  label: string;
  /** Set for clips visible as soon as the page opens. */
  eager?: boolean;
  /** Set when something other than Motion.tsx plays the clip. */
  driven?: boolean;
}

/** Silent looping footage. Motion.tsx plays it while it is on screen. */
export default function Clip({ name, label, eager = false, driven }: ClipProps) {
  const file = `/film/${name}`;
  return (
    <video muted loop playsInline preload={eager ? 'auto' : 'none'} poster={`${file}-poster.jpg`} aria-label={label} data-film={driven}>
      <source media="(max-width:760px)" src={`${file}-phone.mp4`} type="video/mp4" />
      <source media={LARGE} src={`${file}-4k.mp4`} type={AV1} />
      <source src={`${file}-hd.mp4`} type={AV1} />
      <source src={`${file}.mp4`} type="video/mp4" />
    </video>
  );
}
