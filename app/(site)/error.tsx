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
    <div className="container-editorial flex min-h-[70svh] flex-col justify-center py-20">
      <p className="label mb-5 text-oxblood">Gangguan edisi</p>
      <h1 className="display-page max-w-4xl">
        Halaman ini
        <br />
        <em className="text-oxblood">sedang disusun ulang.</em>
      </h1>
      <p className="mt-6 max-w-lg font-body text-lg leading-relaxed text-cocoa">
        Ada gangguan kecil saat memuat terbitan. Coba muat ulang halaman; jika
        masih berlanjut, kembali ke beranda.
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-cocoa">
          Kode: {error.digest}
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-stamp">
          Coba lagi
        </button>
        <Link href="/" className="btn-outline">
          Kembali ke beranda
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
