import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { PageHeader } from "@/components/site/page-header";
import { WorkCard } from "@/components/site/work-card";
import { getWorks } from "@/lib/data";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Karya",
  description:
    "Arsip karya Bilqis Keysa Abiyana — MC, monolog, pembacaan puisi, kepanitiaan, dan laporan pertanggungjawaban.",
  alternates: { canonical: "/karya" },
};

const layouts = [
  "md:col-span-7",
  "md:col-span-4 md:col-start-9 md:mt-24",
  "md:col-span-5 md:col-start-2",
  "md:col-span-4 md:col-start-8 md:mt-16",
  "md:col-span-6 md:col-start-4",
  "md:col-span-4 md:col-start-9 md:mt-20",
];

export default async function KaryaPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const [params, works] = await Promise.all([searchParams, getWorks()]);
  const categories = Array.from(new Set(works.map((work) => work.category))).sort(
    (a, b) => a.localeCompare(b, "id"),
  );
  const requested = params.kategori?.trim();
  const active = requested && categories.includes(requested) ? requested : null;
  const filtered = active
    ? works.filter((work) => work.category === active)
    : works;

  return (
    <>
      <PageHeader
        index="02"
        label="Arsip Karya"
        page="03"
        title={
          <>
            Karya &
            <br />
            <em className="text-oxblood">catatan.</em>
          </>
        }
        lead="Dokumentasi dari panggung, kepanitiaan, dan meja kerja. Setiap karya punya peran, proses, dan pelajaran."
        aside={
          <div className="flex items-end gap-3 md:justify-end">
            <p className="font-display text-7xl leading-none tracking-tight text-oxblood">
              {String(filtered.length).padStart(2, "0")}
            </p>
            <p className="mb-2 max-w-[7rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-cocoa">
              {active ? `Karya dalam ${active}` : "Karya terbit"}
            </p>
          </div>
        }
      />

      <div className="container-editorial mt-12 md:mt-16">
        <div className="flex flex-wrap items-center gap-2 border-y border-ink/20 py-4">
          <Link
            href="/karya"
            className={cn(
              "border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
              !active
                ? "border-ink bg-ink text-paper-light"
                : "border-ink/30 text-ink/70 hover:border-ink hover:text-ink",
            )}
          >
            Semua <sup className="ml-1 text-[8px]">{works.length}</sup>
          </Link>
          {categories.map((category) => {
            const count = works.filter((work) => work.category === category).length;
            return (
              <Link
                key={category}
                href={`/karya?kategori=${encodeURIComponent(category)}`}
                className={cn(
                  "border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                  active === category
                    ? "border-ink bg-ink text-paper-light"
                    : "border-ink/30 text-ink/70 hover:border-ink hover:text-ink",
                )}
              >
                {category} <sup className="ml-1 text-[8px]">{count}</sup>
              </Link>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="container-editorial mt-12 grid grid-cols-1 gap-12 md:mt-16 md:grid-cols-12 md:gap-x-6 md:gap-y-4 lg:gap-x-8">
          {filtered.map((work, index) => (
            <div key={work.id} className={layouts[index % layouts.length]}>
              <WorkCard work={work} index={index} priority={index < 2} />
            </div>
          ))}
        </div>
      ) : (
        <div className="container-editorial mt-12">
          <div className="border border-ink/25 bg-paper-light p-10">
            <p className="label mb-3">Arsip — kosong</p>
            <p className="max-w-xl font-display text-3xl leading-tight">
              Belum ada karya di kategori ini. Coba kategori lain, atau kembali
              ke seluruh arsip.
            </p>
            <Link href="/karya" className="btn-outline mt-6">
              Seluruh arsip
            </Link>
          </div>
        </div>
      )}

      <div className="container-editorial mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-5">
        <p className="font-body text-base italic text-cocoa">
          Arsip ini tumbuh seiring perjalanan.
        </p>
        <Link href="/kontak" className="label link-sweep inline-flex items-center gap-2">
          Ajak kolaborasi
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </>
  );
}
