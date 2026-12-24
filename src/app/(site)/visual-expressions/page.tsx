import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Visuals from '@/components/Visuals';
import { getShots, PERSON } from '@/lib/films';
import { slidesOf } from '@/lib/slides';

export const revalidate = 60;

const TITLE = 'Visual Expressions';
const CATEGORIES = ['Landscapes', 'Buildings', 'Nature', 'People', 'Film frames'];

export const metadata: Metadata = {
  title: TITLE,
  description: `Photographs and moving pictures by ${PERSON}: landscapes, buildings, nature and people.`,
  alternates: { canonical: '/visual-expressions' },
};

export default async function VisualExpressionsPage() {
  const shots = slidesOf(await getShots());
  if (!shots.length) notFound();
  return <Visuals title={TITLE} shots={shots} categories={CATEGORIES.filter((name) => shots.some(({ category }) => category === name))} />;
}
