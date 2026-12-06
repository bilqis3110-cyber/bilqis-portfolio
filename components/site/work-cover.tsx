import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Work } from "@/lib/types";

type WorkCoverProps = {
  work: Work;
  index: number;
  priority?: boolean;
  className?: string;
  detail?: boolean;
  sizes?: string;
};

/** One sky per time of day. Every generated cover is a little travel poster. */
const skies = [
  { name: "Fajar", sky: "linear-gradient(180deg,#ffb7a1 0%,#ffd9b8 45%,#fff1dc 100%)", sun: "#ff7a59", ink: "text-night", cloud: "#ffffff" },
  { name: "Siang", sky: "linear-gradient(180deg,#2f6bff 0%,#6fa1ff 55%,#c7dcff 100%)", sun: "#ffe27a", ink: "text-bone", cloud: "#ffffff" },
  { name: "Senja", sky: "linear-gradient(180deg,#5b3b8c 0%,#ff6b4a 55%,#ffc94a 100%)", sun: "#fff1b8", ink: "text-bone", cloud: "#ffd2c2" },
  { name: "Malam", sky: "linear-gradient(180deg,#070f2b 0%,#1a2a57 60%,#2f4a8f 100%)", sun: "#fffdf7", ink: "text-bone", cloud: "#8aa2d8" },
];

/**
 * A work's cover: the uploaded image when there is one, otherwise a
 * generated travel poster (sky, sun, clouds and a plane) with the number
 * and title.
 */
export function WorkCover({
  work,
  index,
  priority,
  className,
  detail = false,
  sizes,
}: WorkCoverProps) {
  const number = String(index + 1).padStart(2, "0");
  const theme = skies[index % skies.length];

  if (work.cover_url) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden bg-night", className)}>
        <Image
          src={work.cover_url}
          alt={work.title}
          fill
          priority={priority}
          sizes={sizes ?? (detail ? "100vw" : "(min-width: 1024px) 30vw, 90vw")}
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />
      </div>
    );
  }

  const night = index % skies.length === 3;
  const sunX = [72, 28, 50, 76][index % 4];

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden", theme.ink, className)}
      style={{ background: theme.sky }}
    >
      <svg
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {night
          ? Array.from({ length: 26 }, (_, star) => (
              <circle
                key={star}
                cx={(star * 137) % 400}
                cy={(star * 71) % 300}
                r={star % 5 === 0 ? 1.8 : 1}
                fill="#fffdf7"
                opacity={0.5 + (star % 3) * 0.2}
              />
            ))
          : null}
        <g className="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4">
          <circle cx={sunX * 4} cy="150" r="62" fill={theme.sun} opacity="0.95" />
          <circle cx={sunX * 4} cy="150" r="92" fill={theme.sun} opacity="0.18" />
        </g>
        <g fill={theme.cloud} className="transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-6">
          <ellipse cx="90" cy="250" rx="80" ry="22" opacity="0.85" />
          <ellipse cx="130" cy="236" rx="48" ry="26" opacity="0.85" />
          <ellipse cx="320" cy="300" rx="90" ry="20" opacity="0.7" />
        </g>
        <g fill={theme.cloud}>
          <ellipse cx="60" cy="470" rx="140" ry="56" />
          <ellipse cx="220" cy="490" rx="150" ry="60" />
          <ellipse cx="380" cy="470" rx="130" ry="58" />
          <ellipse cx="150" cy="440" rx="70" ry="44" />
          <ellipse cx="300" cy="446" rx="66" ry="40" />
        </g>
        <g className="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-10 group-hover:-translate-y-6">
          <path
            d="M250 210 l34 -8 l-14 -18 l8 -2 l22 16 l18 -4 c6 -1 10 3 6 6 l-18 6 l-6 26 l-8 2 l-2 -20 l-34 10 z"
            fill={night ? "#fffdf7" : "#0f1b3d"}
            opacity="0.9"
          />
          <path d="M120 236 Q 190 214 252 214" stroke={night ? "#fffdf7" : "#ffffff"} strokeWidth="2" strokeDasharray="5 6" fill="none" opacity="0.8" />
        </g>
      </svg>

      <span
        aria-hidden="true"
        className={cn(
          "display-xxl absolute -bottom-[0.1em] -left-[0.03em] select-none leading-none text-night/80 mix-blend-multiply",
          detail ? "text-[clamp(10rem,30vw,28rem)]" : "text-[clamp(7rem,13vw,13rem)]",
        )}
      >
        {number}
      </span>

      <div className="relative p-5 md:p-6">
        <div className="flex items-start justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.08em] opacity-80">
          <span>{work.category}</span>
          <span>
            {theme.name} · {work.year ?? "Arsip"}
          </span>
        </div>
      </div>
    </div>
  );
}
