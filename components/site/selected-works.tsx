"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Magnetic } from "@/components/site/magnetic";
import { SplitReveal } from "@/components/site/split-reveal";
import { WorkCard } from "@/components/site/work-card";
import { gsap, reducedMotion, registerGsap, ScrollTrigger } from "@/lib/motion";
import type { Work } from "@/lib/types";

/**
 * Selected work as postcards drifting past on a horizontal rail. Swipe,
 * drag with the mouse or use the arrows. As the page scrolls, each card
 * floats at its own depth, like islands seen from the window.
 */
export function SelectedWorks({ works }: { works: Work[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const shown = works.slice(0, 8);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const update = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      setEdges({ start: rail.scrollLeft < 8, end: rail.scrollLeft > max - 8 });
    };
    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    // Mouse drag to scroll; touch already scrolls natively.
    let dragging = false;
    let moved = 0;
    let startX = 0;
    let startLeft = 0;
    const down = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      moved = 0;
      startX = event.clientX;
      startLeft = rail.scrollLeft;
      rail.style.scrollSnapType = "none";
    };
    const move = (event: PointerEvent) => {
      if (!dragging) return;
      const delta = event.clientX - startX;
      moved = Math.max(moved, Math.abs(delta));
      rail.scrollLeft = startLeft - delta;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      rail.style.scrollSnapType = "";
    };
    const click = (event: MouseEvent) => {
      if (moved > 6) {
        event.preventDefault();
        event.stopPropagation();
        moved = 0;
      }
    };
    rail.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    rail.addEventListener("click", click, true);

    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      rail.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      rail.removeEventListener("click", click, true);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion()) return;
    registerGsap();
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((card, index) => {
        const depth = [60, -40, 90, -20, 70, -50, 40, -30][index % 8];
        gsap.fromTo(
          card,
          { y: depth },
          {
            y: -depth,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
      });
      gsap.from("[data-float]", {
        xPercent: 40,
        autoAlpha: 0,
        rotate: 8,
        duration: 1.3,
        stagger: 0.09,
        ease: "expo.out",
        scrollTrigger: { trigger: railRef.current, start: "top 80%", once: true },
      });
    }, section);
    ScrollTrigger.refresh();
    return () => context.revert();
  }, []);

  const nudge = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-float]");
    const step = card ? card.offsetWidth + 32 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: direction * step, behavior: reducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24 md:py-36" aria-labelledby="selected-work">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <p className="eyebrow sky-ink text-night/60 md:col-span-3">(03) — Karya pilihan</p>
          <div className="md:col-span-9">
            <p className="hand sky-ink text-3xl text-flare md:text-4xl">kartu pos dari perjalanan</p>
            <SplitReveal id="selected-work" className="display-xl sky-ink text-night">
              Dari panggung ke meja kerja
            </SplitReveal>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-9 md:col-start-4">
            <Magnetic strength={0.3}>
              <Link href="/karya" className="btn btn-night" data-cursor="Arsip">
                Semua karya ({String(works.length).padStart(2, "0")})
                <ArrowUpRight className="size-3.5" />
              </Link>
            </Magnetic>
            {shown.length > 1 ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => nudge(-1)}
                  disabled={edges.start}
                  aria-label="Kartu sebelumnya"
                  className="grid size-12 place-items-center rounded-full bg-bone text-night shadow-[0_10px_24px_-12px_rgba(15,27,61,0.6)] transition-[opacity,transform] duration-300 hover:-translate-x-0.5 disabled:opacity-35"
                >
                  <span aria-hidden="true" className="-scale-x-100 text-lg">✈</span>
                </button>
                <button
                  type="button"
                  onClick={() => nudge(1)}
                  disabled={edges.end}
                  aria-label="Kartu berikutnya"
                  className="grid size-12 place-items-center rounded-full bg-night text-bone shadow-[0_10px_24px_-12px_rgba(15,27,61,0.6)] transition-[opacity,transform] duration-300 hover:translate-x-0.5 disabled:opacity-35"
                >
                  <span aria-hidden="true" className="text-lg">✈</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {shown.length > 0 ? (
        <div
          ref={railRef}
          className="no-scrollbar mt-14 flex cursor-grab snap-x snap-mandatory gap-8 overflow-x-auto overscroll-x-contain px-[max(1.25rem,calc((100vw-80rem)/2+2rem))] pb-24 pt-20 active:cursor-grabbing md:mt-16"
          tabIndex={0}
          role="region"
          aria-label="Karya pilihan, geser ke samping"
        >
          {shown.map((work, index) => (
            <div
              key={work.id}
              data-float
              className="w-[min(82vw,23rem)] shrink-0 snap-center md:snap-start"
            >
              <div data-tilt="glare" data-tilt-max="14" className="rounded-[1.1rem] will-change-transform">
                <WorkCard work={work} index={index} priority={index < 2} />
              </div>
            </div>
          ))}
          <div className="flex w-[min(70vw,18rem)] shrink-0 snap-center items-center">
            <Link
              href="/karya"
              className="group grid aspect-square w-full place-items-center rounded-full border-2 border-dashed border-bone bg-bone/20 text-center backdrop-blur-sm transition-colors duration-500 hover:bg-bone/50"
              data-cursor="Arsip"
            >
              <span>
                <span className="hand block text-4xl text-night">lihat semua</span>
                <span className="eyebrow mt-2 block text-night/60">{works.length} karya ✈</span>
              </span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="shell">
          <p className="mt-14 max-w-xl text-2xl text-night/70">
            Arsip karya sedang disiapkan. Sementara itu, kenali perjalanannya
            lebih dulu.
          </p>
        </div>
      )}
    </section>
  );
}
