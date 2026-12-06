"use client";

import { useEffect, useRef } from "react";
import { finePointer, gsap, reducedMotion } from "@/lib/motion";

/**
 * A small dot that inverts whatever it passes over, and grows into an acid
 * label over anything marked with `data-cursor`.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const bubble = bubbleRef.current;
    const label = labelRef.current;
    if (!dot || !bubble || !label) return;
    if (!finePointer() || reducedMotion()) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([dot, bubble], { xPercent: -50, yPercent: -50 });
    gsap.set(bubble, { scale: 0, autoAlpha: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const bubbleX = gsap.quickTo(bubble, "x", { duration: 0.45, ease: "power3" });
    const bubbleY = gsap.quickTo(bubble, "y", { duration: 0.45, ease: "power3" });

    let visible = false;
    let pointer = { x: -1, y: -1 };
    const move = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!visible) {
        visible = true;
        gsap.to(dot, { autoAlpha: 1, duration: 0.2 });
      }
      dotX(event.clientX);
      dotY(event.clientY);
      bubbleX(event.clientX);
      bubbleY(event.clientY);
    };

    let current: HTMLElement | null = null;
    const update = (element: Element | null) => {
      const target = element?.closest<HTMLElement>("[data-cursor]") ?? null;
      if (target === current) return;
      current = target;
      if (target) {
        label.textContent = target.dataset.cursor || "Lihat";
        gsap.to(bubble, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "expo.out" });
        gsap.to(dot, { scale: 0, duration: 0.25 });
      } else {
        gsap.to(bubble, { scale: 0, autoAlpha: 0, duration: 0.3, ease: "power3.out" });
        gsap.to(dot, { scale: 1, duration: 0.25 });
      }
    };

    const over = (event: PointerEvent) => update(event.target as Element);
    // Content scrolls under a still pointer: re-check what is beneath it.
    const onScroll = () => {
      if (pointer.x < 0) return;
      update(document.elementFromPoint(pointer.x, pointer.y));
    };

    const down = () => gsap.to([dot, bubble], { scale: "*=0.8", duration: 0.15 });
    const up = () => {
      gsap.to(dot, { scale: current ? 0 : 1, duration: 0.3 });
      gsap.to(bubble, { scale: current ? 1 : 0, duration: 0.3 });
    };
    const leave = () => {
      visible = false;
      gsap.to([dot, bubble], { autoAlpha: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[150] hidden size-3 rounded-full bg-white opacity-0 mix-blend-difference md:block"
        aria-hidden="true"
      />
      <div
        ref={bubbleRef}
        className="pointer-events-none fixed left-0 top-0 z-[150] hidden size-24 place-items-center rounded-full bg-acid text-night opacity-0 shadow-[0_14px_30px_-12px_rgba(15,27,61,0.55)] outline-dashed outline-2 -outline-offset-[6px] outline-night/25 md:grid"
        aria-hidden="true"
      >
        <span className="flex flex-col items-center gap-0.5">
          <span className="text-base leading-none">✈</span>
          <span
            ref={labelRef}
            className="font-mono text-[10px] uppercase tracking-[0.06em]"
          />
        </span>
      </div>
    </>
  );
}
