import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";

export default function SiteNotFound() {
  return (
    <div className="shell flex min-h-[86svh] flex-col justify-center pb-20 pt-32 md:pt-40">
      <p className="eyebrow border-b border-night/15 pb-3 text-night/55">
        (404) — Halaman tidak ditemukan
      </p>
      <div className="relative mt-8">
        <p
          aria-hidden="true"
          className="display-xxl select-none text-[38vw] leading-[0.8] text-night [font-variation-settings:'wdth'_100,'opsz'_96]"
        >
          4<span className="text-stage">0</span>4
        </p>
        <span className="chip absolute right-[8%] top-[12%] rotate-[8deg] bg-acid px-5 py-3 text-sm text-night">
          Ups, salah panggung ✦
        </span>
      </div>
      <h1 className="mt-8 max-w-2xl text-[clamp(1.8rem,3.4vw,3rem)] font-bold leading-tight tracking-tight">
        Halaman ini <span className="serif-i text-stage">belum masuk edisi.</span>
      </h1>
      <p className="lede mt-4 max-w-lg text-night/65">
        Mungkin tautannya berubah, mungkin halamannya belum ditulis. Arsipnya
        masih ada di tempat lain.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-night">
          Kembali ke beranda
          <ArrowUpRight className="size-3.5" />
        </Link>
        <Link href="/karya" className="btn btn-line">
          Lihat karya
        </Link>
      </div>
    </div>
  );
}
