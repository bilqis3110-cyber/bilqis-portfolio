"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/site/lightbox";
import { Reveal } from "@/components/site/reveal";
import type { GalleryItem } from "@/lib/types";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [count, setCount] = useState(3);

  // Real columns (not CSS columns) so each one can fly at its own speed.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const mid = window.matchMedia("(min-width: 640px)");
    const update = () => setCount(wide.matches ? 3 : mid.matches ? 2 : 1);
    update();
    wide.addEventListener("change", update);
    mid.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      mid.removeEventListener("change", update);
    };
  }, []);

  const columns = Array.from({ length: count }, (_, column) =>
    items.map((item, index) => ({ item, index })).filter(({ index }) => index % count === column),
  );
  const speeds = count === 1 ? [0] : count === 2 ? [0.04, -0.04] : [0.05, -0.06, 0.08];

  return (
    <>
      <Reveal key={count} stagger={0.06} className="flex items-start gap-6">
        {columns.map((column, columnIndex) => (
        <div
          key={columnIndex}
          data-speed={speeds[columnIndex] ? String(speeds[columnIndex]) : undefined}
          className="min-w-0 flex-1"
        >
        {column.map(({ item, index }) => {
          const aspect =
            index % 5 === 0
              ? "aspect-[3/4]"
              : index % 3 === 0
                ? "aspect-square"
                : "aspect-[4/5]";

          return (
            <div key={item.id} data-reveal className="mb-8">
              <button
                type="button"
                onClick={() => setActive(index)}
                className="group block w-full text-left"
                data-cursor="Perbesar"
                aria-label={`Perbesar ${item.title}`}
              >
                <figure>
                  <div
                    data-tilt="glare"
                    data-tilt-max="12"
                    className={`relative ${aspect} overflow-hidden rounded-[1.6rem] bg-bone-2 transition-[border-radius] duration-700 group-hover:rounded-[2.8rem]`}
                  >
                    <div data-parallax="7" className="absolute inset-0">
                      <Image
                        src={item.image_url}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
                        className="object-cover transition-[scale] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                    </div>
                    <span className="chip absolute left-3 top-3 bg-bone/85 text-night backdrop-blur">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <figcaption className="mt-3 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xl font-bold leading-tight tracking-tight transition-colors duration-300 group-hover:text-stage">
                        {item.title}
                      </p>
                      {item.caption ? (
                        <p className="mt-1 max-w-sm text-sm leading-snug text-night/60">
                          {item.caption}
                        </p>
                      ) : null}
                    </div>
                    <span className="eyebrow shrink-0 text-night/45">
                      {item.year ?? ""}
                    </span>
                  </figcaption>
                </figure>
              </button>
            </div>
          );
        })}
        </div>
        ))}
      </Reveal>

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
