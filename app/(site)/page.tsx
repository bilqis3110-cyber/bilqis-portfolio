import type { Metadata } from "next";
import { Hero } from "@/components/site/hero";
import { Services } from "@/components/site/services";
import { SelectedWorks } from "@/components/site/selected-works";
import { SkillMarquee } from "@/components/site/skill-marquee";
import { StatsBand } from "@/components/site/stats-band";
import { Process } from "@/components/site/process";
import { ContactCta } from "@/components/site/contact-cta";
import {
  getExperiences,
  getGallery,
  getSiteContent,
  getWorks,
} from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [site, works, gallery, experiences] = await Promise.all([
    getSiteContent(),
    getWorks(),
    getGallery(),
    getExperiences(),
  ]);

  const ordered = [...works].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      a.sort_order - b.sort_order,
  );

  return (
    <>
      <Hero site={site} />
      <Services skills={site.skills} />
      <SkillMarquee skills={site.skills} />
      <SelectedWorks works={ordered} />
      <StatsBand
        works={works.length}
        gallery={gallery.length}
        experiences={experiences.length}
      />
      <Process />
      <ContactCta site={site} />
    </>
  );
}
