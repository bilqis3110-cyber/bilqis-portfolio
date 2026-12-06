import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { ContactCta } from "@/components/site/contact-cta";
import { Depth } from "@/components/site/depth";
import { Hero } from "@/components/site/hero";
import { Process } from "@/components/site/process";
import { ScrubText } from "@/components/site/scrub-text";
import { SelectedWorks } from "@/components/site/selected-works";
import { Services } from "@/components/site/services";
import { SkillMarquee } from "@/components/site/skill-marquee";
import { StatsBand } from "@/components/site/stats-band";
import { TimeTunnel } from "@/components/site/time-tunnel";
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
      <SkillMarquee skills={site.skills} />

      {/* Intro statement */}
      <section className="pb-20 pt-8 md:pb-28 md:pt-12" aria-label="Perkenalan">
        <div className="shell">
          <Depth tilt={18} far={640}>
            <div data-tilt data-tilt-max="3" data-sway="0.6" data-lift="20" className="notebook relative mx-auto max-w-6xl -rotate-[0.8deg] rounded-[0.4rem] pb-12 pl-[4.4rem] pr-6 pt-14 text-night shadow-[0_50px_90px_-40px_rgba(15,27,61,0.7)] md:pb-16 md:pl-28 md:pr-16 md:pt-20">
              {/* Tape */}
              <span aria-hidden="true" className="absolute -top-4 left-[12%] h-9 w-32 -rotate-6 bg-acid/80 shadow-sm [clip-path:polygon(3%_0,100%_6%,97%_100%,0_94%)]" />
              <span aria-hidden="true" className="absolute -top-3 right-[10%] h-9 w-28 rotate-[5deg] bg-stage-light/80 shadow-sm [clip-path:polygon(0_8%,97%_0,100%_92%,3%_100%)]" />
              {/* Punched holes */}
              <span aria-hidden="true" className="absolute left-4 top-0 flex h-full flex-col justify-evenly md:left-8">
                {[0, 1, 2].map((hole) => (
                  <span key={hole} className="size-4 rounded-full bg-[#9fc0f2] shadow-[inset_0_2px_3px_rgba(15,27,61,0.35)]" />
                ))}
              </span>

              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="eyebrow text-night/55">(01) — Catatan perjalanan</p>
                <p className="hand text-2xl text-flare">hari ke-1, kursi 11A</p>
              </div>
              <ScrubText className="mt-6 font-display text-[clamp(1.9rem,4.2vw,4rem)] leading-[1.08]">
                {site.manifesto_lead}
              </ScrubText>
              <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2">
                <p className="lede text-night/75">{site.manifesto_body}</p>
                <div className="flex flex-col items-start gap-6 md:items-end md:text-right">
                  <p className="hand text-4xl leading-[1] text-stage-deep md:text-5xl">
                    “{site.pull_quote}”
                  </p>
                  <Link href="/tentang" className="btn btn-night" data-cursor="Baca">
                    Cerita lengkap
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Depth>
        </div>
      </section>

      <Depth>
        <Services skills={site.skills} />
      </Depth>
      <Depth tilt={10} far={420}>
        <SelectedWorks works={ordered} />
      </Depth>
      {experiences.length > 0 ? <TimeTunnel experiences={experiences} /> : null}
      <Depth tilt={16}>
        <StatsBand
          works={works.length}
          gallery={gallery.length}
          experiences={experiences.length}
        />
      </Depth>
      <Depth tilt={10} far={380}>
        <Process />
      </Depth>
      <ContactCta site={site} />
    </>
  );
}
