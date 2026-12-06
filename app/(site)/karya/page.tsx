import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Depth } from "@/components/site/depth";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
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
        label="Karya"
        page="Arsip — 2026"
        title={
          <>
            Karya &amp; <span className="serif-i text-stage">catatan.</span>
          </>
        }
        lead="Dokumentasi dari panggung, kepanitiaan, dan meja kerja. Setiap karya punya peran, proses, dan pelajaran."
        aside={
          <div className="flex items-end gap-3 md:justify-end">
            <p className="display-xxl text-8xl leading-[0.8]">
              {String(filtered.length).padStart(2, "0")}
            </p>
            <p className="eyebrow mb-1 max-w-[8rem] text-night/50">
              {active ? `Karya dalam ${active}` : "Karya terbit"}
            </p>
          </div>
        }
      />

      <div className="shell mt-12 md:mt-16">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/karya"
            data-magnetic="0.35"
            className={cn(
              "chip border transition-colors duration-300",
              !active
                ? "border-night bg-night text-bone"
                : "border-night/20 hover:border-night hover:bg-night hover:text-bone",
            )}
          >
            Semua <sup className="ml-0.5 opacity-60">{works.length}</sup>
          </Link>
          {categories.map((category) => {
            const count = works.filter((work) => work.category === category).length;
            return (
              <Link
                key={category}
                href={`/karya?kategori=${encodeURIComponent(category)}`}
                data-magnetic="0.35"
                className={cn(
                  "chip border transition-colors duration-300",
                  active === category
                    ? "border-night bg-night text-bone"
                    : "border-night/20 hover:border-night hover:bg-night hover:text-bone",
                )}
              >
                {category} <sup className="ml-0.5 opacity-60">{count}</sup>
              </Link>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <Depth tilt={8} far={360}>
        <Reveal
          stagger={0.08}
          className="shell mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-14"
        >
          {filtered.map((work, index) => (
            <div
              key={work.id}
              data-reveal
              className={index % 3 === 1 ? "lg:mt-20" : undefined}
            >
              <div
                data-tilt="glare"
                data-tilt-max="14"
                data-speed={index % 3 === 1 ? "0.06" : undefined}
                className="rounded-[1.1rem]"
              >
                <WorkCard work={work} index={index} priority={index < 3} />
              </div>
            </div>
          ))}
        </Reveal>
        </Depth>
      ) : (
        <div className="shell mt-10">
          <div className="rounded-[1.6rem] bg-bone-2 p-8">
            <p className="eyebrow mb-3 text-night/50">Arsip — kosong</p>
            <p className="max-w-xl text-3xl font-semibold leading-tight">
              Belum ada karya di kategori ini. Coba kategori lain, atau kembali
              ke seluruh arsip.
            </p>
            <Link href="/karya" className="btn btn-night mt-6">
              Seluruh arsip
            </Link>
          </div>
        </div>
      )}

      <div className="shell mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-night/15 py-8">
        <p className="serif-i text-2xl text-night/70">
          Arsip ini tumbuh seiring perjalanan.
        </p>
        <Link href="/kontak" className="btn btn-line">
          Ajak kolaborasi
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </>
  );
}
