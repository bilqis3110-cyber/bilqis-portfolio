import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { splitParagraphs } from "@/lib/utils";
import type { SiteContent } from "@/lib/types";

export function Manifesto({ site }: { site: SiteContent }) {
  const body = splitParagraphs(site.manifesto_body);

  return (
    <section className="container-editorial py-20 md:py-28" aria-labelledby="manifesto-title">
      <SectionHeading
        index="01"
        label="Catatan Editor"
        title={
          <span id="manifesto-title">
            Tentang,
            <br />
            <em className="text-oxblood">secara singkat.</em>
          </span>
        }
        note="Bukan daftar prestasi. Ini tentang cara saya belajar, memimpin, dan menyelesaikan hal-hal yang saya mulai."
        href="/tentang"
        hrefLabel="Profil lengkap"
      />

      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <Reveal>
            <blockquote className="display-quote max-w-md text-balance">
              <span className="mr-1 font-display text-5xl leading-none text-caramel">
                “
              </span>
              {site.pull_quote}
              <span className="ml-1 font-display text-5xl leading-none text-caramel">
                ”
              </span>
            </blockquote>
          </Reveal>

          <Reveal delay={0.12} className="mt-10">
            <div className="relative border border-ink/20 bg-paper-light p-5">
              <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                <span className="label">Catatan — 001</span>
                <span className="label">BKA</span>
              </div>
              <div className="mt-10 border-t border-ink/20 pt-6">
                <p className="font-display text-3xl italic leading-none tracking-tight">
                  “Percaya diri bukan berarti paling keras. Ia berarti paling siap.”
                </p>
                <div className="mt-8 flex items-end justify-between gap-4">
                  <div>
                    <p className="label">Tertanda</p>
                    <p className="mt-1 font-display text-2xl italic">
                      Bilqis Keysa Abiyana
                    </p>
                  </div>
                  <span className="grid size-12 place-items-center rounded-full border border-ink/40 font-mono text-[8px] uppercase tracking-widest">
                    Ed. 01
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="dropcap prose-editorial">
              {site.manifesto_lead}
            </p>
          </Reveal>

          {body.map((paragraph, index) => (
            <Reveal key={index} delay={0.04 * (index + 1)}>
              <p className="prose-editorial mt-6">{paragraph}</p>
            </Reveal>
          ))}

          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-ink/20 pt-5">
              <Link href="/tentang" className="btn-outline">
                Kenali lebih dekat
                <ArrowUpRight className="size-4" />
              </Link>
              <p className="max-w-xs font-body text-sm italic leading-snug text-cocoa">
                {site.availability}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-ink/20 py-6 md:mt-24 md:grid-cols-4">
        {[
          ["Basis", site.location],
          ["Pendidikan", `${site.school} · ${site.period}`],
          ["Peran", "Ketua Pramuka 2025/2026"],
          ["Bahasa", "Indonesia & Inggris"],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="label mb-2">{label}</p>
            <p className="font-body text-base leading-snug text-ink/85">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
