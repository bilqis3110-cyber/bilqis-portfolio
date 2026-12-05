"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/site/lightbox";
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
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              className="group mb-5 block w-full break-inside-avoid text-left"
              data-cursor="Perbesar"
              aria-label={`Perbesar ${item.title}`}
            >
              <figure>
                <div
                  className={`relative ${aspect} overflow-hidden border border-ink/20 bg-paper-deep`}
                >
                  <Image
                    src={item.image_url}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                  />
                  <span className="absolute left-3 top-3 bg-paper-light/90 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.2em]">
                    Plate {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/10" />
                </div>
                <figcaption className="mt-3 flex items-start justify-between gap-4 border-t border-ink/20 pt-2">
                  <div>
                    <p className="font-display text-xl leading-tight tracking-tight">
                      {item.title}
                    </p>
                    {item.caption ? (
                      <p className="mt-1 max-w-sm font-body text-sm leading-snug text-cocoa">
                        {item.caption}
                      </p>
                    ) : null}
                  </div>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-cocoa">
                    {item.year ?? ""}
                  </span>
                </figcaption>
              </figure>
            </button>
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
