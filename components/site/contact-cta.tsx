import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Magnetic } from "@/components/site/magnetic";
import type { SiteContent } from "@/lib/types";

export function ContactCta({ site }: { site: SiteContent }) {
  return (
    <section className="container-editorial pb-8 pt-20 md:pb-14 md:pt-28" aria-labelledby="kontak-cta">
      <div className="rule flex items-center justify-between py-3">
        <span className="label">05 — Surat & Undangan</span>
        <span className="label hidden sm:block">Balasan 1–2 hari</span>
      </div>

      <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="label mb-6 text-oxblood">
            Kolaborasi · Undangan · Percakapan
          </p>
          <h2 id="kontak-cta" className="display-hero">
            Mari
            <br />
            <em className="text-oxblood">bercerita.</em>
          </h2>
        </div>

        <div className="md:col-span-4 md:pb-3">
          <p className="max-w-sm font-body text-lg leading-relaxed text-cocoa">
            {site.availability}
          </p>
          <div className="mt-6">
            <Magnetic strength={0.22}>
              <Link href="/kontak" className="btn-stamp" data-cursor="Kirim pesan">
                Tulis pesan
                <ArrowUpRight className="size-4" />
              </Link>
            </Magnetic>
          </div>
          <div className="mt-8 space-y-2 border-t border-ink/20 pt-4">
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="link-sweep block font-body text-base text-ink/80"
              >
                {site.email}
              </a>
            ) : (
              <p className="font-body text-base italic text-cocoa">
                Formulir adalah jalur tercepat.
              </p>
            )}
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cocoa">
              {site.location} · {site.school}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
