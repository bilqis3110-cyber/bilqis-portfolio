import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/icons";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  note?: string;
  href?: string;
  hrefLabel?: string;
  className?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  note,
  href,
  hrefLabel = "Lihat semua",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("rule pt-5", className)}>
      <div className="flex items-start justify-between gap-6">
        <p className="label flex items-center gap-3">
          <span className="text-oxblood">{index}</span>
          <span className="h-px w-8 bg-ink/30" aria-hidden="true" />
          {label}
        </p>
        {href ? (
          <Link
            href={href}
            className="label link-sweep group inline-flex items-center gap-2 text-ink"
          >
            {hrefLabel}
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        ) : null}
      </div>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="display-section max-w-3xl">{title}</h2>
        {note ? (
          <p className="max-w-xs text-balance font-body text-base leading-relaxed text-cocoa md:text-right">
            {note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
