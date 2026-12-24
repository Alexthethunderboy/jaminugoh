import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import Scene from '@/components/Scene';
import Still from '@/components/Still';
import WatchFilm from '@/components/WatchFilm';
import { clips } from '@/content/media';
import { creditFor, formatOf, getFilm, getFilms, PERSON } from '@/lib/films';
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
  const { slug } = await params;
  const [film, films] = await Promise.all([getFilm(slug), getFilms()]);
  if (!film) notFound();
  const next = films[(films.findIndex((other) => other.slug === slug) + 1) % films.length];

  const clip = clips[film.slug];
  const frame: StillSource | null = clip ? { src: `/film/${clip.name}-poster.jpg`, width: 1920, height: 1080 } : null;
  const still = resolveStill(film.poster, film.posterUrl) ?? frame;
  const credits = film.credits?.length ? film.credits : [{ role: creditFor(film.role), names: PERSON }];

  return (
    <>
      <Scene film={film} opening>
        <p className="credit"><i>{creditFor(film.role)}</i> {PERSON}, {film.year}</p>
        <p>{formatOf(film)}</p>
        <WatchFilm film={film} />
      </Scene>
      <main>
        <section className="lead">
          {still && <Still still={still} alt={`Still from ${film.title}`} sizes="60vw" />}
          <div>
            {film.description ? <PortableText value={film.description} /> : film.summary && <p>{film.summary}</p>}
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
        {next.slug !== slug && (
          <Link className="next" href={`/projects/${next.slug}`}><i>next</i> {next.title}</Link>
        )}
      </main>
    </>
  );
}
