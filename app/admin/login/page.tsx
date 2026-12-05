import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { Seal } from "@/components/ui/seal";

export const metadata: Metadata = {
  title: "Masuk",
};

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-svh md:grid-cols-2">
      <section className="relative hidden flex-col justify-between overflow-hidden bg-ink p-10 text-paper-light md:flex lg:p-14">
        <div className="flex items-start justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            The Bilqis Review
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-light/60">
            Ed. 01 / 2026
          </span>
        </div>

        <div className="relative">
          <p className="label mb-6 text-caramel">Ruang Editor</p>
          <h1 className="max-w-lg font-display text-6xl leading-[0.92] tracking-[-0.04em] lg:text-7xl">
            Merawat cerita,
            <br />
            <em className="text-caramel">satu halaman</em>
            <br />
            demi satu.
          </h1>
          <p className="mt-8 max-w-sm font-body text-lg leading-relaxed text-paper-light/65">
            Tempat mengelola karya, galeri, profil, dan pesan yang masuk ke
            terbitan.
          </p>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="flex items-center gap-4">
            <Seal size={84} className="text-paper-light/80" />
            <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-paper-light/50">
              Bilqis Keysa Abiyana
              <br />
              SMAN 1 Gunungsindur
            </p>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-paper-light/40">
            Akses terbatas
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/3 size-[34rem] rounded-full border border-paper-light/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-1/3 size-[24rem] rounded-full border border-paper-light/10"
        />
      </section>

      <section className="admin-main flex flex-col justify-center bg-paper px-6 py-12 md:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-10 flex items-center justify-between md:justify-end">
            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 hover:text-ink md:hidden"
            >
              ← Situs
            </Link>
            <Link
              href="/"
              className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60 hover:text-ink md:block"
            >
              Kembali ke situs ↗
            </Link>
          </div>

          <div className="mb-10">
            <span className="mb-6 grid size-12 place-items-center border border-ink/50 font-display text-sm italic">
              BKA
            </span>
            <p className="label mb-3">Ruang Editor — 01</p>
            <h2 className="font-display text-4xl leading-none tracking-tight">
              Selamat datang
              <br />
              <em className="text-oxblood">kembali.</em>
            </h2>
            <p className="mt-4 font-body text-base leading-relaxed text-cocoa">
              Masuk untuk mengelola isi terbitan. Semua perubahan langsung
              tersimpan ke arsip.
            </p>
          </div>

          <LoginForm />
        </div>
      </section>
    </div>
  );
}
