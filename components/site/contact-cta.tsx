import Link from "next/link";
import { ArrowUpRight, MailIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { AvailabilityBadge } from "@/components/site/availability-badge";
import { PortraitArt } from "@/components/site/portrait-art";
import { instagramHref, whatsappHref } from "@/lib/links";
import type { SiteContent } from "@/lib/types";

export function ContactCta({ site }: { site: SiteContent }) {
  const wa = site.whatsapp ? whatsappHref(site.whatsapp) : null;

  return (
    <section className="container-editorial pb-20 md:pb-28" aria-labelledby="contact-cta">
      <div className="relative overflow-hidden rounded-[12px] border border-cream/18 bg-[radial-gradient(circle_at_18%_0%,#5a0f1b_0%,#3b0a12_45%,#1a0508_100%)] px-6 py-9 md:px-10 md:py-12">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full border border-rose/10" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 size-80 rounded-full bg-rose/10 blur-[90px]" />

        <div className="relative grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <p className="label mb-4 text-[8px] text-cream/40">04 — Contact</p>
            <h2
              id="contact-cta"
              className="font-display text-[clamp(2.4rem,4.5vw,4.4rem)] leading-[0.88] tracking-[-0.04em] text-cream"
            >
              Let&apos;s create
              <br />
              something
            </h2>
            <p className="mt-2 font-script text-[clamp(2.8rem,5vw,4.8rem)] leading-none text-rose">
              Beautiful
            </p>
            <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-cream/50">
              {site.availability}
            </p>
          </div>

          <div className="md:col-span-3 md:border-l md:border-cream/12 md:pl-6">
            <p className="label mb-2 text-[8px] text-cream/35">Currently</p>
            <p className="font-display text-2xl leading-tight text-cream">
              Available for
              <br />
              new projects
            </p>
            <p className="mt-2 font-body text-[11px] leading-relaxed text-cream/45">
              Undangan MC, kolaborasi pertunjukan, kepanitiaan, dan percakapan
              baru.
            </p>
            <Link href="/kontak" className="btn-cream mt-5">
              Mari bicara
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="md:col-span-4 md:flex md:items-end md:justify-end md:gap-5">
            <div className="hidden h-52 w-40 shrink-0 overflow-hidden border border-cream/15 sm:block">
              <PortraitArt
                src={site.portrait_url}
                className="h-full w-full"
                caption="Portrait — 02"
              />
            </div>
            <div className="min-w-0 space-y-3">
              {site.email ? (
                <a
                  href={`mailto:${site.email}`}
                  className="link-sweep flex items-center gap-2 font-body text-xs text-cream/65"
                >
                  <MailIcon className="size-3.5 text-rose" />
                  {site.email}
                </a>
              ) : (
                <p className="flex items-center gap-2 font-body text-xs text-cream/50">
                  <MailIcon className="size-3.5 text-rose" />
                  Formulir pesan
                </p>
              )}
              {site.instagram ? (
                <a
                  href={instagramHref(site.instagram)}
                  target="_blank"
                  rel="noreferrer"
                  className="link-sweep flex items-center gap-2 font-body text-xs text-cream/65"
                >
                  <InstagramIcon className="size-3.5 text-rose" />
                  Instagram
                </a>
              ) : null}
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="link-sweep flex items-center gap-2 font-body text-xs text-cream/65"
                >
                  <WhatsAppIcon className="size-3.5 text-rose" />
                  WhatsApp
                </a>
              ) : null}
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35">
                {site.location} · {site.school}
              </p>
              <AvailabilityBadge size={96} className="mt-4 text-cream/45" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
