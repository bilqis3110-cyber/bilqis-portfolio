import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { PageHeader } from "@/components/site/page-header";
import { getGallery } from "@/lib/data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Arsip visual Bilqis Keysa Abiyana — panggung, alam, kepemimpinan, teks, laporan, dan ruang belajar.",
  alternates: { canonical: "/galeri" },
};

export default async function GaleriPage() {
  const items = await getGallery();

  return (
    <>
      <PageHeader
        index="03"
        label="Galeri"
        page="Arsip visual — 2026"
        title={
          <>
            Potongan <span className="serif-i text-stage">dari perjalanan.</span>
          </>
        }
        lead="Sebuah arsip visual tentang panggung, alam, kepemimpinan, dan ruang belajar — disusun seperti halaman majalah."
        aside={
          <div className="flex items-end gap-3 md:justify-end">
            <p className="display-xxl text-8xl leading-[0.8]">
              {String(items.length).padStart(2, "0")}
            </p>
            <p className="eyebrow mb-1 max-w-[8rem] text-night/50">
              Foto dalam arsip
            </p>
          </div>
        }
      />

      <section className="shell mt-14 md:mt-20">
        {items.length > 0 ? (
          <GalleryGrid items={items} />
        ) : (
          <div className="rounded-[1.6rem] bg-bone-2 p-8">
            <p className="eyebrow mb-3 text-night/50">Arsip — sedang dikurasi</p>
            <p className="max-w-xl text-3xl font-semibold leading-tight">
              Foto-foto akan hadir di sini. Untuk sementara, biarkan halaman ini
              bernapas.
            </p>
            <Link href="/kontak" className="btn btn-night mt-6">
              Hubungi Bilqis
            </Link>
          </div>
        )}
      </section>

      <div className="shell mt-16 flex flex-col gap-5 border-t border-night/15 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="serif-i max-w-md text-2xl leading-snug text-night/70">
          Arsip ini akan terus bertambah seiring perjalanan.
        </p>
        <Link href="/kontak" className="btn btn-line">
          Ajak kolaborasi
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </>
  );
}
