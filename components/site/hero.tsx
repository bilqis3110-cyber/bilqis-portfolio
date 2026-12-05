"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "@/components/ui/icons";
import { AmbientCanvas } from "@/components/site/ambient-canvas";
import { AvailabilityBadge } from "@/components/site/availability-badge";
import { Magnetic } from "@/components/site/magnetic";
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
          delay: 0.15,
        });

        intro
          .fromTo(
            ".hero-word",
            {
              yPercent: 18,
              rotateX: -30,
              autoAlpha: 0.35,
              clipPath: "inset(0% 0% 100% 0%)",
              transformPerspective: 1000,
            },
            {
              yPercent: 0,
              rotateX: 0,
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.05,
              ease: "power4.out",
            },
            0,
          )
          .fromTo(
            ".hero-portrait",
            { autoAlpha: 0.6, y: 28, scale: 1.04 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 1.1,
              ease: "power4.out",
            },
            0.12,
          )
          .fromTo(
            ".hero-name",
            {
              y: 34,
              rotateX: -30,
              autoAlpha: 0.55,
              transformPerspective: 800,
            },
            {
              y: 0,
              rotateX: 0,
              autoAlpha: 1,
              duration: 0.85,
              ease: "power4.out",
            },
            0.48,
          )
          .fromTo(
            ".hero-fade",
            { y: 14, autoAlpha: 0.4 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.07,
              ease: "power3.out",
            },
            0.62,
          )
          .fromTo(
            ".hero-script",
            { x: 18, autoAlpha: 0.4 },
            { x: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out" },
            0.85,
          )
          .fromTo(
            ".hero-badge",
            { scale: 0.9, autoAlpha: 0.4 },
            { scale: 1, autoAlpha: 1, duration: 0.7, ease: "power3.out" },
            1,
          );

        intro.eventCallback("onComplete", () => {
          gsap.set(".hero-word, .hero-portrait", {
            clearProps: "clipPath,transform,opacity,visibility",
          });
        });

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

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const canTilt =
      !reduceMotion &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const portrait = root.querySelector<HTMLElement>(".hero-portrait-inner");

    if (canTilt && portrait) {
      gsap.set(portrait, {
        transformPerspective: 1100,
        transformOrigin: "50% 42%",
        transformStyle: "preserve-3d",
      });

      const rotateX = gsap.quickTo(portrait, "rotateX", {
        duration: 0.8,
        ease: "power3",
      });
      const rotateY = gsap.quickTo(portrait, "rotateY", {
        duration: 0.8,
        ease: "power3",
      });

      const onMove = (event: PointerEvent) => {
        const bounds = root.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        rotateY(x * 10);
        rotateX(-y * 8);
      };

      const onLeave = () => {
        rotateX(0);
        rotateY(0);
      };

      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onLeave);

      const safety = window.setTimeout(() => {
        gsap.killTweensOf(
          ".hero-word, .hero-name, .hero-portrait, .hero-fade, .hero-script, .hero-badge",
        );
        gsap.set(".hero-word, .hero-name", {
          yPercent: 0,
          y: 0,
          rotateX: 0,
          autoAlpha: 1,
          clearProps: "clipPath,transform",
        });
        gsap.set(".hero-fade, .hero-script, .hero-badge", {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
        });
        gsap.set(".hero-portrait", {
          clearProps: "clipPath,transform,opacity,visibility",
        });
      }, 2400);

      return () => {
        clearTimeout(safety);
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onLeave);
        context.revert();
      };
    }

    const safety = window.setTimeout(() => {
      gsap.killTweensOf(
        ".hero-word, .hero-name, .hero-portrait, .hero-fade, .hero-script, .hero-badge",
      );
      gsap.set(".hero-word, .hero-name", {
        yPercent: 0,
        y: 0,
        rotateX: 0,
        autoAlpha: 1,
      });
      gsap.set(".hero-fade, .hero-script, .hero-badge", {
        autoAlpha: 1,
        x: 0,
        y: 0,
        scale: 1,
      });
      gsap.set(".hero-portrait", { clearProps: "clipPath" });
    }, 2400);

    return () => {
      clearTimeout(safety);
      context.revert();
    };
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
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <AmbientCanvas density={26} />
      </div>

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
          <p
            className="hero-word display-portfolio pointer-events-none absolute left-1/2 top-0 z-[2] w-full -translate-x-1/2 text-center text-[16.5vw] text-cream max-sm:text-[15.5vw] lg:text-[18vw]"
            aria-hidden="true"
          >
            PORTFOLIO
          </p>

          <div className="relative grid items-end gap-8 pt-[28vw] sm:pt-[24vw] md:grid-cols-12 md:gap-5 md:pt-[17vw] lg:gap-4 lg:pt-[11vw]">
            <div className="hero-left z-30 md:col-span-5 lg:col-span-4 lg:pb-6">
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

              <Magnetic strength={0.16} className="hero-fade mt-7">
                <Link href="/tentang" className="btn-outline-cream">
                  Kenali saya
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </Magnetic>
            </div>

            <div className="hero-portrait relative z-20 mx-auto w-[78%] max-w-[360px] md:col-span-7 md:w-full md:max-w-none md:self-end lg:col-span-4 lg:-mt-[17vw] lg:w-full lg:max-w-none lg:self-end">
              <div className="hero-portrait-inner relative h-[58vh] min-h-[420px] md:h-[50vh] md:min-h-[400px] lg:h-[68vh] lg:min-h-[520px]">
                <PortraitArt
                  src={site.portrait_url}
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="hero-right z-30 md:col-span-12 md:flex md:items-end md:gap-8 md:border-t md:border-cream/12 md:pt-6 lg:col-span-4 lg:block lg:border-0 lg:pt-0 lg:pb-2">
              <p className="hero-script font-script text-[clamp(2.2rem,3.4vw,3.6rem)] leading-[0.85] text-rose md:max-w-[13rem] md:shrink-0 lg:max-w-none lg:-rotate-6">
                Stories that
                <br />
                move people.
              </p>

              <ul className="hero-fade mt-8 space-y-3 border-t border-cream/12 pt-5 md:mt-0 md:grid md:flex-1 md:grid-cols-2 md:gap-x-6 md:gap-y-2 md:space-y-0 md:border-0 md:pt-0 lg:mt-8 lg:block lg:space-y-3 lg:border-t lg:border-cream/12 lg:pt-5">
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

              <div className="hero-badge mt-8 flex justify-end md:mt-0 md:shrink-0 lg:mt-12">
                <AvailabilityBadge size={118} className="text-cream/55" />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-fade mt-8 flex items-center justify-between border-t border-cream/12 py-4 lg:mt-12">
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
