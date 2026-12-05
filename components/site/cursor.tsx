"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(ring, { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const xTo = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3" });

    const move = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };

    const over = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor]",
      );
      if (!target) return;
      label.textContent = target.dataset.cursor || "Lihat";
      gsap.to(ring, {
        autoAlpha: 1,
        scale: 1,
        width: 92,
        height: 92,
        backgroundColor: "rgba(243, 231, 211, 0.96)",
        duration: 0.28,
        ease: "power3.out",
      });
    };

    const out = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-cursor]",
      );
      if (!target) return;
      label.textContent = "";
      gsap.to(ring, {
        autoAlpha: 0,
        width: 14,
        height: 14,
        backgroundColor: "rgba(243, 231, 211, 0.96)",
        duration: 0.2,
        ease: "power3.out",
      });
    };

    const leaveWindow = () => {
      gsap.to(ring, { autoAlpha: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.documentElement.addEventListener("mouseleave", leaveWindow);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.documentElement.removeEventListener("mouseleave", leaveWindow);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden size-3.5 items-center justify-center rounded-full bg-cream text-wine-deep md:flex"
    >
      <span
        ref={labelRef}
        className="font-mono text-[9px] uppercase tracking-[0.16em] text-wine-deep"
      />
    </div>
  );
}
