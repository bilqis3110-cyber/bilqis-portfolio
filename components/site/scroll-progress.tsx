"use client";

import { useEffect, useRef } from "react";

export function ScrollProgress() {
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress})`;
      }
      if (dotRef.current) {
        dotRef.current.style.top = `${progress * 100}%`;
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="fixed left-5 top-1/2 z-40 hidden h-44 w-px -translate-y-1/2 bg-cream/15 lg:block"
      aria-hidden="true"
    >
      <div
        ref={fillRef}
        className="h-full w-px origin-top bg-rose/70"
        style={{ transform: "scaleY(0)" }}
      />
      <span
        ref={dotRef}
        className="absolute -left-[3px] size-[7px] rounded-full bg-rose"
        style={{ top: 0 }}
      />
      <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.18em] text-cream/30">
        Scroll
      </span>
    </div>
  );
}
