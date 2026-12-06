import { HeaderFlight } from "@/components/site/header-flight";
import { Reveal } from "@/components/site/reveal";
import { SplitReveal } from "@/components/site/split-reveal";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  index: string;
  label: string;
  page: string;
  title: React.ReactNode;
  lead?: string;
  aside?: React.ReactNode;
  className?: string;
};

/** Shared opening for subpages: meta strip, rising headline, lead + aside. */
export function PageHeader({
  index,
  label,
  page,
  title,
  lead,
  aside,
  className,
}: PageHeaderProps) {
  return (
    <HeaderFlight className={cn("shell pb-6 pt-32 md:pt-40", className)}>
      <div className="eyebrow flex items-center justify-between gap-4 border-b border-night/15 pb-3 text-night/55">
        <span>
          ({index}) — {label}
        </span>
        <span>{page}</span>
      </div>

      <div data-hf-title>
        <SplitReveal
          as="h1"
          immediate
          delay={0.1}
          className="display-xl mt-10 max-w-[14ch] !text-[clamp(3.6rem,12vw,12.5rem)] md:mt-14"
        >
          {title}
        </SplitReveal>
      </div>

      {lead || aside ? (
        <div data-hf-lead>
        <Reveal
          delay={0.35}
          className="mt-10 grid gap-10 border-t border-night/15 pt-8 md:mt-14 md:grid-cols-12"
        >
          {lead ? (
            <p className="lede max-w-xl text-night/70 md:col-span-7">{lead}</p>
          ) : null}
          {aside ? (
            <div className={cn("md:col-span-4", lead ? "md:col-start-9" : "md:col-span-12")}>
              {aside}
            </div>
          ) : null}
        </Reveal>
        </div>
      ) : null}
    </HeaderFlight>
  );
}
