"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, markReady, reducedMotion } from "@/lib/motion";

/**
 * First-visit intro: boarding. The screen is the cabin wall around one
 * airplane window. The shade rolls up as boarding counts to 100, then
 * we fly straight through the window into the site. Shown once per
 * session; the inline head script hides it before paint on repeat visits.
 */
export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const seen = document.documentElement.classList.contains("seen");
    if (seen || reducedMotion()) {
      root.style.display = "none";
      markReady();
      return;
    }

    const q = gsap.utils.selector(root);
    const counter = root.querySelector<HTMLElement>("[data-count]");
    const state = { value: 0 };

    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        root.style.display = "none";
        try {
          sessionStorage.setItem("bq-seen", "1");
        } catch {
          /* private mode */
        }
      },
    });

    timeline
      .fromTo(q("[data-window]"), { scale: 0.7, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.1 }, 0)
      .fromTo(q("[data-pre-fade]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07 }, 0.15)
      .to(
        state,
        {
          value: 100,
          duration: 1.7,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter) counter.textContent = String(Math.round(state.value)).padStart(3, "0");
          },
        },
        0.1,
      )
      .to(q("[data-shade]"), { yPercent: -100, duration: 1.5, ease: "power2.inOut" }, 0.35)
      .to(q("[data-pre-fade]"), { autoAlpha: 0, y: -10, duration: 0.35, stagger: 0.03, ease: "power2.in" }, 1.85)
      .to(q("[data-window]"), { scale: 14, duration: 1.15, ease: "power4.in" }, 2.0)
      .call(markReady, [], 2.75)
      .to(root, { autoAlpha: 0, duration: 0.3, ease: "none" }, 2.9);

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="preloader pointer-events-none fixed inset-0 z-[200] overflow-hidden text-bone"
      aria-hidden="true"
    >
      {/* The window: transparent inside, the cabin wall is its giant shadow */}
      <div className="absolute inset-0 grid place-items-center">
        <div
          data-window
          className="relative aspect-[3/4] w-[min(56vw,19rem)] rounded-[46%/36%] shadow-[0_0_0_14px_#e6ecf7,0_0_0_16px_#c9d3e8,0_0_0_200vmax_#0f1b3d]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-[46%/36%] shadow-[inset_0_10px_30px_rgba(15,27,61,0.45)]">
            <div
              data-shade
              className="absolute inset-0 bg-[repeating-linear-gradient(180deg,#eef2fb_0_10px,#dfe6f5_10px_11px)]"
            >
              <span className="absolute inset-x-[30%] bottom-4 h-2 rounded-full bg-[#c9d3e8]" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-6 md:px-10 md:py-8">
        <span data-pre-fade className="eyebrow text-bone/60">Penerbangan BK-26</span>
        <span data-pre-fade className="eyebrow text-bone/60">GNS ✈ MSD</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 py-6 md:px-10 md:py-8">
        <div data-pre-fade>
          <p className="eyebrow text-acid">Boarding</p>
          <p className="mt-2 font-display text-3xl leading-none md:text-5xl">
            Bilqis Keysa Abiyana
          </p>
          <p className="hand mt-2 text-2xl text-bone/70">kencangkan sabuk pengaman ✦</p>
        </div>
        <p data-pre-fade className="font-mono text-5xl tabular-nums text-acid md:text-7xl">
          <span data-count>000</span>
          <span className="text-2xl md:text-3xl">%</span>
        </p>
      </div>
    </div>
  );
}
