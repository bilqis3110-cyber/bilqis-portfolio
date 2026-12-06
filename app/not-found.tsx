import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-bone px-6 text-center text-night">
      <p className="eyebrow text-night/55">404 — Bilqis Keysa Abiyana</p>
      <h1 className="display-xl mt-6 max-w-3xl">
        Halaman ini <span className="serif-i text-stage">belum ada.</span>
      </h1>
      <p className="lede mt-5 max-w-md text-night/65">
        Tautannya mungkin berubah. Kembali ke halaman utama.
      </p>
      <Link href="/" className="btn btn-night mt-8">
        Kembali ke beranda
      </Link>
    </main>
  );
}
