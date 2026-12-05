import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-wine-deep px-6 text-center text-cream">
      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-rose/75">
        404 — Bilqis Keysa Abiyana
      </p>
      <h1 className="mt-6 max-w-2xl font-display text-6xl leading-[0.88] tracking-tight md:text-8xl">
        Halaman ini belum masuk edisi.
      </h1>
      <p className="mt-5 max-w-md font-body text-sm text-cream/50 md:text-base">
        Tautannya mungkin berubah. Kembali ke halaman utama untuk membuka
        terbitan.
      </p>
      <Link href="/" className="btn-cream mt-8">
        Kembali ke beranda
      </Link>
    </main>
  );
}
