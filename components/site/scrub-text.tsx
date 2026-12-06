"use client";

import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { gsap, reducedMotion, registerGsap, SplitText } from "@/lib/motion";

/**
 * Paragraph whose words light up one by one as it scrolls through the
 * viewport — reading pace follows the reader's scroll.
 */
export function ScrubText({
  children,
  className,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "p" | "h2" | "div";
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    registerGsap();

    let split: SplitText | null = null;
    let alive = true;
    let tween: gsap.core.Tween | null = null;

    const build = () => {
      split = SplitText.create(element, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
          tween?.scrollTrigger?.kill();
          tween?.kill();
          tween = gsap.fromTo(
            self.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: {
                trigger: element,
                start: "top 82%",
                end: "bottom 45%",
                scrub: 0.6,
              },
            },
          );
          return tween;
        },
      });
    };

    if (document.fonts?.status === "loaded") build();
    else document.fonts.ready.then(() => {
      if (alive) build();
    });

    return () => {
      alive = false;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      split?.revert();
    };
  }, []);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={cn(className)}>
      {children}
    </Tag>
  );
}
