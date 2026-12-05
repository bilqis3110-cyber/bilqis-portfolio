"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MailIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { AvailabilityBadge } from "@/components/site/availability-badge";
import { Magnetic } from "@/components/site/magnetic";
import { PortraitArt } from "@/components/site/portrait-art";
import { Tilt } from "@/components/site/tilt";
import { instagramHref, whatsappHref } from "@/lib/links";
import type { SiteContent } from "@/lib/types";

export function ContactCta({ site }: { site: SiteContent }) {
  const wa = site.whatsapp ? whatsappHref(site.whatsapp) : null;
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        card,
        {
          y: 70,
          rotateX: 9,
          scale: 0.97,
          autoAlpha: 0.3,
          transformPerspective: 1400,
        },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 82%", once: true },
        },
      );

      gsap.fromTo(
        card.querySelectorAll("[data-contact-reveal]"),
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 78%", once: true },
        },
      );
    }, card);

    return () => context.revert();
  }, []);

  return (
    <section className="container-editorial pb-20 md:pb-28" aria-labelledby="contact-cta">
      <div ref={cardRef}>
        <Tilt
          max={4}
          scale={1.004}
          className="relative overflow-hidden rounded-[12px] border border-cream/18 bg-[radial-gradient(circle_at_18%_0%,#5a0f1b_0%,#3b0a12_45%,#1a0508_100%)] px-6 py-9 md:px-10 md:py-12"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full border border-rose/10" />
          <div className="pointer-events-none absolute -bottom-32 right-1/4 size-80 rounded-full bg-rose/10 blur-[90px]" />

          <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
            <div className="sm:col-span-2 lg:col-span-5" data-contact-reveal>
              <p className="label mb-4 text-[8px] text-cream/40">04 — Contact</p>
              <h2
                id="contact-cta"
                className="font-display text-[clamp(2.4rem,4.5vw,4.4rem)] leading-[0.88] tracking-[-0.04em] text-cream"
              >
                Let&apos;s create
                <br />
                something
              </h2>
              <p className="contact-script mt-2 font-script text-[clamp(2.8rem,5vw,4.8rem)] leading-none text-rose">
                Beautiful
              </p>
              <p className="mt-5 max-w-sm font-body text-sm leading-relaxed text-cream/50">
                {site.availability}
              </p>
            </div>

            <div
              className="lg:col-span-3 lg:border-l lg:border-cream/12 lg:pl-6"
              data-contact-reveal
            >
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
              <Magnetic strength={0.18} className="mt-5">
                <Link href="/kontak" className="btn-cream" data-cursor="Kirim pesan">
                  Mari bicara
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </Magnetic>
            </div>

            <div
              className="md:flex md:items-end md:justify-end md:gap-5 lg:col-span-4"
              data-contact-reveal
            >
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
        </Tilt>
      </div>
    </section>
  );
}

