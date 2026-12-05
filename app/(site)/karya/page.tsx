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
        label="Selected Work"
        page="Archive — 2026"
        title={
          <>
            Karya &amp;
            <br />
            <em className="text-rose">catatan.</em>
          </>
        }
        lead="Dokumentasi dari panggung, kepanitiaan, dan meja kerja. Setiap karya punya peran, proses, dan pelajaran."
        aside={
          <div className="flex items-end gap-3 md:justify-end">
            <p className="font-display text-7xl leading-none tracking-[-0.05em] text-cream">
              {String(filtered.length).padStart(2, "0")}
            </p>
            <p className="mb-2 max-w-[7rem] font-mono text-[8px] uppercase leading-relaxed tracking-[0.18em] text-cream/40">
              {active ? `Karya dalam ${active}` : "Karya terbit"}
            </p>
          </div>
        }
      />

      <div className="container-editorial mt-10 md:mt-14">
        <div className="flex flex-wrap items-center gap-2 border-y border-cream/12 py-3">
          <Link
            href="/karya"
            className={cn(
              "border px-3 py-2 font-mono text-[8px] uppercase tracking-[0.16em] transition-colors",
              !active
                ? "border-cream bg-cream text-wine-deep"
                : "border-cream/20 text-cream/55 hover:border-cream/50 hover:text-cream",
            )}
          >
            Semua <sup className="ml-1 text-[7px]">{works.length}</sup>
          </Link>
          {categories.map((category) => {
            const count = works.filter((work) => work.category === category).length;
            return (
              <Link
                key={category}
                href={`/karya?kategori=${encodeURIComponent(category)}`}
                className={cn(
                  "border px-3 py-2 font-mono text-[8px] uppercase tracking-[0.16em] transition-colors",
                  active === category
                    ? "border-cream bg-cream text-wine-deep"
                    : "border-cream/20 text-cream/55 hover:border-cream/50 hover:text-cream",
                )}
              >
                {category} <sup className="ml-1 text-[7px]">{count}</sup>
              </Link>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="container-editorial mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 md:mt-14">
          {filtered.map((work, index) => (
            <WorkCard
              key={work.id}
              work={work}
              index={index}
              priority={index < 3}
            />
          ))}
        </div>
      ) : (
        <div className="container-editorial mt-10">
          <div className="border border-cream/15 p-8">
            <p className="label mb-3 text-[8px] text-cream/40">Arsip — kosong</p>
            <p className="max-w-xl font-display text-3xl leading-tight text-cream/75">
              Belum ada karya di kategori ini. Coba kategori lain, atau kembali
              ke seluruh arsip.
            </p>
            <Link href="/karya" className="btn-outline-cream mt-6">
              Seluruh arsip
            </Link>
          </div>
        </div>
      )}

      <div className="container-editorial mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-cream/12 pt-5">
        <p className="font-body text-sm italic text-cream/45">
          Arsip ini tumbuh seiring perjalanan.
        </p>
        <Link href="/kontak" className="label link-sweep inline-flex items-center gap-2 text-[8px] text-cream/55">
          Ajak kolaborasi
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </>
  );
}
