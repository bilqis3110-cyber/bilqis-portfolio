"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, reducedMotion, registerGsap } from "@/lib/motion";

const LETTERS = "Bilqis".split("");

/** The closing signature: letters rise over the horizon like a moonrise. */
export function FooterName() {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    registerGsap();

    const context = gsap.context(() => {
      gsap.fromTo(
        ".footer-letter",
        { yPercent: 100, rotate: (index) => (index - 2.5) * 6 },
        {
          yPercent: 0,
          rotate: 0,
          ease: "none",
          stagger: { each: 0.08, from: "center" },
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.6,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="display-xxl relative mt-16 flex select-none justify-center overflow-clip pb-[0.06em] pt-[0.1em] text-[30vw] leading-[0.86] text-bone md:mt-24"
    >
      <span className="pointer-events-none absolute left-1/2 top-[30%] size-[22vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,253,247,0.22),transparent_65%)]" />
      {LETTERS.map((letter, index) => (
        <span key={index} className="footer-letter inline-block origin-bottom">
          {letter}
        </span>
      ))}
      <span className="footer-letter inline-block origin-bottom text-acid">.</span>
    </div>
  );
}
