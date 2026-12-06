"use client";

import { useLayoutEffect, useRef } from "react";
import { CloudBank } from "@/components/site/window-portrait";
import { finePointer, flightState, gsap, reducedMotion, registerGsap } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Stage for every subpage opening. Clouds drift at three depths and follow
 * the pointer, a paper plane chases the cursor around the headline (or
 * loops on its own on touch screens), and on scroll the headline flies
 * back into the distance while the clouds rush past.
 */
export function HeaderFlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    registerGsap();
    const fly = flightState();
    const fine = finePointer();
    const q = gsap.utils.selector(root);

    const context = gsap.context(() => {
      const scroll = { trigger: root, start: "top top", end: "bottom top", scrub: 0.7 };
      gsap.to(q("[data-hf-title]"), {
        z: -260,
        rotationX: 22,
        yPercent: -10,
        autoAlpha: 0.1,
        transformPerspective: 1100,
        transformOrigin: "50% 100%",
        ease: "none",
        scrollTrigger: scroll,
      });
      gsap.to(q("[data-hf-lead]"), { y: -90, autoAlpha: 0.2, ease: "none", scrollTrigger: scroll });
      q("[data-hf-cloud]").forEach((cloud) => {
        const depth = Number((cloud as HTMLElement).dataset.hfCloud || 1);
        gsap.to(cloud, { yPercent: -60 * depth, scale: 1 + depth * 0.35, ease: "none", scrollTrigger: scroll });
      });
      gsap.from(q("[data-hf-cloud]"), { xPercent: (i) => (i % 2 ? 40 : -40), autoAlpha: 0, duration: 2.2, ease: "expo.out", stagger: 0.12 });
    }, root);

    // Pointer parallax on the clouds and the headline.
    const layers = (q("[data-hf-cloud]") as HTMLElement[]).map((cloud) => ({
      depth: Number(cloud.dataset.hfCloud || 1),
      x: gsap.quickTo(cloud.firstElementChild as HTMLElement, "x", { duration: 1.2, ease: "power3" }),
      y: gsap.quickTo(cloud.firstElementChild as HTMLElement, "y", { duration: 1.2, ease: "power3" }),
    }));

    // The chasing plane.
    const plane = root.querySelector<HTMLElement>("[data-hf-plane]");
    const state = { x: root.offsetWidth * 0.7, y: 120, angle: 0, tx: 0, ty: 0, pointer: false };
    let visible = true;
    let time = 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(root);

    const onMove = (event: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const inside = event.clientY >= box.top && event.clientY <= box.bottom;
      state.pointer = fine && inside;
      state.tx = event.clientX - box.left;
      state.ty = event.clientY - box.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = (_: number, delta: number) => {
      if (!visible) return;
      time += delta / 1000;
      layers.forEach((layer) => {
        layer.x(fly.px * -70 * layer.depth);
        layer.y(fly.py * -30 * layer.depth);
      });
      if (!plane) return;
      const width = root.offsetWidth;
      const height = root.offsetHeight;
      let tx: number;
      let ty: number;
      if (state.pointer) {
        // Keep a little distance from the cursor, circling it.
        tx = state.tx + Math.cos(time * 2.2) * 70;
        ty = state.ty + Math.sin(time * 2.2) * 40;
      } else {
        tx = width * (0.5 + Math.sin(time * 0.45) * 0.42);
        ty = height * (0.42 + Math.sin(time * 0.9) * 0.22) + fly.velocity * 2;
      }
      const dx = tx - state.x;
      const dy = ty - state.y;
      state.x += dx * 0.045;
      state.y += dy * 0.045;
      const heading = Math.atan2(dy, dx);
      const speed = Math.hypot(dx, dy);
      if (speed > 2) {
        let diff = heading - state.angle;
        diff = Math.atan2(Math.sin(diff), Math.cos(diff));
        state.angle += diff * 0.08;
      }
      const bank = Math.max(-1, Math.min(1, speed / 300));
      plane.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0) rotate(${((state.angle * 180) / Math.PI).toFixed(1)}deg) scale(${(0.9 + bank * 0.35).toFixed(3)}, ${(1 - bank * 0.25).toFixed(3)})`;
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      context.revert();
    };
  }, []);

  return (
    <header ref={rootRef} className={cn("relative", className)}>
      {/* Clouds at three depths */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 motion-reduce:hidden">
        <div data-hf-cloud="0.5" className="absolute right-0 top-[18%] h-24 w-[46%] opacity-80 md:h-32">
          <div className="h-full w-full">
            <CloudBank />
          </div>
        </div>
        <div data-hf-cloud="1" className="absolute left-0 top-[46%] h-20 w-[38%] opacity-70 md:h-28">
          <div className="h-full w-full">
            <CloudBank />
          </div>
        </div>
        <div data-hf-cloud="1.6" className="absolute bottom-[4%] right-[6%] h-16 w-[30%] opacity-60 md:h-24">
          <div className="h-full w-full">
            <CloudBank />
          </div>
        </div>
      </div>

      {/* The chasing paper plane */}
      <span
        data-hf-plane
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 -ml-7 -mt-4 block h-8 w-14 will-change-transform motion-reduce:hidden"
      >
        <svg viewBox="0 0 120 70" className="h-full w-full drop-shadow-[0_8px_10px_rgba(15,27,61,0.35)]">
          <path d="M118 30 L4 4 L40 36 Z" fill="#ffffff" />
          <path d="M118 30 L40 36 L30 66 Z" fill="#dfe8fb" />
          <path d="M40 36 L52 48" stroke="#ff6b4a" strokeWidth="2" />
        </svg>
      </span>

      <div className="relative z-10">{children}</div>
    </header>
  );
}
