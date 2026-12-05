import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkCard } from "@/components/site/work-card";
import type { Work } from "@/lib/types";

export function SelectedWorks({ works }: { works: Work[] }) {
  const selected = works.slice(0, 3);

  return (
    <section className="container-editorial py-20 md:py-28" aria-labelledby="karya-title">
      <SectionHeading
        index="02"
        label="Arsip Karya"
        title={
          <span id="karya-title">
            Karya yang
            <br />
            <em className="text-oxblood">layak dicatat.</em>
          </span>
        }
        note="Dokumentasi dari panggung, kepanitiaan, dan meja kerja — hal-hal yang saya kerjakan dengan sungguh-sungguh."
        href="/karya"
        hrefLabel="Seluruh arsip"
      />

      {selected.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-12 md:gap-x-6 lg:gap-x-8">
          {selected.map((work, index) => {
            const layout =
              index === 0
                ? "md:col-span-7"
                : index === 1
                  ? "md:col-span-4 md:col-start-9 md:mt-20"
                  : "md:col-span-5 md:col-start-3 md:mt-4";

            return (
              <div key={work.id} className={layout}>
                <WorkCard work={work} index={index} priority={index === 0} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-12 border border-ink/25 bg-paper-light p-10 md:mt-16">
          <p className="label mb-3">Arsip — kosong</p>
          <p className="max-w-xl font-display text-3xl leading-tight">
            Karya pertama sedang disiapkan. Sementara itu, kenali perjalanannya
            lebih dulu.
          </p>
          <Link href="/tentang" className="btn-outline mt-6">
            Baca profil
          </Link>
        </div>
      )}
    </section>
  );
}
