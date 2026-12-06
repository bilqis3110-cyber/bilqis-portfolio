"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, reducedMotion, registerGsap, ScrollTrigger } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The chronicle as a flight log. A paper plane flies down the line as you
 * scroll, the line fills in behind it, each waypoint lights up as the
 * plane passes it and its entry swings in from the side.
 */
export function TimelineFlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    if (!list || reducedMotion()) return;
    registerGsap();
    const q = gsap.utils.selector(list);

    const context = gsap.context(() => {
      const scroll = { trigger: list, start: "top 65%", end: "bottom 55%", scrub: 0.6 };
      gsap.fromTo(q("[data-tl-fill]"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scroll });
      gsap.fromTo(
        q("[data-tl-plane]"),
        { y: 0 },
        { y: () => list.offsetHeight - 24, ease: "none", scrollTrigger: { ...scroll, invalidateOnRefresh: true } },
      );

      q("[data-tl-item]").forEach((item, index) => {
        gsap.from(item, {
          x: 70,
          rotationY: -28,
          transformPerspective: 900,
          transformOrigin: "0% 50%",
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          delay: index === 0 ? 0.1 : 0,
          scrollTrigger: { trigger: item, start: "top 85%", once: true },
        });
        const dot = item.querySelector<HTMLElement>("[data-tl-dot]");
        if (!dot) return;
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          onEnter: () => {
            dot.dataset.lit = "";
            gsap.fromTo(dot, { scale: 2.2 }, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.4)" });
          },
          onLeaveBack: () => {
            delete dot.dataset.lit;
          },
        });
      });
    }, list);

    return () => context.revert();
  }, []);

  return (
    <ol ref={ref} className={cn("relative", className)}>
      <span aria-hidden="true" className="absolute bottom-2 left-[0.45rem] top-2 w-px bg-night/15" />
      <span
        data-tl-fill
        aria-hidden="true"
        className="absolute bottom-2 left-[calc(0.45rem-1px)] top-2 w-[3px] origin-top rounded-full bg-stage motion-reduce:hidden"
      />
      <span
        data-tl-plane
        aria-hidden="true"
        className="absolute -left-[0.55rem] top-0 z-10 grid size-8 place-items-center rounded-full bg-night text-sm text-acid shadow-[0_8px_18px_-6px_rgba(15,27,61,0.6)] motion-reduce:hidden"
      >
        <span className="rotate-90">✈</span>
      </span>
      {children}
    </ol>
  );
}
