import { useId } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type WindowPortraitProps = {
  src?: string | null;
  alt?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  /** Hide the cloud bank that covers the bottom crop. */
  bareBottom?: boolean;
};

/*
 * The portrait framed as an aircraft window. Sizes are in container
 * units (cqw) so the frame, the glass and the photo clip always share the
 * exact same curves. A transparent cut-out leans out over the top of the
 * frame while its sides and bottom stay inside the glass; a bank of
 * clouds hides the lower crop.
 */
const GLASS_CLIP =
  "inset(-45% 6.5cqw 6.5cqw 6.5cqw round 0 0 33cqw 33cqw / 0 0 26cqw 26cqw)";

export function WindowPortrait({
  src,
  alt = "Potret Bilqis Keysa Abiyana",
  priority,
  className,
  sizes = "(min-width: 1024px) 34vw, 80vw",
  bareBottom = false,
}: WindowPortraitProps) {
  return (
    <div className={cn("relative aspect-[4/5] [container-type:inline-size]", className)}>
      {/* Frame */}
      <div
        data-window-frame
        className="absolute inset-0 rounded-[40cqw/32cqw] bg-gradient-to-b from-[#ffffff] via-[#f1f4fb] to-[#d9e2f3] shadow-[0_40px_80px_-30px_rgba(15,27,61,0.55),inset_0_2px_0_rgba(255,255,255,0.9),inset_0_-10px_24px_rgba(120,140,190,0.35)]"
      >
        {/* Glass with its own little sky */}
        <div
          data-window-glass
          className="absolute inset-[6.5cqw] overflow-hidden rounded-[33cqw/26cqw] bg-[linear-gradient(180deg,#5a9af2_0%,#9fcbff_55%,#e8f3ff_100%)] shadow-[inset_0_6px_18px_rgba(15,27,61,0.35)]"
        >
          <div className="absolute -left-[20%] top-[58%] h-[22%] w-[70%] animate-[drift_9s_ease-in-out_infinite_alternate] rounded-full bg-white/80 blur-[6px]" />
          <div className="absolute -right-[16%] top-[30%] h-[14%] w-[52%] animate-[drift_12s_ease-in-out_infinite_alternate-reverse] rounded-full bg-white/70 blur-[5px]" />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.28)_42%,transparent_52%)]" />
        </div>
      </div>

      {/* Subject */}
      <div
        data-window-subject
        className="absolute inset-x-0 bottom-0 h-[118%]"
        style={{ clipPath: GLASS_CLIP }}
      >
        <div data-window-photo className="absolute inset-0 will-change-transform">
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              quality={90}
              sizes={sizes}
              className="object-cover object-[52%_100%] [filter:contrast(1.05)_saturate(1.06)_drop-shadow(0_18px_26px_rgba(15,27,61,0.35))]"
            />
          ) : (
            <svg viewBox="0 0 400 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path
                fill="#fffdf7"
                d="M200 90c52 0 88 40 88 96 0 34-12 62-30 80 22 16 34 34 40 52 70 18 122 70 132 152l10 150H-30l10-150c10-82 62-134 132-152 6-18 18-36 40-52-18-18-30-46-30-80 0-56 36-96 78-96Z"
              />
            </svg>
          )}
        </div>
      </div>

      {/* Glass reflection over the subject, inside the window only */}
      <div className="pointer-events-none absolute inset-[6.5cqw] overflow-hidden rounded-[33cqw/26cqw]">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_55%,rgba(255,255,255,0.22)_62%,transparent_70%)]" />
      </div>

      {/* Clouds rolling in front of the lower crop */}
      {!bareBottom ? (
        <div
          data-window-clouds
          className="pointer-events-none absolute -inset-x-[18%] -bottom-[10%] h-[34%]"
          aria-hidden="true"
        >
          <CloudBank />
        </div>
      ) : null}
    </div>
  );
}

/** Soft cumulus made with an SVG turbulence filter. */
export function CloudBank({ className, tone = "#ffffff" }: { className?: string; tone?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 600 200"
      preserveAspectRatio="none"
      className={cn("h-full w-full overflow-visible", className)}
      aria-hidden="true"
    >
      <defs>
        <filter id={`fluff-${id}`} x="-20%" y="-60%" width="140%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="70" />
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id={`shade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" stopColor={tone} />
          <stop offset="1" stopColor="#c9d6f2" />
        </linearGradient>
      </defs>
      <g filter={`url(#fluff-${id})`} fill={`url(#shade-${id})`}>
        <ellipse cx="90" cy="140" rx="120" ry="60" />
        <ellipse cx="230" cy="120" rx="130" ry="75" />
        <ellipse cx="380" cy="130" rx="140" ry="70" />
        <ellipse cx="520" cy="145" rx="120" ry="58" />
        <rect x="-20" y="150" width="640" height="80" />
      </g>
    </svg>
  );
}
