'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

export default function Header({ watch }: { watch: { title: string; slug: string } | null }) {
  // Not usePathname: Vercel can refresh the stored home page under another address, which breaks hydration.
  const segment = useSelectedLayoutSegment();
  const now = segment === null ? watch : null;
  const current = (active: boolean) => (active ? 'page' : undefined);

  return (
    <nav className="nav" aria-label="Main" data-hero={now ? '' : undefined}>
      <Link className="mark" href="/">Jamin Ugoh</Link>
      {now && (
        <Link className="now" href={`/projects/${now.slug}`}><i>watch</i> {now.title}</Link>
      )}
      <div>
        <Link href="/#work" aria-current={current(segment === 'projects')}>Work</Link>
        <Link href="/about" aria-current={current(segment === 'about')}>About</Link>
        <a className="write" href="#contact">Contact</a>
      </div>
    </nav>
  );
}
