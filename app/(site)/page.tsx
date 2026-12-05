import type { Metadata } from "next";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Manifesto } from "@/components/site/manifesto";
import { SelectedWorks } from "@/components/site/selected-works";
import { Journey } from "@/components/site/journey";
import { GalleryStrip } from "@/components/site/gallery-strip";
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
  const [site, featured, experiences, gallery] = await Promise.all([
    getSiteContent(),
    getFeaturedWorks(3),
    getExperiences(),
    getGallery(),
  ]);

  const works =
    featured.length > 0 ? featured : await getWorks({ limit: 3 });

  return (
    <>
      <Hero site={site} />
      <Marquee skills={site.skills} />
      <Manifesto site={site} />
      <SelectedWorks works={works} />
      <Journey experiences={experiences} />
      <GalleryStrip items={gallery.slice(0, 8)} />
      <ContactCta site={site} />
    </>
  );
}
