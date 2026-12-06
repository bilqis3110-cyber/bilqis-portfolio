"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { flightState, gsap, reducedMotion, registerGsap } from "@/lib/motion";

/**
 * Places a section on the Z axis of the flight. It rises out of the
 * distance (tilted back, small and faint) as it scrolls in, sits flat
 * while you read it, then flies past the camera on its way out. While you
 * scroll, it also leans with the speed, like cargo in a banking plane.
 */
export function Depth({
  children,
  className,
  tilt = 14,
  far = 520,
}: {
  children: React.ReactNode;
  className?: string;
  /** Degrees of backward tilt at the far end. */
  tilt?: number;
  /** How far away (px of translateZ) the section starts. */
  far?: number;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || reducedMotion()) return;
    registerGsap();
    const small = window.matchMedia("(max-width: 767px)").matches;
    const depth = small ? far * 0.55 : far;
    const angle = small ? tilt * 0.6 : tilt;

    const context = gsap.context(() => {
      gsap.fromTo(
        inner,
        { z: -depth, rotateX: angle, yPercent: 6, autoAlpha: 0.15 },
        {
          z: 0,
          rotateX: 0,
          yPercent: 0,
          autoAlpha: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: outer, start: "top bottom", end: "top 45%", scrub: 0.8 },
        },
      );
      gsap.fromTo(
        inner,
        { z: 0, rotateX: 0, autoAlpha: 1 },
        {
          z: depth * 0.45,
          rotateX: -angle * 0.7,
          autoAlpha: 0,
          ease: "power2.in",
          immediateRender: false,
          scrollTrigger: { trigger: outer, start: "bottom 30%", end: "bottom -5%", scrub: 0.8 },
        },
      );
    }, outer);

    // Lean with scroll speed (a separate wrapper, so it never fights the tweens above).
    const lean = outer.querySelector<HTMLElement>("[data-lean]");
    const fly = flightState();
    const skew = lean ? gsap.quickTo(lean, "skewY", { duration: 0.6, ease: "power3" }) : null;
    const lift = lean ? gsap.quickTo(lean, "y", { duration: 0.8, ease: "power3" }) : null;
    const tick = () => {
      const v = Math.max(-1, Math.min(1, fly.velocity / 42));
      skew?.(v * -2.2);
      lift?.(v * -18);
    };
    if (lean) gsap.ticker.add(tick);

    return () => {
      if (lean) gsap.ticker.remove(tick);
      context.revert();
    };
  }, [far, tilt]);

  return (
    <div ref={outerRef} className={cn("relative [perspective:1400px] [perspective-origin:50%_30%]", className)}>
      <div ref={innerRef} className="origin-[50%_0%] [transform-style:preserve-3d] will-change-transform">
        <div data-lean className="will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}
