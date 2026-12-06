import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { WorkCover } from "@/components/site/work-cover";
import { cn } from "@/lib/utils";
import type { Work } from "@/lib/types";

/**
 * A work as a postcard from the trip: picture on the front, a stamp,
 * a postmark and the caption written underneath.
 */
export function WorkCard({
  work,
  index,
  priority,
  className,
}: {
  work: Work;
  index: number;
  priority?: boolean;
  className?: string;
}) {
  const tilt = ["-rotate-[1.6deg]", "rotate-[1.2deg]", "-rotate-[0.6deg]", "rotate-[1.8deg]"][index % 4];

  return (
    <Link
      href={`/karya/${work.slug}`}
      className={cn(
        "group block rounded-[1.1rem] bg-bone p-3 text-night shadow-[0_30px_60px_-30px_rgba(15,27,61,0.55)] transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_44px_80px_-30px_rgba(15,27,61,0.6)]",
        tilt,
        className,
      )}
      data-cursor="Buka"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[0.7rem]">
        <WorkCover work={work} index={index} priority={priority} />
        <span className="absolute bottom-3 right-3 grid size-11 translate-y-3 place-items-center rounded-full bg-bone text-night opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="relative grid grid-cols-[1fr_auto] gap-4 px-2 pb-2 pt-4">
        <div className="min-w-0 border-r border-dashed border-night/20 pr-4">
          <p className="eyebrow text-night/50">
            {work.category}
            {work.year ? ` · ${work.year}` : ""}
          </p>
          <h3 className="mt-2 font-display text-[1.65rem] leading-[1.02] transition-colors duration-300 group-hover:text-stage">
            {work.title}
          </h3>
          {work.excerpt ? (
            <p className="mt-2 line-clamp-2 text-sm text-night/60">{work.excerpt}</p>
          ) : null}
        </div>

        <div className="relative flex w-16 flex-col items-center gap-2 pt-1">
          <span className="grid h-[4.5rem] w-14 place-items-center rounded-[0.2rem] bg-stage text-bone outline-dashed outline-2 -outline-offset-4 outline-bone/70">
            <span className="text-center font-mono text-[9px] leading-tight">
              BK
              <br />
              <span className="font-display text-xl leading-none">{String(index + 1).padStart(2, "0")}</span>
            </span>
          </span>
          <span
            aria-hidden="true"
            className="absolute -left-5 top-8 grid size-14 -rotate-12 place-items-center rounded-full border-2 border-flare/70 font-mono text-[8px] uppercase leading-tight text-flare/80"
          >
            <span className="text-center">
              GNS
              <br />
              {work.year ?? "✈"}
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
