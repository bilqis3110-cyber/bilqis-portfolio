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
    <header className="container-editorial pt-4 md:pt-6">
      <div className="rule flex items-center justify-between gap-4 py-3">
        <span className="label">
          <span className="text-oxblood">{index}</span> — {label}
        </span>
        {actionHref ? (
          <Link href={actionHref} className="label link-sweep">
            {actionLabel}
          </Link>
        ) : (
          <span className="label">Hlm. {page}</span>
        )}
      </div>

      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h1 className="display-page">{title}</h1>
          {lead ? (
            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-cocoa md:text-xl">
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
