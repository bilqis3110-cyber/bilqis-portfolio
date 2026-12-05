import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-paper px-6 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-oxblood">
        404 — The Bilqis Review
      </p>
      <h1 className="mt-6 max-w-2xl font-display text-6xl leading-[0.9] tracking-tight md:text-8xl">
        Halaman ini belum masuk edisi.
      </h1>
      <p className="mt-5 max-w-md font-body text-lg text-cocoa">
        Tautannya mungkin berubah. Kembali ke halaman utama untuk membuka
        terbitan.
      </p>
      <Link href="/" className="btn-stamp mt-8">
        Kembali ke beranda
      </Link>
    </main>
  );
}
