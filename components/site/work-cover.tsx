import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Work } from "@/lib/types";

type WorkCoverProps = {
  work: Work;
  index: number;
  priority?: boolean;
  className?: string;
};

export function WorkCover({ work, index, priority, className }: WorkCoverProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-paper-deep",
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
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-paper-light">
            <span className="label text-paper-light/90">
              {work.category} — {work.year}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
              Plate {number}
            </span>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,#f8f1e6_0%,#e8dcc7_58%,#d9c8ac_100%)]">
          <span
            aria-hidden="true"
            className="absolute -right-2 top-1/2 -translate-y-1/2 select-none font-display text-[clamp(11rem,26vw,25rem)] leading-none tracking-[-0.08em] text-ink/[0.06]"
          >
            {number}
          </span>

          <svg
            viewBox="0 0 400 500"
            className="absolute inset-0 h-full w-full text-cocoa/35"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            aria-hidden="true"
          >
            <circle cx="320" cy="110" r="120" strokeDasharray="1 7" />
            <circle cx="320" cy="110" r="86" />
            <path d="M20 420C90 350 160 390 220 330s110-90 170-50" />
            <path d="M20 438C90 368 160 408 220 348s110-90 170-50" />
          </svg>

          <div className="relative flex h-full flex-col justify-between p-5 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <span className="label">{work.category}</span>
              <span className="label">{work.year ?? "—"}</span>
            </div>

            <div className="max-w-[92%]">
              <p className="label mb-3 text-oxblood">Plate {number}</p>
              <p
                className={
                  work.title.length > 26
                    ? "font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[0.96] tracking-[-0.035em] text-ink [hyphens:auto] break-words"
                    : "font-display text-[clamp(1.7rem,3.1vw,3rem)] leading-[0.94] tracking-[-0.04em] text-ink [hyphens:auto] break-words"
                }
              >
                {work.title}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-ink/20 pt-3">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cocoa">
                The Bilqis Review
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-cocoa">
                {work.featured ? "Pilihan editor" : "Arsip"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
