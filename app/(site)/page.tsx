import type { Metadata } from "next";
import { Hero } from "@/components/site/hero";
import { Services } from "@/components/site/services";
import { SelectedWorks } from "@/components/site/selected-works";
import { StatsBand } from "@/components/site/stats-band";
import { Process } from "@/components/site/process";
import { ContactCta } from "@/components/site/contact-cta";
import {
  getExperiences,
  getFeaturedWorks,
  getGallery,
  getSiteContent,
  getWorks,
} from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [site, featured, works, gallery, experiences] = await Promise.all([
    getSiteContent(),
    getFeaturedWorks(3),
    getWorks(),
    getGallery(),
    getExperiences(),
  ]);

  const selected = featured.length > 0 ? featured : works.slice(0, 3);

  return (
    <>
      <Hero site={site} />
      <Services skills={site.skills} />
      <SelectedWorks works={selected} />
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
