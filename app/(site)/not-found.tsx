import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Seal } from "@/components/ui/seal";

export default function SiteNotFound() {
  return (
    <div className="container-editorial flex min-h-[78svh] flex-col justify-center py-16 md:py-24">
      <div className="rule flex items-center justify-between py-3">
        <span className="label">
          <span className="text-oxblood">404</span> — Halaman tidak ditemukan
        </span>
        <span className="label">Hlm. ?</span>
      </div>

      <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:items-center">
        <div className="md:col-span-8">
          <p className="label mb-5 text-oxblood">Koreksi cetak</p>
          <h1 className="display-page">
            Halaman ini
            <br />
            <em className="text-oxblood">belum masuk edisi.</em>
          </h1>
          <p className="mt-6 max-w-lg font-body text-lg leading-relaxed text-cocoa">
            Mungkin tautannya berubah, mungkin halamannya belum ditulis. Yang
            jelas, arsipnya masih ada di tempat lain.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="btn-stamp">
              Kembali ke beranda
              <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/karya" className="btn-outline">
              Lihat arsip karya
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 md:justify-self-end">
          <div className="flex flex-col items-center gap-4 border border-ink/20 bg-paper-light p-8">
            <p className="font-display text-8xl leading-none tracking-tighter text-ink/20">
              404
            </p>
            <Seal size={112} />
            <p className="max-w-[10rem] text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-cocoa">
              Silakan kembali ke halaman yang masih terbit.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
