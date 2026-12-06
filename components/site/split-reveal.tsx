"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import {
  gsap,
  onReady,
  reducedMotion,
  registerGsap,
  SplitText,
} from "@/lib/motion";

type SplitRevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  id?: string;
  /** Play on mount (after the preloader) instead of on scroll. */
  immediate?: boolean;
  delay?: number;
  type?: "words" | "chars";
  /** Words lean away from the pointer (see Interactions). */
  react?: boolean;
};

/**
 * Headline that rises word-by-word (or letter-by-letter) out of masked
 * lines. Re-splits on resize so line breaks stay correct.
 */
export function SplitReveal({
  children,
  className,
  as: Tag = "h2",
  id,
  immediate = false,
  delay = 0,
  type = "words",
  react = true,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    registerGsap();

    let split: SplitText | null = null;
    let alive = true;
    let tween: gsap.core.Tween | null = null;
    let cancelReady = () => {};
    let io: IntersectionObserver | null = null;
    let played = false;

    const build = () => {
      split = SplitText.create(element, {
        type: type === "chars" ? "lines,words,chars" : "lines,words",
        linesClass: "split-line",
        wordsClass: "split-word",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          if (played) return;
          const targets = type === "chars" ? self.chars : self.words;
          tween?.kill();
          tween = gsap.fromTo(
            targets,
            { yPercent: 115, rotate: 4, rotationX: -75, transformPerspective: 700, transformOrigin: "50% 100%" },
            {
              yPercent: 0,
              rotate: 0,
              rotationX: 0,
              duration: 1.15,
              delay,
              ease: "expo.out",
              stagger: type === "chars" ? 0.025 : 0.06,
              paused: true,
              onStart: () => {
                played = true;
              },
            },
          );
          if (immediate) {
            cancelReady();
            cancelReady = onReady(() => tween?.play());
          } else {
            gsap.delayedCall(0, () => {
              if (!tween) return;
              const rect = element.getBoundingClientRect();
              if (rect.top < window.innerHeight * 0.9) tween.play();
              else {
                io?.disconnect();
                io = new IntersectionObserver(
                  (entries) => {
                    if (entries.some((entry) => entry.isIntersecting)) {
                      tween?.play();
                      io?.disconnect();
                    }
                  },
                  { rootMargin: "0px 0px -10% 0px" },
                );
                io.observe(element);
              }
            });
          }
          return tween;
        },
      });
      element.style.visibility = "visible";
    };

    if (document.fonts?.status === "loaded") build();
    else document.fonts.ready.then(() => {
      if (alive) build();
    });

    return () => {
      alive = false;
      io?.disconnect();
      cancelReady();
      tween?.kill();
      split?.revert();
    };
  }, [delay, immediate, type]);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      id={id}
      data-hero-hide={immediate ? "" : undefined}
      data-react={react && type === "words" ? "" : undefined}
      className={cn(className)}
    >
      {children}
    </Tag>
  );
}
