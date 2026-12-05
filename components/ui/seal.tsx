"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

type SealProps = {
  size?: number;
  className?: string;
  text?: string;
};

export function Seal({
  size = 150,
  className,
  text = "BILQIS KEYSA ABIYANA · EDISI 01 / 2026 · ",
}: SealProps) {
  const pathId = useId().replace(/:/g, "");

  return (
    <div
      className={cn("relative select-none", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" className="stamp-spin h-full w-full text-ink">
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -76,0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
          />
        </defs>
        <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="100"
          cy="100"
          r="89"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeDasharray="1 4"
        />
        <text
          fill="currentColor"
          fontSize="10.5"
          letterSpacing="2.4"
          style={{ fontFamily: "var(--font-dm-mono)", textTransform: "uppercase" }}
        >
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <span className="font-display text-3xl italic tracking-tight">BKA</span>
      </span>
    </div>
  );
}
