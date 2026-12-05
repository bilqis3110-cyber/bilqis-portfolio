"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "@/components/ui/icons";
import { PortraitPlate } from "@/components/site/portrait-plate";
import { Seal } from "@/components/ui/seal";
import type { SiteContent } from "@/lib/types";

export function Hero({ site }: { site: SiteContent }) {
  const rootRef = useRef<HTMLElement>(null);
  const words = site.display_name.split(/\s+/).filter(Boolean);
  const lines = words.length > 0 ? words : ["Bilqis", "Keysa", "Abiyana"];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({
          defaults: { ease: "power4.out" },
          delay: 0.55,
        });

        intro
          .fromTo(
            ".hero-mask",
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(-20% -10% -45% -10%)",
              duration: 0.95,
              stagger: 0.085,
              ease: "power4.out",
            },
            0,
          )
          .from(
            ".hero-line",
            {
              yPercent: 118,
              duration: 1.15,
              stagger: 0.085,
            },
            0,
          )
          .from(
            ".hero-fade",
            { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.07 },
            "-=0.8",
          )
          .fromTo(
            ".hero-plate",
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
              ease: "power4.inOut",
            },
            0.1,
          )
          .from(
            ".hero-seal",
            { autoAlpha: 0, scale: 0.82, duration: 0.9 },
            "-=0.65",
          );

        const parallax = gsap.to(".hero-plate", {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        return () => {
          intro.kill();
          parallax.scrollTrigger?.kill();
          parallax.kill();
        };
      });

      return () => media.revert();
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden pb-10 pt-4 md:pb-14 md:pt-6"
    >
      <div className="container-editorial">
        <div className="hero-fade rule flex items-center justify-between gap-4 py-3">
          <span className="label">{site.hero_kicker}</span>
          <span className="label hidden sm:block">
            {site.location} — Jawa Barat
          </span>
          <span className="label">Hlm. 01</span>
        </div>

        <div className="grid gap-10 pt-8 md:grid-cols-12 md:gap-6 md:pt-12 lg:gap-8">
          <div className="md:col-span-7 xl:col-span-8">
            <p className="hero-fade label mb-5 flex items-center gap-3">
              <span className="inline-block size-1.5 rounded-full bg-oxblood" />
              {site.tagline}
            </p>

            <h1 className="display-hero">
              {lines.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="hero-mask block"
                >
                  <span className="hero-line block">
                    {index === lines.length - 1 ? (
                      <em className="font-[380] not-italic">{word}</em>
                    ) : (
                      word
                    )}
                  </span>
                </span>
              ))}
            </h1>

            <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end md:mt-10">
              <p className="hero-fade max-w-md font-body text-lg leading-relaxed text-cocoa md:text-xl">
                {site.hero_quote}
              </p>
              <div className="hero-fade flex flex-wrap gap-3">
                <Link href="/tentang" className="btn-stamp">
                  Baca profil
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link href="/karya" className="btn-outline">
                  Lihat karya
                </Link>
              </div>
            </div>
          </div>

          <div className="relative md:col-span-5 xl:col-span-4 md:pl-4">
            <div className="hero-plate relative">
              <PortraitPlate
                src={site.portrait_url}
                priority
                className="shadow-[0_0_0_1px_rgba(35,26,19,0.06)]"
              />
            </div>
            <div className="hero-seal absolute -left-10 -top-10 z-10 hidden sm:block lg:-left-14">
              <Seal size={130} className="text-ink/80" />
            </div>
            <div className="hero-fade mt-3 flex items-start justify-between gap-4 border-t border-ink/20 pt-3">
              <p className="label">Fig. 01 — Potret</p>
              <p className="max-w-[14rem] whitespace-nowrap text-right font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-cocoa">
                {site.school} · {site.period}
              </p>
            </div>
          </div>
        </div>

        <div className="hero-fade mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink/20 pt-5 md:mt-14 md:grid-cols-4">
          <div>
            <p className="label mb-2">Basis</p>
            <p className="font-body text-base leading-snug text-ink/85">
              {site.location}
            </p>
          </div>
          <div>
            <p className="label mb-2">Pendidikan</p>
            <p className="font-body text-base leading-snug text-ink/85">
              {site.school}
            </p>
          </div>
          <div>
            <p className="label mb-2">Peran</p>
            <p className="font-body text-base leading-snug text-ink/85">
              Ketua Pramuka 2025/2026
            </p>
          </div>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="label mb-2">Bahasa</p>
              <p className="font-body text-base leading-snug text-ink/85">
                Indonesia & Inggris
              </p>
            </div>
            <ArrowDown className="mb-1 size-5 shrink-0 animate-[soft-pulse_2.4s_ease-in-out_infinite] text-oxblood" />
          </div>
        </div>
      </div>
    </section>
  );
}
