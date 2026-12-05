"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import type { GalleryItem } from "@/lib/types";

export function GalleryStrip({ items }: { items: GalleryItem[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track || items.length < 2) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const distance = () =>
            Math.max(0, track.scrollWidth - window.innerWidth + 96);

          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "center center",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
          };
        },
      );

      return () => media.revert();
    }, pin);

    return () => context.revert();
  }, [items.length]);

  return (
    <section className="overflow-hidden py-20 md:py-28" aria-labelledby="galeri-title">
      <div className="container-editorial">
        <SectionHeading
          index="04"
          label="Arsip Visual"
          title={
            <span id="galeri-title">
              Potongan
              <br />
              <em className="text-oxblood">dari perjalanan.</em>
            </span>
          }
          note="Panggung, alam, meja kerja, dan hal-hal kecil di antaranya."
          href="/galeri"
          hrefLabel="Buka galeri"
        />
      </div>

      {items.length > 0 ? (
        <div ref={pinRef} className="mt-10 md:mt-14">
          <div className="gallery-track-wrap no-scrollbar snap-x snap-mandatory overflow-x-auto pb-4 lg:overflow-visible">
            <div
              ref={trackRef}
              className="flex w-max gap-4 px-5 md:gap-6 md:px-[max(1.25rem,calc((100vw-1560px)/2+5rem))]"
            >
              {items.map((item, index) => (
                <figure
                  key={item.id}
                  className="group w-[76vw] shrink-0 snap-center sm:w-[42vw] lg:w-[24vw] lg:max-w-[380px]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden border border-ink/20 bg-paper-deep">
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 24vw, 76vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                    />
                    <span className="absolute left-3 top-3 bg-paper-light/90 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.2em]">
                      Plate {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <figcaption className="mt-3 flex items-start justify-between gap-4 border-t border-ink/20 pt-2">
                    <div>
                      <p className="font-display text-xl leading-tight tracking-tight">
                        {item.title}
                      </p>
                      {item.caption ? (
                        <p className="mt-1 max-w-[16rem] font-body text-sm leading-snug text-cocoa">
                          {item.caption}
                        </p>
                      ) : null}
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-cocoa">
                      {item.year ?? ""}
                    </span>
                  </figcaption>
                </figure>
              ))}

              <Link
                href="/galeri"
                className="flex w-[52vw] shrink-0 items-center justify-center border border-ink/25 bg-paper-light p-8 sm:w-[30vw] lg:w-[18vw]"
                data-cursor="Buka galeri"
              >
                <span className="flex flex-col items-center gap-4 text-center">
                  <ArrowUpRight className="size-7 text-oxblood" />
                  <span className="font-display text-3xl italic leading-none">
                    Semua
                    <br />
                    plate
                  </span>
                  <span className="label">Galeri — 04</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="container-editorial mt-10">
          <div className="border border-ink/25 bg-paper-light p-10">
            <p className="label mb-3">Arsip visual — sedang dikurasi</p>
            <p className="max-w-xl font-display text-3xl leading-tight">
              Foto-foto akan hadir di sini. Untuk sementara, biarkan halaman ini
              bernapas.
            </p>
            <Link href="/kontak" className="btn-outline mt-6">
              Hubungi Bilqis
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
