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
        label="Gallery"
        page="Visual archive — 2026"
        title={
          <>
            Potongan
            <br />
            <em className="text-rose">dari perjalanan.</em>
          </>
        }
        lead="Sebuah arsip visual tentang panggung, alam, kepemimpinan, dan ruang belajar — disusun seperti halaman majalah."
        aside={
          <div className="flex items-end gap-3 md:justify-end">
            <p className="font-display text-7xl leading-none tracking-[-0.05em] text-cream">
              {String(items.length).padStart(2, "0")}
            </p>
            <p className="mb-2 max-w-[7rem] font-mono text-[8px] uppercase leading-relaxed tracking-[0.18em] text-cream/40">
              Plate dalam arsip
            </p>
          </div>
        }
      />

      <section className="container-editorial mt-10 md:mt-14">
        {items.length > 0 ? (
          <GalleryGrid items={items} />
        ) : (
          <div className="border border-cream/15 p-8">
            <p className="label mb-3 text-[8px] text-cream/40">Arsip — sedang dikurasi</p>
            <p className="max-w-xl font-display text-3xl leading-tight text-cream/70">
              Foto-foto akan hadir di sini. Untuk sementara, biarkan halaman ini
              bernapas.
            </p>
            <Link href="/kontak" className="btn-outline-cream mt-6">
              Hubungi Bilqis
            </Link>
          </div>
        )}
      </section>

      <div className="container-editorial mt-16 flex flex-col gap-5 border-t border-cream/12 pb-16 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md font-body text-sm italic leading-snug text-cream/45">
          Arsip ini akan terus bertambah seiring perjalanan. Untuk sementara,
          biarkan enam plate ini berbicara.
        </p>
        <Link href="/kontak" className="label link-sweep inline-flex items-center gap-2 text-[8px] text-cream/55">
          Ajak kolaborasi
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </>
  );
}
