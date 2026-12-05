import Image from "next/image";
import { cn } from "@/lib/utils";

type PortraitPlateProps = {
  src?: string | null;
  alt?: string;
  className?: string;
  priority?: boolean;
};

export function PortraitPlate({
  src,
  alt = "Potret Bilqis Keysa Abiyana",
  className,
  priority,
}: PortraitPlateProps) {
  return (
    <div
      className={cn(
        "plate plate-arch relative aspect-[4/5] w-full overflow-hidden bg-paper-deep",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_28%,#f8f1e6_0%,#e8dcc7_62%,#d9c8ac_100%)]">
          <svg
            viewBox="0 0 400 500"
            className="absolute inset-0 h-full w-full text-cocoa/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            aria-hidden="true"
          >
            <path d="M200 470V150" />
            <path d="M200 390c-52-10-86-48-92-100 46 6 82 42 92 100Z" />
            <path d="M200 330c52-10 86-48 92-100-46 6-82 42-92 100Z" />
            <path d="M200 270c-42-8-70-40-74-84 38 6 66 36 74 84Z" />
            <path d="M200 218c42-8 70-40 74-84-38 6-66 36-74 84Z" />
            <path d="M200 168c-26-6-42-26-44-54 24 6 38 24 44 54Z" />
            <circle cx="200" cy="108" r="5" />
            <path d="M128 470h144" />
            <circle cx="200" cy="330" r="150" strokeDasharray="1 6" />
            <circle cx="200" cy="330" r="176" strokeDasharray="1 6" />
          </svg>

          <div className="absolute inset-x-0 top-[17%] flex flex-col items-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-cocoa/70">
              Portret
            </span>
            <span className="mt-2 font-display text-[clamp(4.5rem,11vw,8rem)] leading-none tracking-[-0.06em] text-ink">
              BKA
            </span>
            <span className="mt-2 font-mono text-[9px] uppercase tracking-[0.28em] text-cocoa/70">
              Ed. 01 — 2026
            </span>
          </div>

          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
            <p className="font-mono text-[8px] uppercase leading-relaxed tracking-[0.18em] text-cocoa/80">
              Gunungsindur
              <br />
              Bogor, Indonesia
            </p>
            <p className="max-w-[9rem] text-right font-body text-sm italic leading-snug text-cocoa">
              “Ruang untuk tumbuh, lalu berbagi.”
            </p>
          </div>
        </div>
      )}

      <div className="absolute left-3 top-3 z-10">
        <span className="bg-paper-light/90 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-ink">
          Plate 01
        </span>
      </div>
    </div>
  );
}
