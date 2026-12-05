import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { instagramHref, whatsappHref } from "@/lib/links";
import type { SiteContent } from "@/lib/types";

const links = [
  { href: "/tentang", label: "Tentang" },
  { href: "/karya", label: "Karya" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteFooter({ site }: { site: SiteContent }) {
  const wa = site.whatsapp ? whatsappHref(site.whatsapp) : null;

  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-wine-deep">
      <div className="pointer-events-none absolute -right-32 top-0 size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(201,139,139,0.12),transparent_65%)]" />

      <div className="container-editorial relative pt-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label mb-5 text-rose/70">Bilqis Keysa Abiyana</p>
            <p className="max-w-md font-display text-4xl leading-[0.95] tracking-tight text-cream md:text-5xl">
              Mari membuat sesuatu
              <br />
              yang <span className="font-script text-rose">bercerita.</span>
            </p>
            <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-cream/55">
              {site.availability}
            </p>
            <Link href="/kontak" className="btn-cream mt-7">
              Mulai percakapan
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="label mb-4 text-cream/35">Navigasi</p>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-sweep font-body text-sm text-cream/65 hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="link-sweep font-body text-sm text-cream/40 hover:text-cream"
                >
                  Ruang Editor
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label mb-4 text-cream/35">Kontak</p>
            <ul className="space-y-2.5 font-body text-sm text-cream/65">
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
              {wa ? (
                <li>
                  <a
                    className="link-sweep"
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
              ) : null}
              <li className="text-cream/40">{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 overflow-hidden border-b border-cream/10 pb-1">
          <p className="whitespace-nowrap font-display text-[clamp(4.5rem,16vw,16rem)] leading-[0.72] tracking-[-0.055em] text-cream">
            BILQIS<span className="font-script text-rose">.</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 py-6 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Bilqis Keysa Abiyana · Creative Portfolio</p>
          <p className="flex flex-wrap items-center gap-4">
            <span>Public Speaking · Leadership · Stories</span>
            {site.instagram ? (
              <a
                href={instagramHref(site.instagram)}
                target="_blank"
                rel="noreferrer"
                className="link-sweep text-cream/50 hover:text-cream"
              >
                Instagram
              </a>
            ) : null}
            <Link href="/kontak" className="link-sweep text-cream/50 hover:text-cream">
              Kontak
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
