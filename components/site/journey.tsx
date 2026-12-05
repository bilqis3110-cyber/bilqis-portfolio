"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/ui/section-heading";
import { Seal } from "@/components/ui/seal";
import type { Experience } from "@/lib/types";

export function Journey({ experiences }: { experiences: Experience[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 72%",
              end: "bottom 78%",
              scrub: 0.8,
            },
          },
        );

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => media.revert();
    }, list);

    return () => context.revert();
  }, [experiences.length]);

  return (
    <section
      className="border-y border-ink/20 bg-paper-deep py-20 md:py-28"
      aria-labelledby="perjalanan-title"
    >
      <div className="container-editorial grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SectionHeading
              index="03"
              label="Kronik"
              title={
                <span id="perjalanan-title">
                  Jejak &
                  <br />
                  <em className="text-oxblood">tanggung jawab.</em>
                </span>
              }
              note="Setiap peran meninggalkan pelajaran. Ini urutan yang membentuk cara saya bekerja."
            />
            <div className="mt-10 hidden items-center gap-5 md:flex">
              <Seal size={116} />
              <p className="max-w-[11rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-cocoa">
                Dicatat sejak 2024.
                <br />
                Masih berjalan.
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {experiences.length > 0 ? (
            <div className="relative">
              <div className="absolute bottom-2 left-[13px] top-2 w-px bg-ink/20">
                <div
                  ref={lineRef}
                  className="h-full w-px origin-top bg-oxblood"
                />
              </div>

              <ol ref={listRef} className="space-y-9 md:space-y-12">
                {experiences.map((item, index) => (
                  <li key={item.id} className="relative pl-12 md:pl-14">
                    <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-full border border-ink/40 bg-paper-deep font-mono text-[8px] tracking-widest text-ink">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink/20 pb-3">
                      <p className="font-mono text-sm tracking-[0.12em] text-oxblood">
                        {item.year}
                      </p>
                      {item.role ? <p className="label">{item.role}</p> : null}
                    </div>

                    <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight md:text-3xl">
                      {item.title}
                    </h3>
                    {item.description ? (
                      <p className="mt-2 max-w-lg font-body text-base leading-relaxed text-cocoa">
                        {item.description}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>

              <div className="relative mt-10 pl-12 md:pl-14">
                <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-full bg-ink font-mono text-[8px] tracking-widest text-paper-light">
                  →
                </span>
                <p className="border-t border-ink/20 pt-4 font-display text-2xl italic leading-tight text-cocoa">
                  Bab berikutnya sedang ditulis.
                </p>
              </div>
            </div>
          ) : (
            <div className="border border-ink/25 bg-paper-light p-8">
              <p className="label mb-3">Kronik — kosong</p>
              <p className="font-display text-3xl leading-tight">
                Perjalanan akan dicatat di sini.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
