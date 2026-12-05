"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "@/components/ui/icons";
import { AvailabilityBadge } from "@/components/site/availability-badge";
import { PortraitArt } from "@/components/site/portrait-art";
import type { SiteContent } from "@/lib/types";

const disciplines = [
  "Public Speaking",
  "Monolog & Puisi",
  "Leadership",
  "Report Writing",
];

export function Hero({ site }: { site: SiteContent }) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({
          defaults: { ease: "power4.out" },
          delay: 0.2,
        });

        intro
          .fromTo(
            ".hero-word",
            { yPercent: 24, autoAlpha: 0, clipPath: "inset(0% 0% 100% 0%)" },
            {
              yPercent: 0,
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
            },
            0,
          )
          .fromTo(
            ".hero-portrait",
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: "power4.inOut",
            },
            0.15,
          )
          .from(
            ".hero-name",
            { y: 46, autoAlpha: 0, duration: 0.9 },
            0.45,
          )
          .from(
            ".hero-fade",
            { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.07 },
            0.6,
          )
          .from(
            ".hero-script",
            { x: 24, autoAlpha: 0, duration: 0.8 },
            0.85,
          )
          .from(
            ".hero-badge",
            { scale: 0.85, autoAlpha: 0, duration: 0.7 },
            1,
          );

        const wordParallax = gsap.to(".hero-word", {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        const portraitParallax = gsap.to(".hero-portrait-inner", {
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
          wordParallax.scrollTrigger?.kill();
          wordParallax.kill();
          portraitParallax.scrollTrigger?.kill();
          portraitParallax.kill();
        };
      });

      return () => media.revert();
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-wine-deep pt-24 md:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#5a0f1b_0%,#3b0a12_36%,#1a0508_76%)]" />
      <div className="pointer-events-none absolute -left-48 top-1/4 size-[42rem] rounded-full bg-rose/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-44 top-16 size-[38rem] rounded-full bg-[#7a1f2b]/35 blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_20%_30%,#c98b8b_0,transparent_36%),radial-gradient(circle_at_80%_70%,#c98b8b_0,transparent_34%)]" />

      <div className="container-editorial relative">
        <div className="hero-fade flex items-center justify-between border-b border-cream/12 pb-4">
          <span className="label text-[8px] text-cream/45">
            Creative Portfolio — 2026
          </span>
          <span className="label hidden text-[8px] text-cream/45 sm:block">
            Based in Gunungsindur, Indonesia
          </span>
          <span className="label text-[8px] text-cream/45">Ed. 01</span>
        </div>

        <div className="relative mt-4">
          <p className="hero-word display-portfolio pointer-events-none absolute left-1/2 top-0 z-0 w-full -translate-x-1/2 text-center text-cream max-sm:text-[15.5vw]">
            PORTFOLIO
          </p>

          <div className="relative grid items-end gap-8 pt-[28vw] sm:pt-[24vw] md:grid-cols-12 md:gap-4 md:pt-[11vw]">
            <div className="hero-left z-30 md:col-span-4 md:pb-6">
              <p className="hero-fade label text-[8px] text-cream/50">I&apos;m</p>
              <h1 className="hero-name mt-3 font-display text-[clamp(3.8rem,7.2vw,7.6rem)] leading-[0.82] tracking-[-0.05em] text-cream">
                BILQIS
              </h1>
              <p className="hero-fade mt-1 font-display text-[clamp(1.6rem,2.4vw,2.6rem)] italic leading-none text-rose">
                Keysa Abiyana
              </p>
              <p className="hero-fade mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.22em] text-cream/65">
                Student Leader
                <br />
                &amp; Storyteller
              </p>

              <div className="hero-fade mt-6 h-px w-14 bg-cream/30" />
              <p className="hero-fade mt-5 max-w-[19rem] font-body text-[13px] leading-relaxed text-cream/55">
                {site.hero_quote}
              </p>

              <Link href="/tentang" className="hero-fade btn-outline-cream mt-7">
                Kenali saya
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="hero-portrait relative z-20 mx-auto w-[78%] max-w-[360px] md:col-span-4 md:-mt-[17vw] md:w-full md:max-w-none md:self-end">
              <div className="hero-portrait-inner relative h-[58vh] min-h-[420px] md:h-[68vh] md:min-h-[520px]">
                <PortraitArt
                  src={site.portrait_url}
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="hero-right z-30 md:col-span-4 md:pb-2">
              <p className="hero-script font-script text-[clamp(2.2rem,3.4vw,3.6rem)] leading-[0.85] text-rose md:-rotate-6">
                Stories that
                <br />
                move people.
              </p>

              <ul className="hero-fade mt-8 space-y-3 border-t border-cream/12 pt-5">
                {disciplines.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-cream/55"
                  >
                    <span className="text-rose">+</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="hero-badge mt-8 flex justify-end md:mt-12">
                <AvailabilityBadge size={118} className="text-cream/55" />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-fade mt-8 flex items-center justify-between border-t border-cream/12 py-4 md:mt-12">
          <span className="label flex items-center gap-2 text-[8px] text-cream/40">
            <ArrowDown className="size-3.5 animate-[soft-pulse_2.4s_ease-in-out_infinite] text-rose" />
            Scroll to explore
          </span>
          <span className="font-script text-xl text-rose/80 md:text-2xl">
            Bilqis
          </span>
          <span className="label text-[8px] text-cream/40">
            {site.location}
          </span>
        </div>
      </div>
    </section>
  );
}
