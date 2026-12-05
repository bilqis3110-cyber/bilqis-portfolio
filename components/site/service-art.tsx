import { cn } from "@/lib/utils";

type ServiceKind = "speaking" | "performance" | "leadership" | "report";

export function ServiceArt({
  kind,
  className,
}: {
  kind: ServiceKind;
  className?: string;
}) {
  return (
    <div className={cn("service-art relative aspect-[16/10] w-full lg:aspect-[4/5]", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_22%,rgba(243,231,211,0.16),transparent_42%),radial-gradient(circle_at_72%_80%,rgba(201,139,139,0.22),transparent_55%)]" />
      <svg
        viewBox="0 0 200 250"
        className="absolute inset-0 h-full w-full text-cream/70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {kind === "speaking" ? (
          <g>
            <ellipse cx="100" cy="96" rx="34" ry="50" />
            <path d="M86 132 h28 M100 146 v48 M66 194 h68 M72 194 l-14 26 M128 194 l14 26" />
            <path d="M84 78 c10 16 10 40 0 56 M100 68 v78 M116 78 c-10 16 -10 40 0 56" opacity="0.55" />
            <path d="M50 58 c6 8 6 18 0 26 M150 58 c-6 8 -6 18 0 26" opacity="0.45" />
            <path d="M100 20 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" opacity="0.7" />
          </g>
        ) : null}

        {kind === "performance" ? (
          <g>
            <path d="M42 168 C 70 144 82 120 82 96 C 82 70 102 54 124 58 C 148 62 160 86 152 110 C 144 136 120 146 104 166" />
            <path d="M42 168 C 24 168 18 190 34 198 C 48 204 60 190 54 176" />
            <path d="M84 96 C 96 88 112 88 124 96 M88 112 C 98 120 114 120 124 112" opacity="0.7" />
            <path d="M66 210 c20 -10 44 -10 62 0" opacity="0.45" />
            <path d="M150 34 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" opacity="0.6" />
          </g>
        ) : null}

        {kind === "leadership" ? (
          <g>
            <circle cx="100" cy="112" r="54" />
            <path d="M100 58 C 128 72 142 94 142 112 C 142 140 124 164 100 166 C 76 164 58 140 58 112 C 58 94 72 72 100 58Z" opacity="0.5" />
            <path d="M100 86 v52 M74 112 h52" opacity="0.85" />
            <path d="M100 70 l7 16 17 2 -13 12 4 17 -15-9 -15 9 4-17 -13-12 17-2Z" opacity="0.85" />
            <path d="M40 196 c20 -14 40 -14 60 0 c20 14 40 14 60 0" opacity="0.5" />
            <path d="M100 20 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" opacity="0.6" />
          </g>
        ) : null}

        {kind === "report" ? (
          <g>
            <rect x="54" y="44" width="92" height="124" rx="2" />
            <path d="M72 72 h56 M72 92 h56 M72 112 h42 M72 132 h50" opacity="0.55" />
            <path d="M118 150 l12 12 22 -26" />
            <path d="M40 184 h120" opacity="0.45" />
            <path d="M100 20 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" opacity="0.6" />
          </g>
        ) : null}
      </svg>
    </div>
  );
}
