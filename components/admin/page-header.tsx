import { cn } from "@/lib/utils";

export function AdminPageHeader({
  index,
  label,
  title,
  description,
  action,
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("border-b border-ink/20 pb-6", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="label mb-3">
            <span className="text-oxblood">{index}</span> — {label}
          </p>
          <h1 className="font-display text-4xl leading-[0.95] tracking-tight md:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-cocoa">
              {description}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </header>
  );
}
