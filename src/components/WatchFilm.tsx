import Watch from '@/components/Watch';
import { watchLabel, youtubeId, type Film } from '@/lib/films';

/** The watch button for a film, or nothing if it has no video yet. */
export default function WatchFilm({ film, label = watchLabel(film) }: { film: Film; label?: string }) {
  const id = youtubeId(film.youtubeUrl) ?? youtubeId(film.videoUrl);
  return (id || film.videoUrl) && <Watch title={film.title} label={label} youtubeId={id} videoUrl={film.videoUrl} />;
}
