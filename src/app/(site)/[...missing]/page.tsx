import { notFound } from 'next/navigation';

// The site and the Studio have separate root layouts, so unknown addresses need a route to show the site's 404 page.
export default function Missing() {
  notFound();
}
