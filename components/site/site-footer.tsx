import Link from "next/link";
import { FooterName } from "@/components/site/footer-name";
import { instagramHref, whatsappHref } from "@/lib/links";
import type { SiteContent } from "@/lib/types";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/karya", label: "Karya" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

/**
 * Arrival. The page fades into a starry night, thanks the passenger and
 * signs off with the name rising from the horizon.
 */
export function SiteFooter({ site }: { site: SiteContent }) {
  const wa = site.whatsapp ? whatsappHref(site.whatsapp) : null;

  return (
    <footer className="relative isolate overflow-hidden text-bone">
      <div
        aria-hidden="true"
        className="footer-fade absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,15,43,0)_0%,rgba(7,15,43,0.92)_22%,#070f2b_100%)]"
      />
      <div aria-hidden="true" className="footer-stars absolute inset-0 -z-10" />

      <div className="shell pt-32 md:pt-44">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-acid">Kedatangan · Arrival</p>
            <p className="mt-4 font-display text-4xl leading-[1.02] md:text-5xl">
              Terima kasih telah terbang bersama{" "}
              <span className="text-acid">BK&nbsp;Air.</span>
            </p>
            <p className="hand mt-4 text-3xl text-bone/70">sampai jumpa di penerbangan berikutnya ✈</p>
            <p className="mt-5 max-w-sm text-bone/55">{site.availability}</p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow mb-5 text-bone/40">Navigasi</p>
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group inline-flex items-center gap-2 font-display text-2xl">
                    <span className="roll">
                      <span>{link.label}</span>
                      <span aria-hidden="true" className="text-acid">
                        {link.label}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5 text-bone/40">Menara kontrol</p>
            <ul className="space-y-2 text-lg text-bone/75">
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
                  <a className="link-sweep" href={instagramHref(site.instagram)} target="_blank" rel="noreferrer">
                    Instagram
                  </a>
                </li>
              ) : null}
              {wa ? (
                <li>
                  <a className="link-sweep" href={wa} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </li>
              ) : null}
              <li className="text-bone/45">{site.location}</li>
              <li className="text-bone/45">{site.school}</li>
            </ul>
          </div>
        </div>
      </div>

      <FooterName />

      <div className="shell">
        <div className="eyebrow flex flex-col gap-3 border-t border-bone/15 py-6 text-bone/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.display_name}</p>
          <p>Penerbangan BK-26 · GNS ✈ MSD</p>
          <Link href="/admin" className="link-sweep w-fit hover:text-bone">
            Ruang editor
          </Link>
        </div>
      </div>
    </footer>
  );
}
