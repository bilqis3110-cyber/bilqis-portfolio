"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckIcon,
  EyeIcon,
  PencilIcon,
  StarIcon,
  WorkIcon,
} from "@/components/ui/icons";

const steps = [
  {
    title: "Pahami",
    note: "Mendengarkan tujuan, audiens, dan konteks acara.",
    icon: EyeIcon,
  },
  {
    title: "Susun",
    note: "Menyusun alur, naskah, dan rencana yang jelas.",
    icon: WorkIcon,
  },
  {
    title: "Latih",
    note: "Menguji tempo, suara, dan detail sampai siap.",
    icon: PencilIcon,
  },
  {
    title: "Tampil",
    note: "Hadir dengan tenang, hangat, dan bertanggung jawab.",
    icon: StarIcon,
  },
  {
    title: "Evaluasi",
    note: "Menutup dengan catatan, umpan balik, dan perbaikan.",
    icon: CheckIcon,
  },
];

export function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const line = root.querySelector<HTMLElement>("[data-process-line]");
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 1,
            },
          },
        );
      }

      gsap.fromTo(
        root.querySelectorAll("[data-process-step]"),
        {
          y: 36,
          autoAlpha: 0.3,
          rotateY: -18,
          transformPerspective: 900,
        },
        {
          y: 0,
          autoAlpha: 1,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 70%", once: true },
        },
      );

      gsap.fromTo(
        root.querySelectorAll("[data-process-icon]"),
        { scale: 0.7, rotate: -18 },
        {
          scale: 1,
          rotate: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: root, start: "top 70%", once: true },
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="container-editorial py-20 md:py-28"
      aria-labelledby="process-title"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <p className="label mb-4 text-[8px] text-cream/40">03 — My Process</p>
          <h2 id="process-title" className="display-section text-cream">
            My
            <br />
            <em className="text-rose">Process</em>
          </h2>
          <p className="mt-5 max-w-[15rem] font-body text-sm leading-relaxed text-cream/50">
            Pendekatan yang saya pakai dari ide pertama sampai penutupan
            tanggung jawab.
          </p>
          <span className="mt-5 block font-display text-2xl text-rose/70">✦</span>
        </div>

        <div className="relative min-w-0 lg:col-span-9">
          <div className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px origin-left bg-cream/15 xl:block">
            <div
              data-process-line
              className="h-px w-full origin-left bg-rose/60"
            />
          </div>
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:pb-0 lg:grid-cols-3 xl:grid-cols-5 xl:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative w-[72vw] max-w-[260px] shrink-0 snap-start rounded-[10px] border border-cream/10 bg-wine/20 p-4 sm:w-auto sm:max-w-none sm:shrink sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
                  data-process-step
                >
                  <div
                    data-process-icon
                    className="relative z-10 mb-5 grid size-12 place-items-center rounded-full border border-cream/25 bg-wine-deep text-cream"
                  >
                    <Icon className="size-4" />
                  </div>
                  <p className="font-mono text-[8px] tracking-[0.2em] text-rose/80">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-none tracking-tight text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[11rem] font-body text-[11px] leading-relaxed text-cream/45">
                    {step.note}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/30 sm:hidden">
            Geser untuk melihat proses →
          </p>
        </div>
      </div>
    </section>
  );
}
