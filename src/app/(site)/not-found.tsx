import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="missing">
      <h1>Scene missing</h1>
      <p>This page isn’t here.</p>
      <Link className="btn" href="/">Back to the films</Link>
    </main>
  );
}
