'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

interface HeaderProps {
  watch: { title: string; slug: string } | null;
  hasVisuals: boolean;
  hasMusic: boolean;
}

export default function Header({ watch, hasVisuals, hasMusic }: HeaderProps) {
  // Not usePathname: Vercel can refresh the stored home page under another address, which breaks hydration.
  const segment = useSelectedLayoutSegment();
  const now = segment === null ? watch : null;
  const links = [
    { href: '/#work', label: 'Work', on: 'projects', show: true },
    { href: '/visual-expressions', label: 'Visuals', on: 'visual-expressions', show: hasVisuals },
    { href: '/music', label: 'Music', on: 'music', show: hasMusic },
    { href: '/about', label: 'About', on: 'about', show: true },
  ].filter(({ show }) => show);

  return (
    <nav className="nav" aria-label="Main" data-hero={now ? '' : undefined}>
      <Link className="mark" href="/">Jamin Ugoh</Link>
      {now && (
        <Link className="now" href={`/projects/${now.slug}`}><i>watch</i> {now.title}</Link>
      )}
      <div>
        {/* A popover on phones, an ordinary row everywhere else. */}
        <button type="button" className="menu" popoverTarget="links">Menu</button>
        <div id="links" popover="auto" onClick={(event) => event.currentTarget.hidePopover?.()}>
          {links.map(({ href, label, on }) => (
            <Link key={href} href={href} aria-current={segment === on ? 'page' : undefined}>{label}</Link>
          ))}
          <button type="button" className="close">Close</button>
        </div>
        <a className="write" href="#contact">Contact</a>
      </div>
    </nav>
  );
}
