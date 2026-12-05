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
    gsap.set(curtain, { yPercent: 0 });

    const timeline = gsap.timeline({
      defaults: { ease: "power4.inOut" },
    });

    timeline
      .fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.35, ease: "power2.out" },
      )
      .to(curtain, { yPercent: -100, duration: 0.85 }, "-=0.05")
      .fromTo(
        content,
        { autoAlpha: 0.55, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "-=0.55",
      );

    timeline.eventCallback("onComplete", () => {
      // A leftover transform creates a containing block for fixed overlays
      // (lightbox, mobile menu). Clear it once the curtain is open.
      gsap.set(content, { clearProps: "transform" });
    });

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={curtainRef}
        className="page-curtain pointer-events-none fixed inset-0 z-[95] flex flex-col justify-between bg-ink px-6 py-8 text-paper-light md:px-12"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        <div className="flex items-start justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            The Bilqis Review
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            Ed. 01 / 2026
          </span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <span className="max-w-xs font-display text-3xl italic leading-none md:text-5xl">
            Halaman baru,
            <br />
            cerita yang sama.
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            BKA
          </span>
        </div>
        <div
          ref={lineRef}
          className="h-px w-full origin-left bg-paper-light/40"
        />
      </div>
      <div ref={contentRef}>{children}</div>
    </>
  );
}
