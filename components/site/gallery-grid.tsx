"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/site/lightbox";
import { Tilt } from "@/components/site/tilt";
import type { GalleryItem } from "@/lib/types";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
        {items.map((item, index) => {
          const aspect =
            index % 5 === 0
              ? "aspect-[3/4]"
              : index % 3 === 0
                ? "aspect-square"
                : "aspect-[4/5]";

          return (
            <Tilt
              key={item.id}
              max={5}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                className="group block w-full text-left"
                data-cursor="Perbesar"
                aria-label={`Perbesar ${item.title}`}
              >
              <figure>
                <div
                  className={`relative ${aspect} overflow-hidden border border-cream/15 bg-wine/30 p-1.5 transition-colors duration-300 group-hover:border-rose/45`}
                >
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={item.image_url}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                    />
                  </div>
                  <span className="absolute left-3 top-3 bg-wine-deep/60 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.18em] text-cream/80 backdrop-blur-sm">
                    Plate {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <figcaption className="mt-2.5 flex items-start justify-between gap-4 border-t border-cream/12 pt-2">
                  <div>
                    <p className="font-display text-xl leading-tight tracking-tight text-cream">
                      {item.title}
                    </p>
                    {item.caption ? (
                      <p className="mt-1 max-w-sm font-body text-[11px] leading-snug text-cream/45">
                        {item.caption}
                      </p>
                    ) : null}
                  </div>
                  <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.16em] text-cream/35">
                    {item.year ?? ""}
                  </span>
                </figcaption>
              </figure>
              </button>
            </Tilt>
          );
        })}
      </div>

      {active !== null ? (
        <Lightbox
          items={items}
          index={active}
          onClose={() => setActive(null)}
          onChange={setActive}
        />
      ) : null}
    </>
  );
}
