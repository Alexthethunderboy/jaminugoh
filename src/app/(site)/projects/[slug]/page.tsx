import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import Player from '@/components/Player';
import Scene from '@/components/Scene';
import Still from '@/components/Still';
import { clips } from '@/content/media';
import { creditFor, getFilm, getFilms, PERSON, youtubeId } from '@/lib/films';
import { resolveStill, type StillSource } from '@/lib/still';

interface FilmPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export const generateStaticParams = async () => (await getFilms()).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: FilmPageProps): Promise<Metadata> {
  const film = await getFilm((await params).slug);
  if (!film) return {};
  const clip = clips[film.slug];
  const image = clip ? `/film/${clip.name}-poster.jpg` : film.posterUrl;
  return {
    title: film.title,
    description: film.summary || `${film.title}, ${film.year}. ${film.role}: ${PERSON}.`,
    alternates: { canonical: `/projects/${film.slug}` },
    ...(image && { openGraph: { title: film.title, siteName: PERSON, locale: 'en_GB', type: 'website', images: [image] } }),
  };
}

export default async function FilmPage({ params }: FilmPageProps) {
  const film = await getFilm((await params).slug);
  if (!film) notFound();

  const clip = clips[film.slug];
  const frame: StillSource | null = clip ? { src: `/film/${clip.name}-poster.jpg`, width: 1920, height: 1080 } : null;
  const still = resolveStill(film.poster, film.posterUrl) ?? frame;
  const picture = still && <Still still={still} alt={`Still from ${film.title}`} sizes="60vw" />;
  const id = youtubeId(film.youtubeUrl) ?? youtubeId(film.videoUrl);
  const credits = film.credits?.length ? film.credits : [{ role: creditFor(film.role), names: PERSON }];

  return (
    <>
      <Scene film={film} opening />
      <main>
        <section className="lead">
          {id || film.videoUrl
            ? <Player title={film.title} youtubeId={id} videoUrl={film.videoUrl}>{picture}</Player>
            : picture}
          <div>
            {film.description ? <PortableText value={film.description} /> : film.summary && <p>{film.summary}</p>}
            <p>{film.role}, {film.year}</p>
            {film.trailerUrl && <p><a href={film.trailerUrl} target="_blank" rel="noopener noreferrer">Watch the trailer</a></p>}
            {film.scriptUrl && <p><a href={film.scriptUrl} target="_blank" rel="noopener noreferrer">Read the script</a></p>}
          </div>
        </section>
        {film.gallery && film.gallery.length > 0 && (
          <section className="stills" aria-label={`More from ${film.title}`}>
            {film.gallery.map((item, i) => {
              const image = resolveStill(item.image, item.imageUrl);
              if (item.videoUrl) return <video key={i} src={item.videoUrl} poster={image?.src} controls preload="none" playsInline data-film />;
              return image && <Still key={i} still={image} alt={`${film.title}, image ${i + 1}`} sizes="50vw" />;
            })}
          </section>
        )}
        <p className="bill">{credits.map(({ role, names }) => <span key={role}><i>{role}</i> {names} </span>)}</p>
      </main>
    </>
  );
}
