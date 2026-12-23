'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header({ watch }: { watch: { title: string; slug: string } | null }) {
  const path = usePathname();
  const current = (active: boolean) => (active ? 'page' : undefined);

  return (
    <nav className="nav" aria-label="Main" data-hero={path === '/' && watch ? '' : undefined}>
      <Link className="mark" href="/">Jamin Ugoh</Link>
      {path === '/' && watch && (
        <Link className="now" href={`/projects/${watch.slug}`}><i>watch</i> {watch.title}</Link>
      )}
      <div>
        <Link href="/#work" aria-current={current(path.startsWith('/projects'))}>Work</Link>
        <Link href="/about" aria-current={current(path === '/about')}>About</Link>
        <a className="write" href="#contact">Contact</a>
      </div>
    </nav>
  );
}
