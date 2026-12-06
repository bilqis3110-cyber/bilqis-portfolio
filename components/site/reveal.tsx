"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, reducedMotion, registerGsap } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Animate direct `[data-reveal]` descendants in a stagger instead of the wrapper. */
  stagger?: number;
  y?: number;
  delay?: number;
  start?: string;
  as?: "div" | "section" | "ul" | "ol" | "li" | "article" | "aside" | "header";
};

/** Fades and lifts content in as it enters the viewport. */
export function Reveal({
  children,
  className,
  stagger,
  y = 48,
  delay = 0,
  start = "top 88%",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    registerGsap();

    const context = gsap.context(() => {
      const targets =
        stagger !== undefined
          ? element.querySelectorAll<HTMLElement>("[data-reveal]")
          : [element];
      gsap.fromTo(
        targets,
        { y, autoAlpha: 0, rotationX: -16, transformPerspective: 1100, transformOrigin: "50% 0%" },
        {
          y: 0,
          autoAlpha: 1,
          rotationX: 0,
          duration: 1.1,
          delay,
          stagger: stagger ?? 0,
          ease: "expo.out",
          scrollTrigger: { trigger: element, start, once: true },
        },
      );
    }, element);

    return () => context.revert();
  }, [delay, stagger, start, y]);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={cn(className)}>
      {children}
    </Tag>
  );
}
