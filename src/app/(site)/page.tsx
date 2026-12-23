import HeroStream from "@/components/sections/HeroStream";
import WorksGallery from "@/components/sections/WorksGallery";
import ScreenplayVault from "@/components/sections/ScreenplayVault";
import SonicLab from "@/components/sections/SonicLab";
import { Metadata } from "@/components/ui/typography";
import { client } from "@/sanity/lib/client";
import { heroSectionQuery, projectsQuery, screenplaysQuery, audioTracksQuery, globalSettingsQuery } from "@/sanity/lib/queries";
import { CONTACT_EMAIL } from "@/lib/contact";
import type { SocialLink } from "@/components/layout/FloatingNav";

export const revalidate = 30;

export default async function Home() {
  // Let CMS errors throw: Next.js then keeps serving the last good page.
  const [hero, projects, screenplays, tracks, settings] = await Promise.all([
    client.fetch(heroSectionQuery),
    client.fetch(projectsQuery),
    client.fetch(screenplaysQuery),
    client.fetch(audioTracksQuery),
    client.fetch(globalSettingsQuery),
  ]);
  const socialLinks: SocialLink[] = settings?.socialLinks ?? [];
  const email = settings?.email || CONTACT_EMAIL;

  return (
    <main className="relative min-h-screen">
      <HeroStream data={hero ?? { title: "Jamin Ugoh", roles: [] }} />
      <WorksGallery projects={projects} />
      {screenplays.length > 0 && <ScreenplayVault scripts={screenplays} />}
      {tracks.length > 0 && <SonicLab tracks={tracks} />}
      
      {/* Footer / Connect Section */}
      <section className="relative min-h-[60vh] bg-charcoal flex flex-col items-center justify-center py-24 text-center">
        <Metadata className="mb-8">Ready to collaborate?</Metadata>
        <h2 className="text-[12vw] font-display font-bold uppercase text-silver leading-none mb-12">
          Let&apos;s Talk
        </h2>
        <a 
          href={`mailto:${email}`}
          className="text-micro border-b border-silver/20 pb-2 hover:border-silver transition-colors"
        >
          {email}
        </a>
        
        {socialLinks.length > 0 && (
          <div className="mt-24 flex flex-wrap justify-center gap-8">
            {socialLinks.map((social) => (
              <a key={social.url} href={social.url} target="_blank" rel="noopener noreferrer" className="text-micro text-silver/40 hover:text-white transition-colors">
                {social.platform}
              </a>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
