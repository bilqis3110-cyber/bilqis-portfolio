import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Seal } from "@/components/ui/seal";

export default function SiteNotFound() {
  return (
    <div className="container-editorial flex min-h-[78svh] flex-col justify-center pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="flex items-center justify-between gap-4 border-b border-cream/15 py-3">
        <span className="label text-[8px] text-cream/40">
          <span className="text-rose">404</span> — Halaman tidak ditemukan
        </span>
        <span className="label text-[8px] text-cream/40">Hlm. ?</span>
      </div>

      <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8">
          <p className="label mb-5 text-[8px] text-rose/75">Koreksi cetak</p>
          <h1 className="display-page text-cream">
            Halaman ini
            <br />
            <em className="text-rose">belum masuk edisi.</em>
          </h1>
          <p className="mt-6 max-w-lg font-body text-sm leading-relaxed text-cream/50 md:text-base">
            Mungkin tautannya berubah, mungkin halamannya belum ditulis. Yang
            jelas, arsipnya masih ada di tempat lain.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-cream">
              Kembali ke beranda
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link href="/karya" className="btn-outline-cream">
              Lihat arsip karya
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 md:justify-self-end">
          <div className="flex flex-col items-center gap-4 border border-cream/15 bg-wine/25 p-8">
            <p className="font-display text-8xl leading-none tracking-tighter text-cream/15">
              404
            </p>
            <Seal size={112} className="text-cream/60" />
            <p className="max-w-[10rem] text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-cream/35">
              Silakan kembali ke halaman yang masih terbit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
