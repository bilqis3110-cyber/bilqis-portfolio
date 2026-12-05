import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { Tilt } from "@/components/site/tilt";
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
    <Tilt className="block">
      <Link
        href={`/karya/${work.slug}`}
        className="group block"
        data-cursor="Buka karya"
      >
      <div className="relative aspect-[3/4] overflow-hidden border border-cream/12">
        <WorkCover work={work} index={index} priority={priority} />
        <span className="absolute right-3 top-3 z-10 grid size-7 place-items-center rounded-full border border-cream/25 bg-wine-deep/35 font-mono text-[8px] text-cream/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-3 flex items-start justify-between gap-4 border-t border-cream/12 pt-3">
        <div>
          <p className="label text-[8px] text-cream/40">
            {work.category}
            {work.year ? ` — ${work.year}` : ""}
          </p>
          <h3 className="mt-2 max-w-sm font-display text-2xl leading-tight tracking-tight text-cream md:text-3xl">
            {work.title}
          </h3>
        </div>
        <ArrowUpRight className="mt-1 size-4 shrink-0 text-cream/40 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-rose" />
      </div>

      {work.excerpt ? (
        <p className="mt-2 max-w-md font-body text-sm leading-relaxed text-cream/45 line-clamp-2">
          {work.excerpt}
        </p>
      ) : null}
      </Link>
    </Tilt>
  );
}
