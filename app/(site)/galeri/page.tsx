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
        index="04"
        label="Arsip Visual"
        page="04"
        title={
          <>
            Potongan
            <br />
            <em className="text-oxblood">dari perjalanan.</em>
          </>
        }
        lead="Sebuah arsip visual tentang panggung, alam, kepemimpinan, dan ruang belajar — disusun seperti halaman majalah."
        aside={
          <div className="flex items-end gap-3 md:justify-end">
            <p className="font-display text-7xl leading-none tracking-tight text-oxblood">
              {String(items.length).padStart(2, "0")}
            </p>
            <p className="mb-2 max-w-[7rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-cocoa">
              Plate dalam arsip
            </p>
          </div>
        }
      />

      <section className="container-editorial mt-12 md:mt-16">
        {items.length > 0 ? (
          <GalleryGrid items={items} />
        ) : (
          <div className="border border-ink/25 bg-paper-light p-10">
            <p className="label mb-3">Arsip — sedang dikurasi</p>
            <p className="max-w-xl font-display text-3xl leading-tight">
              Foto-foto akan hadir di sini. Untuk sementara, biarkan halaman ini
              bernapas.
            </p>
            <Link href="/kontak" className="btn-outline mt-6">
              Hubungi Bilqis
            </Link>
          </div>
        )}
      </section>

      <div className="container-editorial mt-16 flex flex-col gap-5 border-t border-ink/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md font-body text-base italic leading-snug text-cocoa">
          Arsip ini akan terus bertambah seiring perjalanan. Untuk sementara,
          biarkan enam plate ini berbicara.
        </p>
        <Link href="/kontak" className="label link-sweep inline-flex items-center gap-2">
          Ajak kolaborasi
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </>
  );
}
