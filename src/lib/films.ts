import type { PortableTextBlock } from '@portabletext/react';
import type { Image } from 'sanity';
import { client } from '@/sanity/lib/client';
import { filmBySlugQuery, filmsQuery, galleryQuery, settingsQuery, tracksQuery } from '@/sanity/lib/queries';

export const PERSON = 'Jamin Ugoh';

export type Group = 'feature' | 'directed' | 'shot' | 'produced';

export interface Film {
  _id: string;
  title: string;
  slug: string;
  role: string;
  year: string;
  format: string | null;
  minutes: number | null;
  group: Group;
  summary: string | null;
  poster: Image | null;
  posterUrl: string | null;
  youtubeUrl: string | null;
  videoUrl: string | null;
}

export interface FilmDetail extends Film {
  description: PortableTextBlock[] | null;
  credits: { role: string; names: string }[] | null;
  scriptUrl: string | null;
  trailerUrl: string | null;
  gallery: { image: Image | null; imageUrl: string | null; videoUrl: string | null }[] | null;
}

export interface Settings {
  email: string | null;
  bio: PortableTextBlock[] | null;
  headshot: Image | null;
  clientRoster: string[] | null;
  socialLinks: { platform: string; url: string }[] | null;
  roles: string[] | null;
  hasVisuals: boolean;
  hasMusic: boolean;
}

export interface Shot {
  _key: string;
  caption: string | null;
  category: string | null;
  place: string | null;
  year: string | null;
  photo: Image | null;
  videoUrl: string | null;
  videoRef: string | null;
}

export interface Track {
  _id: string;
  title: string;
  category: string | null;
  year: string | null;
  duration: string | null;
  cover: Image | null;
  listenUrl: string | null;
  audioUrl: string | null;
}

const tidy = <T extends Film>(film: T): T => ({ ...film, title: film.title.trim(), role: film.role.trim() });

export const getFilms = async () => (await client.fetch<Film[]>(filmsQuery)).map(tidy);

export const getFilm = async (slug: string) => {
  const film = await client.fetch<FilmDetail | null>(filmBySlugQuery, { slug });
  return film && tidy(film);
};

export const getShots = async () => (await client.fetch<{ shots: Shot[] | null }[]>(galleryQuery)).flatMap(({ shots }) => shots ?? []);

export const getTracks = () => client.fetch<Track[]>(tracksQuery);

export const getSettings = () => client.fetch<Settings | null>(settingsQuery);

const verbs: Record<string, string> = {
  director: 'directed by',
  'co-director': 'co-directed by',
  'writer-director': 'written and directed by',
  producer: 'produced by',
  creator: 'created by',
  cinematographer: 'cinematography by',
};

export const creditFor = (role: string) => verbs[role.toLowerCase()] ?? role.toLowerCase();

/** ["Writer", "Director", "Musician"] becomes "Writer, director and musician". */
export function sentence(roles: string[]) {
  const words = roles.map((role, i) => (i ? role.toLowerCase() : role));
  return words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`;
}

/** "Short film, 10 min". Either part may be missing in the Studio. */
export const formatOf = ({ format, minutes }: Film) => [format, minutes && `${minutes} min`].filter(Boolean).join(', ');

export const watchLabel = ({ format }: Film) => (format === 'Music video' ? 'Watch the video' : 'Watch the film');

export const youtubeId = (url: string | null) => url?.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? null;
