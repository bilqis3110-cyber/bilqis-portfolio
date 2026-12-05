import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  index: string;
  label: string;
  page: string;
  title: React.ReactNode;
  lead?: string;
  aside?: React.ReactNode;
  actionHref?: string;
  actionLabel?: string;
};

export function PageHeader({
  index,
  label,
  page,
  title,
  lead,
  aside,
  actionHref,
  actionLabel,
}: PageHeaderProps) {
  return (
    <header className="container-editorial pt-32 md:pt-40">
      <div className="flex items-center justify-between gap-4 border-b border-cream/15 pb-3">
        <span className="label text-[8px] text-cream/40">
          <span className="text-rose">{index}</span> — {label}
        </span>
        {actionHref ? (
          <Link href={actionHref} className="label link-sweep text-[8px] text-cream/55">
            {actionLabel}
          </Link>
        ) : (
          <span className="label text-[8px] text-cream/40">{page}</span>
        )}
      </div>

      <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h1 className="display-page text-cream">{title}</h1>
          {lead ? (
            <p className="mt-5 max-w-xl font-body text-sm leading-relaxed text-cream/50 md:text-base">
              {lead}
            </p>
          ) : null}
        </div>
        {aside ? (
          <div className={cn("md:col-span-4 md:pb-2", !lead && "md:text-right")}>
            {aside}
          </div>
        ) : null}
      </div>
    </header>
  );
}
