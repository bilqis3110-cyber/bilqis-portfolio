"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

export function AvailabilityBadge({
  size = 132,
  className,
  text = "TERBUKA UNTUK KOLABORASI · 2026 · ",
}: {
  size?: number;
  className?: string;
  text?: string;
}) {
  const pathId = useId().replace(/:/g, "");

  return (
    <div
      className={cn("relative select-none", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="stamp-spin h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="1 5"
          opacity="0.35"
        />
        <text
          fill="currentColor"
          fontSize="9.5"
          letterSpacing="2.6"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-3xl">
        ✦
      </span>
    </div>
  );
}
