import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { instagramHref } from "@/lib/links";
import type { SiteContent } from "@/lib/types";

const links = [
  { href: "/tentang", label: "Tentang" },
  { href: "/karya", label: "Karya" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteFooter({ site }: { site: SiteContent }) {
  return (
    <footer className="mt-24 border-t border-ink/25 bg-paper-deep">
      <div className="container-editorial pt-12 md:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label mb-4">Kolofon</p>
            <p className="max-w-sm font-display text-3xl leading-tight tracking-tight md:text-4xl">
              {site.availability}
            </p>
            <Link href="/kontak" className="btn-stamp mt-6">
              Mulai percakapan
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="label mb-4">Navigasi</p>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-sweep font-body text-lg text-ink/80 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label mb-4">Kontak</p>
            <ul className="space-y-2 font-body text-lg text-ink/80">
              {site.email ? (
                <li>
                  <a className="link-sweep" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </li>
              ) : (
                <li>
                  <Link className="link-sweep" href="/kontak">
                    Formulir pesan
                  </Link>
                </li>
              )}
              {site.instagram ? (
                <li>
                  <a
                    className="link-sweep"
                    href={instagramHref(site.instagram)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>
                </li>
              ) : null}
              <li className="text-cocoa">{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 overflow-hidden border-b border-ink/20 pb-2">
          <p className="whitespace-nowrap font-display text-[clamp(4rem,15.5vw,15rem)] leading-[0.75] tracking-[-0.055em]">
            BILQIS<span className="italic text-oxblood">.</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 py-6 font-mono text-[9px] uppercase tracking-[0.16em] text-cocoa md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Bilqis Keysa Abiyana · Edisi 01 / 2026
          </p>
          <p className="flex items-center gap-4">
            <span>Dirancang sebagai majalah, bukan template.</span>
            <Link href="/admin" className="link-sweep text-ink">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
