import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHeader } from "@/components/site/page-header";
import { PortraitArt } from "@/components/site/portrait-art";
import { getExperiences, getSiteContent } from "@/lib/data";
import { splitParagraphs } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Profil Bilqis Keysa Abiyana — pelajar SMAN 1 Gunungsindur, Ketua Pramuka 2025/2026, public speaker, dan penampil monolog serta puisi.",
  alternates: { canonical: "/tentang" },
};

export default async function TentangPage() {
  const [site, experiences] = await Promise.all([
    getSiteContent(),
    getExperiences(),
  ]);
  const aboutParagraphs = splitParagraphs(site.about_body);

  return (
    <>
      <PageHeader
        index="01"
        label="About"
        page="Profile — 2026"
        title={
          <>
            Tentang,
            <br />
            <em className="text-rose">Bilqis.</em>
          </>
        }
        lead={site.about_lead}
        aside={
          <div className="space-y-4 border-t border-cream/15 pt-4">
            <div className="flex items-start justify-between gap-4">
              <p className="label text-[8px] text-cream/35">Basis</p>
              <p className="max-w-[12rem] text-right font-body text-xs text-cream/65">
                {site.location}
              </p>
            </div>
            <div className="flex items-start justify-between gap-4">
              <p className="label text-[8px] text-cream/35">Sekolah</p>
              <p className="max-w-[12rem] text-right font-body text-xs text-cream/65">
                {site.school}
                <br />
                {site.period}
              </p>
            </div>
            <div className="flex items-start justify-between gap-4">
              <p className="label text-[8px] text-cream/35">Bahasa</p>
              <p className="text-right font-body text-xs text-cream/65">
                Indonesia & Inggris
              </p>
            </div>
          </div>
        }
      />

      <section className="container-editorial mt-12 md:mt-16">
        <div className="grid gap-10 md:grid-cols-1 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="border border-cream/15 bg-wine/30 p-2">
              <PortraitArt
                src={site.portrait_url}
                priority
                className="h-[60vh] min-h-[420px] w-full lg:h-[70vh]"
                caption="Portrait — 01"
              />
            </div>
            <div className="mt-3 flex items-start justify-between gap-4 border-t border-cream/12 pt-3">
              <p className="label text-[8px] text-cream/40">Fig. 01 — Portrait</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35">
                Ed. 01 / 2026
              </p>
            </div>

            <div className="mt-8 border border-cream/12 bg-wine/25 p-5">
              <p className="label mb-3 text-[8px] text-cream/35">Saat ini</p>
              <p className="font-display text-2xl leading-tight text-cream">
                Ketua Ekstrakurikuler Pramuka
                <br />
                <span className="text-rose">2025 / 2026</span>
              </p>
              <p className="mt-3 font-body text-xs leading-relaxed text-cream/45">
                {site.availability}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "dropcap-dark prose-editorial-dark"
                    : "prose-editorial-dark mt-5"
                }
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="display-quote mt-10 border-l border-rose/40 pl-5 text-rose md:pl-7">
              “{site.pull_quote}”
            </blockquote>

            <div className="mt-10 border-t border-cream/15 pt-6">
              <p className="label mb-5 text-[8px] text-cream/35">Yang saya pegang</p>
              <div className="grid gap-5 sm:grid-cols-3">
                {site.principles.map((principle, index) => (
                  <div key={principle.title}>
                    <p className="font-mono text-[8px] tracking-[0.2em] text-rose/80">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-tight text-cream">
                      {principle.title}
                    </h3>
                    <p className="mt-2 font-body text-[11px] leading-relaxed text-cream/45">
                      {principle.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border border-cream/12 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="label mb-1 text-[8px] text-cream/35">English</p>
                <p className="font-display text-xl italic leading-snug text-cream">
                  “Comfortable presenting, writing, and learning in English.”
                </p>
              </div>
              <span className="shrink-0 border border-rose/30 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-rose">
                Fluent
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-editorial mt-20 md:mt-24">
        <div className="overflow-hidden rounded-[10px] bg-cream px-6 py-8 text-wine-deep md:px-9 md:py-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="label label-wine text-[8px]">What I bring</p>
              <h2 className="mt-2 font-display text-4xl leading-none tracking-tight md:text-5xl">
                Skills
                <br />
                <em className="text-wine-light">&amp; instinct.</em>
              </h2>
              <p className="mt-4 max-w-[15rem] font-body text-xs leading-relaxed text-wine/55">
                Bukan daftar sertifikat. Ini kemampuan yang benar-benar dipakai
                di panggung, organisasi, dan kerja tim.
              </p>
              <span className="mt-5 block font-display text-2xl text-wine/40">✦</span>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-x-8 sm:grid-cols-2">
                {site.skills.map((skill, index) => (
                  <div
                    key={skill.label}
                    className="border-t border-wine/15 py-4"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[8px] tracking-[0.18em] text-wine/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-xl leading-tight">
                        {skill.label}
                      </h3>
                    </div>
                    {skill.note ? (
                      <p className="mt-1.5 pl-7 font-body text-[11px] leading-relaxed text-wine/55">
                        {skill.note}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-editorial mt-20 md:mt-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="label mb-4 text-[8px] text-cream/35">03 — Education &amp; Chronicle</p>
            <h2 className="display-section text-cream">
              Belajar sambil
              <br />
              <em className="text-rose">memegang peran.</em>
            </h2>
            <div className="mt-8 border-t border-cream/15 pt-5">
              <p className="label mb-2 text-[8px] text-cream/35">Pendidikan formal</p>
              <p className="font-display text-2xl leading-tight text-cream">
                {site.school}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-rose">
                {site.period}
              </p>
            </div>
            <Link
              href="/karya"
              className="label link-sweep mt-7 inline-flex items-center gap-2 text-[8px] text-cream/55"
            >
              Lihat hasil kerjanya
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-cream/20">
              {experiences.map((item, index) => (
                <div
                  key={item.id}
                  className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-cream/12 py-4 sm:grid-cols-[6rem_1fr]"
                >
                  <p className="font-mono text-[9px] tracking-[0.12em] text-rose/80">
                    {item.year}
                  </p>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl leading-tight text-cream">
                        {item.title}
                      </h3>
                      {item.role ? (
                        <p className="label text-[7px] text-cream/35">{item.role}</p>
                      ) : null}
                    </div>
                    {item.description ? (
                      <p className="mt-1 max-w-lg font-body text-[11px] leading-relaxed text-cream/45">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCta site={site} />
    </>
  );
}
