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
    <div className="shell flex min-h-[78svh] flex-col justify-center pb-20 pt-32 md:pt-40">
      <p className="eyebrow border-b border-night/15 pb-3 text-night/55">
        (!) — Gangguan kecil
      </p>
      <h1 className="display-xl mt-10 max-w-[14ch]">
        Halaman ini <span className="serif-i text-stage">sedang disusun ulang.</span>
      </h1>
      <p className="lede mt-6 max-w-lg text-night/65">
        Ada gangguan saat memuat halaman. Coba muat ulang; jika masih
        berlanjut, kembali ke beranda.
      </p>
      {error.digest ? (
        <p className="eyebrow mt-3 text-night/45">Kode: {error.digest}</p>
      ) : null}
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-night">
          Coba lagi
        </button>
        <Link href="/" className="btn btn-line">
          Kembali ke beranda
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
