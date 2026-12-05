"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ServiceArt } from "@/components/site/service-art";
import { Tilt } from "@/components/site/tilt";
import type { Skill } from "@/lib/types";

const fallback: Skill[] = [
  {
    label: "Public Speaking",
    note: "Membawakan acara dengan alur yang jelas, tenang, dan hidup.",
  },
  {
    label: "Monolog & Puisi",
    note: "Menghidupkan teks di atas panggung lewat suara, jeda, dan kehadiran.",
  },
  {
    label: "Leadership",
    note: "Memimpin Pramuka, kelas, dan kepanitiaan dengan tanggung jawab.",
  },
  {
    label: "Report Writing",
    note: "Merapikan data dan menutup program dengan pertanggungjawaban jujur.",
  },
];

const kinds = ["speaking", "performance", "leadership", "report"] as const;

function kindFor(label: string, index: number) {
  const value = label.toLowerCase();
  if (value.includes("speak") || value.includes("mc")) return "speaking";
  if (
    value.includes("monolog") ||
    value.includes("puisi") ||
    value.includes("perform")
  ) {
    return "performance";
  }
  if (
    value.includes("pemimpin") ||
    value.includes("organisasi") ||
    value.includes("lead")
  ) {
    return "leadership";
  }
  if (
    value.includes("laporan") ||
    value.includes("report") ||
    value.includes("administr")
  ) {
    return "report";
  }
  return kinds[index % kinds.length];
}

export function Services({ skills }: { skills: Skill[] }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const services = (skills.length >= 4 ? skills.slice(0, 4) : fallback).map(
    (skill, index) => ({ ...skill, kind: kindFor(skill.label, index) }),
  );

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.fromTo(
        wrapper,
        {
          y: 80,
          rotateX: 10,
          scale: 0.97,
          autoAlpha: 0.3,
          transformPerspective: 1300,
        },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: wrapper, start: "top 88%", once: true },
        },
      );

      gsap.fromTo(
        wrapper.querySelectorAll("[data-service]"),
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: { trigger: wrapper, start: "top 88%", once: true },
        },
      );
    }, wrapper);

    return () => context.revert();
  }, []);

  return (
    <section className="container-editorial relative z-30 -mt-8 md:-mt-14">
      <div ref={wrapperRef}>
        <Tilt
          max={3}
          scale={1.003}
          className="grid gap-px overflow-hidden rounded-[10px] border border-wine/10 bg-wine/15 text-wine-deep shadow-[0_30px_80px_rgba(0,0,0,0.28)] sm:grid-cols-2 lg:grid-cols-[0.85fr_repeat(4,1fr)]"
        >
          <div className="bg-cream p-5 sm:col-span-2 sm:flex sm:items-end sm:justify-between sm:gap-6 md:p-6 lg:col-span-1 lg:flex-col lg:items-start lg:justify-between lg:p-7">
            <div>
              <p className="label label-wine text-[8px]">What</p>
              <h2 className="mt-1 font-display text-4xl leading-none tracking-tight md:text-5xl">
                I Do
              </h2>
              <span className="mt-4 block font-display text-2xl text-wine/50">✦</span>
            </div>
            <p className="mt-5 max-w-[17rem] font-body text-[11px] leading-relaxed text-wine/55 sm:mt-0 lg:mt-6">
              Empat hal yang paling sering saya kerjakan — dari panggung sampai
              meja kerja.
            </p>
          </div>

          {services.map((service, index) => (
            <article
              key={service.label}
              className="bg-cream p-4 sm:p-5"
              data-service
            >
              <ServiceArt kind={service.kind} />
              <p className="mt-4 font-display text-lg leading-tight tracking-tight md:text-xl">
                {service.label}
              </p>
              {service.note ? (
                <p className="mt-2 line-clamp-4 font-body text-[11px] leading-relaxed text-wine/55">
                  {service.note}
                </p>
              ) : null}
              <p className="mt-5 font-mono text-[9px] tracking-[0.18em] text-wine/45">
                {String(index + 1).padStart(2, "0")}
              </p>
            </article>
          ))}
        </Tilt>
      </div>
    </section>
  );
}
