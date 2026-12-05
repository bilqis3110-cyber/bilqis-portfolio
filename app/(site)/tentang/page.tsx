import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { ContactCta } from "@/components/site/contact-cta";
import { PageHeader } from "@/components/site/page-header";
import { PortraitPlate } from "@/components/site/portrait-plate";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Seal } from "@/components/ui/seal";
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
        label="Profil"
        page="02"
        title={
          <>
            Tentang,
            <br />
            <em className="text-oxblood">Bilqis.</em>
          </>
        }
        lead={site.about_lead}
        aside={
          <div className="space-y-6 border-t border-ink/20 pt-4">
            <div className="flex items-start justify-between gap-4">
              <p className="label">Basis</p>
              <p className="text-right font-body text-base">{site.location}</p>
            </div>
            <div className="flex items-start justify-between gap-4">
              <p className="label">Pendidikan</p>
              <p className="max-w-[13rem] text-right font-body text-base">
                {site.school}
                <br />
                {site.period}
              </p>
            </div>
            <div className="flex items-start justify-between gap-4">
              <p className="label">Bahasa</p>
              <p className="text-right font-body text-base">
                Indonesia & Inggris
              </p>
            </div>
          </div>
        }
      />

      <section className="container-editorial mt-12 md:mt-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <Reveal>
                <PortraitPlate src={site.portrait_url} priority />
                <div className="mt-3 flex items-start justify-between gap-4 border-t border-ink/20 pt-3">
                  <p className="label">Fig. 01 — Potret</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-cocoa">
                    Ed. 01 / 2026
                  </p>
                </div>
              </Reveal>

              <div className="mt-8 hidden items-center gap-5 md:flex">
                <Seal size={104} />
                <p className="max-w-[10rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-cocoa">
                  “Ruang untuk tumbuh, lalu berbagi.”
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {aboutParagraphs.map((paragraph, index) => (
              <Reveal key={index} delay={0.03 * index}>
                <p
                  className={
                    index === 0
                      ? "dropcap prose-editorial"
                      : "prose-editorial mt-6"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.12}>
              <blockquote className="display-quote mt-12 border-l-2 border-oxblood pl-5 text-balance md:pl-7">
                “{site.pull_quote}”
              </blockquote>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-12 border-y border-ink/20 py-6">
                <p className="label mb-4">Yang saya pegang</p>
                <div className="grid gap-6 sm:grid-cols-3">
                  {site.principles.map((principle, index) => (
                    <div key={principle.title}>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-oxblood">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-display text-xl leading-tight">
                        {principle.title}
                      </h3>
                      <p className="mt-2 font-body text-sm leading-snug text-cocoa">
                        {principle.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-col gap-3 border border-ink/20 bg-paper-light p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="label mb-1">English</p>
                  <p className="font-display text-xl italic leading-snug">
                    “Comfortable presenting, writing, and learning in English.”
                  </p>
                </div>
                <span className="shrink-0 border border-ink/30 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em]">
                  Fluent
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-editorial mt-20 md:mt-28">
        <SectionHeading
          index="02"
          label="Keahlian"
          title={
            <>
              Yang saya bawa
              <br />
              <em className="text-oxblood">ke meja.</em>
            </>
          }
          note="Bukan daftar sertifikat. Ini kemampuan yang benar-benar saya pakai di panggung, organisasi, dan kerja tim."
        />

        <div className="mt-10 grid gap-x-12 md:mt-14 md:grid-cols-2">
          {site.skills.map((skill, index) => (
            <Reveal key={skill.label} delay={0.03 * index}>
              <div className="flex gap-5 border-t border-ink/20 py-5">
                <span className="pt-1 font-mono text-[10px] tracking-[0.16em] text-oxblood">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight tracking-tight">
                    {skill.label}
                  </h3>
                  {skill.note ? (
                    <p className="mt-1.5 max-w-md font-body text-base leading-relaxed text-cocoa">
                      {skill.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20 border-y border-ink/20 bg-paper-deep py-14 md:mt-28 md:py-20">
        <div className="container-editorial">
          <SectionHeading
            index="03"
            label="Pendidikan & Kronik"
            title={
              <>
                Belajar sambil
                <br />
                <em className="text-oxblood">memegang peran.</em>
              </>
            }
            note="Sekolah adalah tempat pertama saya belajar bahwa teori baru berguna ketika dipraktikkan."
          />

          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="border border-ink/25 bg-paper-light p-6">
                <p className="label mb-3">Pendidikan formal</p>
                <h3 className="font-display text-3xl leading-tight">
                  {site.school}
                </h3>
                <p className="mt-1 font-mono text-sm tracking-[0.1em] text-oxblood">
                  {site.period}
                </p>
                <p className="mt-4 font-body text-base leading-relaxed text-cocoa">
                  Menempuh pendidikan menengah sambil aktif di ekstrakurikuler,
                  kepanitiaan, dan panggung sekolah.
                </p>
                <div className="mt-6 border-t border-ink/20 pt-4">
                  <p className="label mb-1">Peran saat ini</p>
                  <p className="font-body text-base">
                    Ketua Ekstrakurikuler Pramuka
                    <br />
                    2025/2026
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <div className="border-t border-ink/30">
                {experiences.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-ink/20 py-4 sm:grid-cols-[7rem_1fr]"
                  >
                    <p className="font-mono text-[11px] tracking-[0.12em] text-oxblood">
                      {item.year}
                    </p>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-xl leading-tight">
                        {item.title}
                      </p>
                      {item.role ? (
                        <p className="label">{item.role}</p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/karya" className="btn-outline mt-8">
                Lihat hasil kerjanya
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactCta site={site} />
    </>
  );
}
