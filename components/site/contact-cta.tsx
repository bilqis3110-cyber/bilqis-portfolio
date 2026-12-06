"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Magnetic } from "@/components/site/magnetic";
import { instagramHref, whatsappHref } from "@/lib/links";
import { gsap, reducedMotion, registerGsap } from "@/lib/motion";
import type { SiteContent } from "@/lib/types";

/**
 * The invitation, under the night sky. The heading glides in line by
 * line, and a lit runway rushes towards the reader as the page comes in
 * to land.
 */
export function ContactCta({ site }: { site: SiteContent }) {
  const rootRef = useRef<HTMLElement>(null);
  const wa = site.whatsapp ? whatsappHref(site.whatsapp) : null;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    registerGsap();

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-cta-line]").forEach((line, index) => {
        gsap.fromTo(
          line,
          { xPercent: index % 2 === 0 ? -14 : 14, autoAlpha: 0.2 },
          {
            xPercent: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top bottom", end: "top 15%", scrub: true },
          },
        );
      });

      gsap.fromTo(
        "[data-runway]",
        { scaleY: 0.35, scaleX: 0.7, autoAlpha: 0.3 },
        {
          scaleY: 1,
          scaleX: 1,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 60%", end: "bottom bottom", scrub: true },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      data-cta
      className="relative isolate overflow-hidden pb-[34vh] pt-32 text-bone md:pt-44"
      aria-labelledby="contact-cta"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(7,15,43,0)_0%,rgba(7,15,43,0.78)_24%,rgba(7,15,43,0.9)_100%)]"
      />

      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow text-bone/60">(06) — Undangan</p>
          <p className="chip border border-bone/25 text-bone">
            <span className="size-2 animate-[blink_1.4s_steps(2)_infinite] rounded-full bg-acid" />
            {site.availability}
          </p>
        </div>

        <p className="hand mt-12 text-3xl text-acid md:mt-16 md:text-4xl">
          menara kontrol, ini BK-26…
        </p>
        <h2
          id="contact-cta"
          className="font-display text-[clamp(3.4rem,11vw,12rem)] leading-[0.86] tracking-[-0.02em]"
        >
          <span data-cta-line className="block">
            Siap mendarat
          </span>
          <span data-cta-line className="block md:pl-[12vw]">
            di acaramu<span className="text-acid">?</span>
          </span>
        </h2>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="lede max-w-md text-bone/75">
              Undangan MC, kolaborasi pertunjukan, kepanitiaan, atau sekadar
              ingin berkenalan — setiap pesan dibaca.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {site.email ? (
                <a href={`mailto:${site.email}`} className="chip border border-bone/25 transition-colors hover:bg-bone hover:text-night">
                  {site.email}
                </a>
              ) : null}
              {site.instagram ? (
                <a
                  href={instagramHref(site.instagram)}
                  target="_blank"
                  rel="noreferrer"
                  className="chip border border-bone/25 transition-colors hover:bg-bone hover:text-night"
                >
                  Instagram ↗
                </a>
              ) : null}
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="chip border border-bone/25 transition-colors hover:bg-bone hover:text-night"
                >
                  WhatsApp ↗
                </a>
              ) : null}
              <span className="chip text-bone/55">{site.location}</span>
            </div>
          </div>

          <div className="flex md:col-span-6 md:justify-end">
            <Magnetic strength={0.4}>
              <Link
                href="/kontak"
                className="group relative grid size-44 place-items-center rounded-full bg-acid text-night shadow-[0_0_80px_-10px_rgba(255,201,74,0.6)] transition-transform duration-500 hover:scale-105 md:size-56"
                data-cursor="Halo!"
              >
                <svg viewBox="0 0 200 200" className="spin-slow absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]" aria-hidden="true">
                  <defs>
                    <path id="cta-circle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                  </defs>
                  <text fill="currentColor" fontSize="12" letterSpacing="3" style={{ fontFamily: "var(--font-martian)" }}>
                    <textPath href="#cta-circle">
                      MINTA IZIN MENDARAT • KIRIM PESAN •
                    </textPath>
                  </text>
                </svg>
                <span className="grid size-16 place-items-center rounded-full bg-night text-acid transition-transform duration-500 group-hover:rotate-45 md:size-20">
                  <ArrowUpRight className="size-6" />
                </span>
                <span className="sr-only">Kirim pesan</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Runway */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[42vh]"
      >
        <Runway />
      </div>
    </section>
  );
}

const LIGHTS = 14;

/** A runway drawn in perspective, with chasing approach lights. */
function Runway() {
  const lights = Array.from({ length: LIGHTS }, (_, index) => {
    const t = (index + 1) / LIGHTS;
    const depth = t * t; // closer lights spread further apart
    return {
      y: 8 + depth * 392,
      half: 38 + depth * 382,
      r: 1.6 + depth * 5,
      delay: (1 - t) * 1.2,
    };
  });

  return (
    <svg
      data-runway
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full origin-bottom"
    >
      <defs>
        <linearGradient id="runway-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1226" stopOpacity="0" />
          <stop offset="1" stopColor="#0b1226" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="runway-glow" cx="0.5" cy="1" r="0.7">
          <stop offset="0" stopColor="#ffc94a" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffc94a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="400" fill="url(#runway-glow)" />
      <path d="M570 0 L630 0 L1020 400 L180 400 Z" fill="url(#runway-fill)" />
      <path className="runway-dash" d="M600 6 L600 400" stroke="#fffdf7" strokeOpacity="0.85" strokeWidth="5" strokeDasharray="26 22" />
      {[0, 1, 2, 3].map((bar) => (
        <rect key={bar} x={430 + bar * 46} y="360" width="26" height="34" fill="#fffdf7" opacity="0.5" />
      ))}
      {[0, 1, 2, 3].map((bar) => (
        <rect key={`r${bar}`} x={622 + bar * 46} y="360" width="26" height="34" fill="#fffdf7" opacity="0.5" />
      ))}
      {lights.map((light, index) => (
        <g key={index} className="runway-light" style={{ animationDelay: `${light.delay}s` }}>
          <circle cx={600 - light.half} cy={light.y} r={light.r} fill="#ffe28a" />
          <circle cx={600 + light.half} cy={light.y} r={light.r} fill="#ffe28a" />
        </g>
      ))}
    </svg>
  );
}
