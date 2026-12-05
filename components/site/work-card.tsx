import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { WorkCover } from "@/components/site/work-cover";
import type { Work } from "@/lib/types";

export function WorkCard({
  work,
  index,
  priority,
}: {
  work: Work;
  index: number;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/karya/${work.slug}`}
      className="group block"
      data-cursor="Buka karya"
    >
      <div className="relative aspect-[4/5] overflow-hidden border border-ink/20">
        <WorkCover work={work} index={index} priority={priority} />
        <span className="absolute right-3 top-3 z-10 grid size-8 place-items-center rounded-full border border-ink/30 bg-paper-light/85 font-mono text-[9px] tracking-widest text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 border-t border-ink/20 pt-3">
        <div>
          <p className="label">
            {work.category}
            {work.year ? ` — ${work.year}` : ""}
          </p>
          <h3 className="mt-2 max-w-sm font-display text-2xl leading-tight tracking-tight md:text-3xl">
            {work.title}
          </h3>
        </div>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-ink/60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-oxblood" />
      </div>

      {work.excerpt ? (
        <p className="mt-2 max-w-md font-body text-base leading-relaxed text-cocoa line-clamp-2">
          {work.excerpt}
        </p>
      ) : null}
    </Link>
  );
}
