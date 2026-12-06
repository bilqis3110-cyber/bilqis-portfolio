"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { Tilt } from "@/components/site/tilt";
import { WorkCover } from "@/components/site/work-cover";
import type { Work } from "@/lib/types";

export function SelectedWorks({ works }: { works: Work[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (works.length < 2) return;

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
      () => {
        const pin = pinRef.current;
        const track = trackRef.current;
        if (!pin || !track) return;

        const distance = () =>
          Math.max(0, track.scrollWidth - pin.clientWidth + 24);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance() + 240}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const rotate = gsap.fromTo(
          track,
          { rotateY: -3, transformPerspective: 1600 },
          {
            rotateY: 3,
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${distance() + 240}`,
              scrub: 1,
            },
          },
        );

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          rotate.scrollTrigger?.kill();
          rotate.kill();
          gsap.set(track, { clearProps: "transform" });
        };
      },
    );

    return () => media.revert();
  }, [works.length]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const isPinned = () => window.matchMedia("(min-width: 1280px)").matches;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let pointerId = -1;
    let suppressClickUntil = 0;
    const previousUserSelect = document.body.style.userSelect;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      moved = false;
      startX = event.clientX;
      startY = event.clientY;
      startScroll = isPinned() ? window.scrollY : rail.scrollLeft;
      pointerId = event.pointerId;
      rail.style.cursor = "grabbing";
      document.body.style.userSelect = "none";
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (!moved && Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (!moved) return;
      if (event.cancelable) event.preventDefault();

      if (isPinned()) {
        window.scrollTo({ top: startScroll - dx, behavior: "auto" });
      } else {
        rail.scrollLeft = startScroll - dx;
      }
    };

    const finish = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) return;
      dragging = false;
      pointerId = -1;
      rail.style.cursor = "";
      document.body.style.userSelect = previousUserSelect;
      if (moved) suppressClickUntil = Date.now() + 320;
    };

    const onClick = (event: MouseEvent) => {
      if (Date.now() >= suppressClickUntil) return;
      event.preventDefault();
      event.stopPropagation();
    };

    const onDragStart = (event: DragEvent) => event.preventDefault();

    rail.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    rail.addEventListener("click", onClick, true);
    rail.addEventListener("dragstart", onDragStart);

    return () => {
      rail.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      rail.removeEventListener("click", onClick, true);
      rail.removeEventListener("dragstart", onDragStart);
      document.body.style.userSelect = previousUserSelect;
      rail.style.cursor = "";
    };
  }, []);

  const slide = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;

    const firstCard = trackRef.current?.firstElementChild as HTMLElement | null;
    const step = firstCard
      ? Math.round(firstCard.getBoundingClientRect().width + 16)
      : Math.round(rail.clientWidth * 0.8);

    if (window.matchMedia("(min-width: 1280px)").matches) {
      window.scrollBy({ top: direction * step, behavior: "smooth" });
    } else {
      rail.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={pinRef}
      className="relative overflow-hidden py-20 md:py-28 xl:flex xl:min-h-[85vh] xl:items-center"
      aria-labelledby="selected-work"
    >
      <div className="container-editorial w-full">
        <div className="grid gap-10 xl:grid-cols-12 xl:gap-8">
          <div className="xl:col-span-3">
            <p className="label mb-4 text-[8px] text-cream/40">
              02 — Selected Work
            </p>
            <h2 id="selected-work" className="display-section text-cream">
              Selected
              <br />
              <em className="text-rose">Work</em>
            </h2>
            <p className="mt-5 max-w-[16rem] font-body text-sm leading-relaxed text-cream/50">
              Pilihan dokumentasi dari panggung, kepanitiaan, dan meja kerja.
              Setiap karya punya peran, proses, dan pelajaran.
            </p>
            <span className="mt-5 block font-display text-2xl text-rose/70">✦</span>
            <Link href="/karya" className="btn-outline-cream mt-7">
              View all work
              <ArrowUpRight className="size-3.5" />
            </Link>
            <div className="mt-5 hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => slide(-1)}
                aria-label="Geser karya ke kiri"
                className="grid size-10 place-items-center border border-cream/25 text-cream/65 transition-colors hover:border-cream hover:bg-cream hover:text-wine-deep"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => slide(1)}
                aria-label="Geser karya ke kanan"
                className="grid size-10 place-items-center border border-cream/25 text-cream/65 transition-colors hover:border-cream hover:bg-cream hover:text-wine-deep"
              >
                <ChevronRight className="size-4" />
              </button>
              <span className="ml-2 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/30">
                Geser karya
              </span>
            </div>
            <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/30 md:hidden">
              ← Geser kartu →
            </p>
          </div>

          <div className="min-w-0 xl:col-span-9">
            {works.length > 0 ? (
              <div
                ref={railRef}
                className="works-track-wrap no-scrollbar cursor-grab select-none snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-3 xl:overflow-hidden"
              >
                <div
                  ref={trackRef}
                  className="flex w-max gap-4 pr-[8vw] xl:will-change-transform"
                >
                  {works.map((work, index) => (
                    <div
                      key={work.id}
                      className="w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-[44vw] xl:w-[clamp(250px,20vw,300px)]"
                    >
                      <Tilt>
                        <Link
                          href={`/karya/${work.slug}`}
                          className="group block"
                          data-cursor="Buka karya"
                        >
                          <div className="relative aspect-[3/4] overflow-hidden border border-cream/12">
                            <WorkCover
                              work={work}
                              index={index}
                              priority={index === 0}
                            />
                            <span className="absolute left-3 top-3 z-10 grid size-7 place-items-center rounded-full border border-cream/25 bg-wine-deep/35 text-[8px] text-cream/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between gap-2 border-t border-cream/12 pt-2">
                            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/45">
                              {work.category}
                            </span>
                            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35">
                              {work.year ?? "—"}
                            </span>
                          </div>
                        </Link>
                      </Tilt>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-64 items-center border border-cream/15 p-8">
                <p className="max-w-md font-display text-3xl leading-tight text-cream/70">
                  Arsip karya sedang disiapkan. Sementara itu, kenali
                  perjalanannya lebih dulu.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
