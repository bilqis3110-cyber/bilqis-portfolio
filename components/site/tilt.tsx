"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Tilt({
  children,
  className,
  max = 7,
  scale = 1.01,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(element, {
      transformPerspective: 1000,
      transformStyle: "preserve-3d",
    });

    const rotateX = gsap.quickTo(element, "rotateX", {
      duration: 0.7,
      ease: "power3",
    });
    const rotateY = gsap.quickTo(element, "rotateY", {
      duration: 0.7,
      ease: "power3",
    });
    const scaleTo = gsap.quickTo(element, "scale", {
      duration: 0.7,
      ease: "power3",
    });

    const move = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateY(x * max);
      rotateX(-y * max);
      scaleTo(scale);
    };

    const leave = () => {
      rotateX(0);
      rotateY(0);
      scaleTo(1);
    };

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);

    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(element);
    };
  }, [max, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
