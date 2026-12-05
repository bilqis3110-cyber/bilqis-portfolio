import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Work } from "@/lib/types";

type WorkCoverProps = {
  work: Work;
  index: number;
  priority?: boolean;
  className?: string;
  detail?: boolean;
};

export function WorkCover({
  work,
  index,
  priority,
  className,
  detail = false,
}: WorkCoverProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-wine-deep",
        className,
      )}
    >
      {work.cover_url ? (
        <>
          <Image
            src={work.cover_url}
            alt={work.title}
            fill
            priority={priority}
            sizes={detail ? "100vw" : "(min-width: 1024px) 30vw, 100vw"}
            className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-wine-deep via-wine-deep/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-wine-deep/40 to-transparent" />
          <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
            <span className="border border-cream/25 bg-wine-deep/40 px-2 py-1 font-mono text-[7px] uppercase tracking-[0.18em] text-cream/80 backdrop-blur-sm">
              {work.category}
            </span>
            <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-cream/60">
              {work.year ?? "Arsip"}
            </span>
          </div>
          {!detail ? (
            <div className="absolute inset-x-4 bottom-4">
              <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-cream/50">
                Plate {number}
              </p>
              <p className="mt-2 font-display text-2xl leading-[0.95] tracking-tight text-cream md:text-3xl">
                {work.title}
              </p>
            </div>
          ) : null}
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_18%,#5a0f1b_0%,#3b0a12_42%,#1a0508_82%)]">
          <span
            aria-hidden="true"
            className="absolute -right-3 top-1/2 -translate-y-1/2 select-none font-display text-[clamp(12rem,26vw,24rem)] leading-none tracking-[-0.09em] text-transparent [-webkit-text-stroke:1px_rgba(243,231,211,0.18)]"
          >
            {number}
          </span>

          <svg
            viewBox="0 0 400 500"
            className="absolute inset-0 h-full w-full text-rose/25"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            aria-hidden="true"
          >
            <circle cx="310" cy="120" r="130" strokeDasharray="1 8" />
            <circle cx="310" cy="120" r="90" />
            <path d="M20 420C90 350 160 390 220 330s110-90 170-50" />
            <path d="M20 438C90 368 160 408 220 348s110-90 170-50" />
          </svg>

          <div className="relative flex h-full flex-col justify-between p-4 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-cream/45">
                {work.category}
              </span>
              <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-cream/45">
                {work.year ?? "—"}
              </span>
            </div>

            <div>
              <p className="mb-2 font-mono text-[7px] uppercase tracking-[0.18em] text-rose/75">
                Plate {number}
              </p>
              <p
                className={cn(
                  "font-display leading-[0.93] tracking-[-0.035em] text-cream",
                  detail
                    ? "text-[clamp(2.2rem,5vw,5rem)]"
                    : work.title.length > 38
                      ? "text-[clamp(1rem,1.4vw,1.2rem)] [hyphens:auto] break-words"
                      : work.title.length > 26
                        ? "text-[clamp(1.1rem,1.7vw,1.45rem)] [hyphens:auto] break-words"
                        : "text-[clamp(1.6rem,2.8vw,2.8rem)] [hyphens:auto] break-words",
                )}
              >
                {work.title}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-cream/15 pt-2">
              <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-cream/35">
                Bilqis — Portfolio
              </span>
              <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-cream/35">
                {work.featured ? "Pilihan" : "Arsip"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
