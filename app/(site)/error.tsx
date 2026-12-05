"use client";

import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container-editorial flex min-h-[70svh] flex-col justify-center pb-20 pt-36 md:pt-44">
      <p className="label mb-5 text-[8px] text-rose/75">Gangguan edisi</p>
      <h1 className="display-page max-w-4xl text-cream">
        Halaman ini
        <br />
        <em className="text-rose">sedang disusun ulang.</em>
      </h1>
      <p className="mt-6 max-w-lg font-body text-sm leading-relaxed text-cream/50 md:text-base">
        Ada gangguan kecil saat memuat terbitan. Coba muat ulang halaman; jika
        masih berlanjut, kembali ke beranda.
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35">
          Kode: {error.digest}
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-cream">
          Coba lagi
        </button>
        <Link href="/" className="btn-outline-cream">
          Kembali ke beranda
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
