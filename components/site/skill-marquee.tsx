"use client";

import { useLayoutEffect, useRef } from "react";
import { flightState, gsap, reducedMotion, registerGsap, ScrollTrigger } from "@/lib/motion";
import type { Skill } from "@/lib/types";

const fallback = [
  "Public Speaking",
  "Monolog & Puisi",
  "Leadership",
  "Report Writing",
  "Bahasa Inggris",
];

/**
 * A little prop plane tows a fabric banner of skills across the sky.
 * The banner ripples, and its text loops faster with scroll speed. When
 * you scroll back up, it runs backwards.
 */
export function SkillMarquee({ skills }: { skills: Skill[] }) {
  const rootRef = useRef<HTMLElement>(null);
  const labels =
    skills.length > 0 ? skills.map((skill) => skill.label) : fallback;

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    registerGsap();

    const tracks = Array.from(
      root.querySelectorAll<HTMLElement>("[data-track]"),
    );
    const loops = tracks.map((track, index) => {
      const direction = index % 2 === 0 ? -1 : 1;
      gsap.set(track, { xPercent: direction === -1 ? 0 : -50 });
      const loop = gsap.to(track, {
        xPercent: direction === -1 ? -50 : 0,
        duration: 34 + index * 10,
        ease: "none",
        repeat: -1,
      });
      loop.totalTime(loop.duration() * 400);
      return loop;
    });

    const tow = root.querySelector<HTMLElement>("[data-tow]");
    const bob = root.querySelector<HTMLElement>("[data-bob]");
    const bobTween = bob
      ? gsap.to(bob, {
          y: -14,
          rotate: -1.2,
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        })
      : null;
    const glide = tow
      ? gsap.fromTo(
          tow,
          { xPercent: 14 },
          {
            xPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        )
      : null;

    let boost = 0;
    let direction = 1;
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        boost = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
        direction = self.direction;
      },
    });

    // The tow plane pitches and climbs with the scroll speed.
    const fly = flightState();
    if (tow) gsap.set(tow, { transformOrigin: "85% 50%" });
    const pitch = tow ? gsap.quickTo(tow, "rotation", { duration: 0.8, ease: "power3" }) : null;
    const climb = tow ? gsap.quickTo(tow, "y", { duration: 0.9, ease: "power3" }) : null;

    const settle = () => {
      const v = Math.max(-1, Math.min(1, fly.velocity / 42));
      pitch?.(v * -3.5);
      climb?.(v * -26);
      boost *= 0.92;
      loops.forEach((loop) => {
        const target = direction * (1 + Math.abs(boost));
        loop.timeScale(loop.timeScale() + (target - loop.timeScale()) * 0.06);
      });
    };
    gsap.ticker.add(settle);

    return () => {
      gsap.ticker.remove(settle);
      trigger.kill();
      glide?.scrollTrigger?.kill();
      glide?.kill();
      bobTween?.kill();
      loops.forEach((loop) => loop.kill());
    };
  }, []);

  const words = [...labels, ...labels];

  return (
    <section
      ref={rootRef}
      aria-label="Keahlian"
      className="relative overflow-hidden py-16 md:py-24"
    >
      <h2 className="sr-only">Keahlian: {labels.join(", ")}</h2>

      <div data-tow aria-hidden="true" className="will-change-transform">
        <div data-bob className="relative flex items-center">
          {/* Banner */}
          <div className="banner-ripple relative -ml-[4vw] min-w-0 flex-1 overflow-hidden">
            <div className="relative bg-bone py-3 text-night shadow-[0_18px_30px_-18px_rgba(15,27,61,0.5)] md:py-4">
              <span className="absolute inset-y-0 right-0 z-10 w-3 bg-flare" />
              <div data-track className="marquee-track">
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex shrink-0 items-center">
                    {words.map((label, index) => (
                      <span key={`${copy}-${index}`} className="flex items-center whitespace-nowrap">
                        <span className="font-display px-5 text-4xl leading-[1.1] md:px-8 md:text-6xl">
                          {label}
                        </span>
                        <span className="text-xl text-stage md:text-3xl">✈</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tow lines */}
          <svg viewBox="0 0 120 40" preserveAspectRatio="none" className="h-14 w-[8vw] min-w-12 shrink-0 text-night/55">
            <path d="M0 4 Q60 26 120 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
            <path d="M0 36 Q60 28 120 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
          </svg>

          {/* Prop plane */}
          <svg viewBox="0 0 160 80" className="mr-[3vw] h-auto w-[clamp(6rem,11vw,10rem)] shrink-0 drop-shadow-[0_12px_14px_rgba(15,27,61,0.35)]">
            <path d="M18 40 C18 31 34 27 64 27 L118 29 C134 30 146 35 146 40 C146 45 134 50 118 51 L64 53 C34 53 18 49 18 40Z" fill="#fffdf7" />
            <path d="M28 40 L4 22 L14 22 L42 34Z" fill="#ff6b4a" />
            <path d="M28 40 L8 54 L16 54 L42 46Z" fill="#e85636" />
            <path d="M70 34 L92 4 L108 4 L96 34Z" fill="#2f6bff" />
            <path d="M70 46 L92 76 L108 76 L96 46Z" fill="#1a3fbf" />
            <rect x="104" y="33" width="20" height="6" rx="3" fill="#0f1b3d" opacity="0.8" />
            <circle cx="146" cy="40" r="5" fill="#0f1b3d" />
            <ellipse className="prop-spin" cx="150" cy="40" rx="3" ry="26" fill="#0f1b3d" opacity="0.35" />
            <text x="48" y="44" fontSize="9" fill="#0f1b3d" style={{ fontFamily: "var(--font-martian)" }}>
              BK-26
            </text>
          </svg>
        </div>
      </div>

      {/* Handwritten contrail running the other way */}
      <div aria-hidden="true" className="relative mt-10 overflow-hidden md:mt-14">
        <div data-track className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {words.map((label, index) => (
                <span key={`${copy}-${index}`} className="flex items-center whitespace-nowrap">
                  <span className="hand sky-ink px-6 text-4xl text-night/75 md:px-10 md:text-6xl">
                    {label.toLowerCase()}
                  </span>
                  <span className="w-16 border-t-[3px] border-dashed border-bone/90 md:w-28" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
