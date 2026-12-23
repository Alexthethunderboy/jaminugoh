import { CONTACT_EMAIL } from '@/lib/contact';
import type { Settings } from '@/lib/films';

export default function Footer({ settings }: { settings: Settings | null }) {
  const email = settings?.email || CONTACT_EMAIL;
  const links = settings?.socialLinks ?? [];

  return (
    <footer className="end" id="contact">
      <h2 className="cut"><span>Write to Jamin</span></h2>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      {links.length > 0 && (
        <p className="social">
          {links.map(({ platform, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{platform}</a>)}
        </p>
      )}
    </footer>
  );
}
