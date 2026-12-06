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
  const trailRef = useRef<HTMLCanvasElement>(null);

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

    // Contrail: the pointer leaves a fading vapour line behind it.
    const canvas = trailRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    const points: Array<{ x: number; y: number; t: number }> = [];
    let trailFrame = 0;
    const size = () => {
      if (!canvas) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    size();
    const LIFE = 520;
    const draw = () => {
      trailFrame = 0;
      if (!ctx || !canvas) return;
      const now = performance.now();
      while (points.length && now - points[0].t > LIFE) points.shift();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.lineCap = "round";
      for (let i = 1; i < points.length; i += 1) {
        const a = points[i - 1];
        const b = points[i];
        const life = 1 - (now - b.t) / LIFE;
        ctx.strokeStyle = `rgba(255,255,255,${(life * 0.75).toFixed(3)})`;
        ctx.lineWidth = 1 + life * 5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      if (points.length) trailFrame = requestAnimationFrame(draw);
    };
    const trail = (event: PointerEvent) => {
      points.push({ x: event.clientX, y: event.clientY, t: performance.now() });
      if (points.length > 60) points.shift();
      if (!trailFrame) trailFrame = requestAnimationFrame(draw);
    };
    window.addEventListener("pointermove", trail, { passive: true });
    window.addEventListener("resize", size);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointermove", trail);
      window.removeEventListener("resize", size);
      if (trailFrame) cancelAnimationFrame(trailFrame);
      document.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <canvas
        ref={trailRef}
        className="pointer-events-none fixed inset-0 z-[149] hidden h-screen w-screen mix-blend-screen md:block"
        aria-hidden="true"
      />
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
