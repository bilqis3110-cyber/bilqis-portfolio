import { getSiteContent } from "@/lib/data";
import { Cursor } from "@/components/site/cursor";
import { Interactions } from "@/components/site/interactions";
import { Preloader } from "@/components/site/preloader";
import { Sky } from "@/components/site/sky";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNav } from "@/components/site/site-nav";
import { SmoothScroll } from "@/components/site/smooth-scroll";

export const revalidate = 60;

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await getSiteContent();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.display_name,
    description: site.tagline,
    url: siteUrl,
    image: site.portrait_url ?? `${siteUrl}/opengraph-image`,
    jobTitle: "Student Leader & Storyteller",
    alumniOf: {
      "@type": "EducationalOrganization",
      name: site.school,
    },
    knowsAbout: site.skills.map((skill) => skill.label),
    knowsLanguage: ["id", "en"],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location,
      addressCountry: "ID",
    },
  };

  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#konten"
        className="sr-only z-[220] rounded-full bg-acid px-4 py-3 font-mono text-xs uppercase tracking-widest text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Lewati ke konten
      </a>
      <Preloader />
      <Sky />
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Interactions />
      <div className="relative min-h-svh text-night">
        <SiteNav site={site} />
        <main id="konten">{children}</main>
        <SiteFooter site={site} />
      </div>
    </SmoothScroll>
  );
}
