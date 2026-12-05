import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { WorkCover } from "@/components/site/work-cover";
import type { Work } from "@/lib/types";

export function SelectedWorks({ works }: { works: Work[] }) {
  return (
    <section className="container-editorial py-20 md:py-28" aria-labelledby="selected-work">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="label mb-4 text-[8px] text-cream/40">
            02 — Selected Work
          </p>
          <h2
            id="selected-work"
            className="display-section text-cream"
          >
            Selected
            <br />
            <em className="text-rose">Work</em>
          </h2>
          <p className="mt-5 max-w-[16rem] font-body text-sm leading-relaxed text-cream/50">
            Pilihan dokumentasi dari panggung, kepanitiaan, dan meja kerja.
            Setiap karya punya peran, proses, dan pelajaran.
          </p>
          <span className="mt-5 block font-display text-2xl text-rose/70">✦</span>
          <Link href="/karya" className="btn-outline-cream mt-7">
            View all work
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="md:col-span-8">
          {works.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {works.slice(0, 3).map((work, index) => (
                <Link
                  key={work.id}
                  href={`/karya/${work.slug}`}
                  className="group block"
                  data-cursor="Buka karya"
                >
                  <div className="relative aspect-[3/4] overflow-hidden border border-cream/12">
                    <WorkCover work={work} index={index} priority={index === 0} />
                    <span className="absolute left-3 top-3 z-10 grid size-7 place-items-center rounded-full border border-cream/25 bg-wine-deep/35 text-[8px] text-cream/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-cream/12 pt-2">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/45">
                      {work.category}
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35">
                      {work.year ?? "—"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex h-full min-h-64 items-center border border-cream/15 p-8">
              <p className="max-w-md font-display text-3xl leading-tight text-cream/70">
                Arsip karya sedang disiapkan. Sementara itu, kenali perjalanannya
                lebih dulu.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
