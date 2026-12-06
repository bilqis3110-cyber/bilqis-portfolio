"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

let hasBooted = false;

export default function SiteTemplate({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const contentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const bootHandled = useRef(false);

  useLayoutEffect(() => {
    const curtain = curtainRef.current;
    const line = lineRef.current;
    const content = contentRef.current;

    if (!curtain || !content) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      curtain.style.display = "none";
      return;
    }

    // Do not curtain the very first paint. This keeps LCP fast and lets the
    // hero introduce itself. Strict Mode's second setup is ignored.
    if (!hasBooted) {
      hasBooted = true;
      bootHandled.current = true;
      curtain.style.display = "none";
      return;
    }

    if (bootHandled.current) return;

    curtain.style.display = "flex";
    gsap.set(curtain, {
      yPercent: 0,
      rotateX: 0,
      transformPerspective: 1400,
      transformOrigin: "50% 0%",
    });

    const timeline = gsap.timeline({
      defaults: { ease: "power4.inOut" },
    });

    timeline
      .fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.35, ease: "power2.out" },
      )
      .to(
        curtain,
        { yPercent: -100, rotateX: -9, duration: 0.9 },
        "-=0.05",
      )
      .fromTo(
        content,
        { autoAlpha: 0.5, y: 24, rotateX: 2, transformPerspective: 1600 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6",
      );

    timeline.eventCallback("onComplete", () => {
      // A leftover transform creates a containing block for fixed overlays
      // (lightbox, mobile menu). Clear it once the curtain is open.
      curtain.style.display = "none";
      gsap.set(content, { clearProps: "transform" });
    });

    const safety = window.setTimeout(() => {
      curtain.style.display = "none";
      gsap.set(content, {
        autoAlpha: 1,
        y: 0,
        rotateX: 0,
        clearProps: "transform",
      });
    }, 2600);

    return () => {
      clearTimeout(safety);
      timeline.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={curtainRef}
        className="page-curtain pointer-events-none fixed inset-0 z-[95] flex flex-col justify-between bg-wine-deep px-6 py-8 text-cream md:px-12"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        <div className="flex items-start justify-between">
          <span className="label text-cream/60">Bilqis Keysa Abiyana</span>
          <span className="label text-cream/60">Portfolio — 2026</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <span className="max-w-md font-display text-4xl italic leading-[0.9] md:text-6xl">
            Every story begins
            <br />
            with <span className="text-rose">courage.</span>
          </span>
          <span className="font-script text-5xl text-rose md:text-7xl">Bilqis</span>
        </div>
        <div
          ref={lineRef}
          className="h-px w-full origin-left bg-cream/30"
        />
      </div>
      <div ref={contentRef}>{children}</div>
    </>
  );
}
