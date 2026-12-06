import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { ContactCta } from "@/components/site/contact-cta";
import { Depth } from "@/components/site/depth";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { ScrubText } from "@/components/site/scrub-text";
import { SplitReveal } from "@/components/site/split-reveal";
import { TimelineFlight } from "@/components/site/timeline-flight";
import { WindowPortrait } from "@/components/site/window-portrait";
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

  const facts = [
    { label: "Basis", value: site.location },
    { label: "Sekolah", value: `${site.school} · ${site.period}` },
    { label: "Bahasa", value: "Indonesia & Inggris" },
    { label: "Saat ini", value: "Ketua Pramuka 2025/2026" },
  ];

  return (
    <>
      <PageHeader
        index="01"
        label="Tentang"
        page="Profil — 2026"
        title={
          <>
            Halo, saya <span className="serif-i text-stage">Bilqis.</span>
          </>
        }
        lead={site.about_lead}
        aside={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="eyebrow text-night/45">{fact.label}</dt>
                <dd className="mt-1 font-semibold leading-snug">{fact.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Portrait + story */}
      <section className="shell mt-20 md:mt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal className="mx-auto mt-12 w-[82%] max-w-[460px] lg:mt-16 lg:w-full">
                <div data-tilt data-tilt-max="9" data-lift="30">
                  <WindowPortrait
                    src={site.portrait_url}
                    priority
                    sizes="(min-width: 1024px) 36vw, 80vw"
                  />
                </div>
                <p className="hand sky-ink mt-6 text-center text-3xl text-night/70">
                  pemandangan dari kursi 11A ✈
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-night/55">(A) — Cerita singkat</p>
            <Reveal stagger={0.08} className="prose-site mt-6">
              {aboutParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  data-reveal
                  className={index === 0 ? "text-xl leading-relaxed text-night md:text-2xl" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <ScrubText className="serif-i mt-14 border-l-4 border-acid pl-6 text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02]">
              “{site.pull_quote}”
            </ScrubText>

            <div className="mt-16">
              <p className="eyebrow text-night/55">(B) — Yang saya pegang</p>
              <Reveal stagger={0.1} className="mt-6 grid gap-4 sm:grid-cols-3">
                {site.principles.map((principle, index) => (
                  <div key={principle.title} data-reveal>
                  <div
                    data-tilt="glare"
                    data-tilt-max="16"
                    className={
                      index === 1
                        ? "h-full rounded-[1.4rem] bg-acid p-5"
                        : index === 2
                          ? "h-full rounded-[1.4rem] bg-stage p-5 text-bone"
                          : "h-full rounded-[1.4rem] bg-night p-5 text-bone"
                    }
                  >
                    <p className="font-mono text-xs opacity-60">0{index + 1}</p>
                    <h3 className="mt-8 font-display text-3xl leading-[0.95]">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-75">
                      {principle.body}
                    </p>
                  </div>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <Depth tilt={12}>
      <section className="mx-3 mt-24 rounded-[2rem] bg-night py-24 text-bone shadow-[0_50px_90px_-40px_rgba(15,27,61,0.75)] md:mx-6 md:mt-36 md:rounded-[2.6rem] md:py-32">
        <div className="shell">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <p className="eyebrow text-bone/50 md:col-span-3">(C) — Kemampuan</p>
            <SplitReveal className="display-lg md:col-span-9">
              Bukan daftar sertifikat — <span className="serif-i text-acid">yang benar-benar dipakai.</span>
            </SplitReveal>
          </div>
          <Reveal as="ul" stagger={0.06} className="mt-14 grid gap-x-10 border-t border-bone/15 sm:grid-cols-2">
            {site.skills.map((skill, index) => (
              <li
                key={skill.label}
                data-reveal
                className="group relative flex gap-5 overflow-hidden border-b border-bone/15 py-6"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-bone/[0.06] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                <span aria-hidden="true" className="pointer-events-none absolute right-2 top-1/2 -translate-x-[60vw] -translate-y-1/2 text-2xl text-acid opacity-0 transition-[translate,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100">✈</span>
                <span className="font-mono text-xs text-bone/40 transition-colors duration-500 group-hover:text-acid">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
                  <h3 className="font-display text-[clamp(1.8rem,2.6vw,2.6rem)] leading-[0.95] transition-colors duration-500 group-hover:text-acid">
                    {skill.label}
                  </h3>
                  {skill.note ? (
                    <p className="mt-2 max-w-md text-bone/60">{skill.note}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      </Depth>

      {/* Chronicle */}
      <section className="shell py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-night/55">(D) — Kronik</p>
              <SplitReveal className="display-lg mt-6">
                Belajar sambil <span className="serif-i text-stage">memegang peran.</span>
              </SplitReveal>
              <div className="mt-8 rounded-[1.4rem] bg-bone-2 p-5">
                <p className="eyebrow text-night/50">Pendidikan formal</p>
                <p className="mt-2 font-display text-2xl leading-tight">{site.school}</p>
                <p className="mt-1 font-mono text-sm text-stage">{site.period}</p>
              </div>
              <Link href="/karya" className="btn btn-night mt-6" data-cursor="Buka">
                Lihat hasil kerjanya
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>

          <TimelineFlight className="lg:col-span-7 lg:col-start-6">
            {experiences.map((item) => (
              <li key={item.id} data-tl-item className="relative pb-10 pl-10 last:pb-0">
                <span
                  aria-hidden="true"
                  data-tl-dot
                  className="tl-dot absolute left-0 top-1.5 size-[0.95rem] rounded-full border-2 border-night bg-bone"
                />
                <p className="font-mono text-sm text-stage">{item.year}</p>
                <h3 className="mt-2 font-display text-[clamp(1.6rem,2.3vw,2.2rem)] leading-[1.05]">
                  {item.title}
                </h3>
                {item.role ? (
                  <p className="chip mt-3 bg-night text-bone">{item.role}</p>
                ) : null}
                {item.description ? (
                  <p className="mt-3 max-w-xl text-night/65">{item.description}</p>
                ) : null}
              </li>
            ))}
          </TimelineFlight>
        </div>
      </section>

      <ContactCta site={site} />
    </>
  );
}
