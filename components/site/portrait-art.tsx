import Image from "next/image";
import { cn } from "@/lib/utils";

type PortraitArtProps = {
  src?: string | null;
  alt?: string;
  className?: string;
  priority?: boolean;
  caption?: string;
};

function LinePortrait() {
  return (
    <svg
      viewBox="0 0 600 900"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="portraitGlow" cx="58%" cy="28%" r="62%">
          <stop offset="0%" stopColor="#c98b8b" stopOpacity="0.24" />
          <stop offset="55%" stopColor="#5a0f1b" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#1a0508" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="portraitWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3e7d3" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#f3e7d3" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
        {/* face */}
        <path d="M382 190 C 434 214 458 276 446 346 C 438 402 410 452 368 476 C 342 492 312 494 288 478 C 246 452 226 400 230 338 C 236 268 280 204 332 190 C 348 185 365 185 382 190 Z" fill="url(#portraitWash)" />
        {/* hair mass */}
        <path d="M228 342 C 194 296 198 222 240 184 C 284 144 366 148 408 190 C 444 226 446 296 436 342" />
        <path d="M250 210 C 300 160 380 168 422 220" />
        <path d="M238 280 C 218 250 224 216 248 198" />
        <path d="M246 310 C 226 286 228 258 246 242" />
        {/* bun */}
        <path d="M430 304 C 476 306 504 344 494 386 C 484 426 446 442 414 420 C 394 406 390 380 400 360" />
        <path d="M444 326 C 468 330 480 350 474 370" />
        <path d="M414 330 C 436 326 456 338 462 356" />
        {/* eyebrow + eye */}
        <path d="M336 294 C 354 284 378 286 394 296" />
        <path d="M342 316 C 358 326 378 326 394 316" />
        <path d="M352 322 C 360 326 372 326 380 322" strokeWidth="0.8" opacity="0.7" />
        {/* nose */}
        <path d="M404 334 C 416 352 416 368 400 376" />
        <path d="M400 376 C 396 380 390 380 386 378" strokeWidth="0.8" opacity="0.7" />
        {/* lips */}
        <path d="M376 404 C 390 397 410 400 416 410 C 404 422 386 422 374 412" />
        <path d="M380 409 C 392 411 404 411 414 409" strokeWidth="0.8" opacity="0.7" />
        {/* jaw + cheek */}
        <path d="M430 370 C 426 408 412 436 388 456" strokeWidth="0.8" opacity="0.7" />
        {/* ear + earring */}
        <path d="M300 326 C 286 318 280 340 294 356 C 300 362 306 362 310 358" />
        <path d="M286 378 L286 402" strokeWidth="0.8" opacity="0.8" />
        <circle cx="286" cy="410" r="5" strokeWidth="0.8" opacity="0.8" />
        {/* neck */}
        <path d="M334 478 C 334 510 326 534 306 550" />
        <path d="M388 464 C 392 504 402 530 426 548" />
        <path d="M306 550 C 332 566 372 568 400 556" />
        {/* blazer */}
        <path d="M294 540 C 222 562 164 626 146 740 L 128 900" />
        <path d="M424 540 C 498 562 556 630 572 754 L 588 900" />
        <path d="M306 550 C 330 620 352 704 360 900" />
        <path d="M400 556 C 384 628 372 730 380 900" />
        <path d="M360 900 C 366 760 392 668 416 610" strokeWidth="0.8" opacity="0.55" />
        {/* hair strands */}
        <path d="M252 236 C 280 210 318 202 350 208" strokeWidth="0.8" opacity="0.6" />
        <path d="M240 260 C 262 238 288 228 314 228" strokeWidth="0.8" opacity="0.5" />
        <path d="M430 340 C 460 356 478 384 472 414" strokeWidth="0.8" opacity="0.5" />
      </g>

      <g stroke="currentColor" strokeWidth="0.9" opacity="0.45" strokeLinecap="round">
        <path d="M96 760 C 126 668 148 590 142 506" />
        <path d="M124 690 C 104 670 92 642 96 614 C 120 626 136 650 140 676" />
        <path d="M134 626 C 158 610 176 586 180 558 C 154 566 136 588 130 612" />
        <path d="M142 558 C 120 540 110 514 116 488 C 138 502 150 526 152 550" />
        <path d="M508 744 C 486 660 476 590 484 520" />
        <path d="M492 664 C 514 646 528 620 526 592 C 502 602 486 624 482 648" />
        <path d="M486 596 C 462 580 448 556 450 530 C 474 542 488 564 492 588" />
      </g>

      <g fill="currentColor" opacity="0.65">
        <path d="M204 196 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" />
        <path d="M474 194 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" />
        <circle cx="184" cy="252" r="2" />
        <circle cx="520" cy="260" r="2" />
      </g>
    </svg>
  );
}

export function PortraitArt({
  src,
  alt = "Potret Bilqis Keysa Abiyana",
  className,
  priority,
  caption = "Portrait — 01",
}: PortraitArtProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 42vw, 92vw"
          className="mask-fade-b object-cover object-top [filter:saturate(0.94)_contrast(1.02)_sepia(0.06)]"
        />
      ) : (
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(26,5,8,0.94)_0%,rgba(90,15,27,0.55)_44%,transparent_76%)]" />
          <div className="absolute inset-0 text-cream [mask-image:radial-gradient(ellipse_at_50%_44%,black_48%,transparent_80%)]">
            <LinePortrait />
          </div>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-wine-deep to-transparent" />

      <div className="absolute bottom-5 left-5 z-10">
        <p className="label text-cream/55 [text-shadow:0_1px_14px_rgba(26,5,8,0.85)]">
          {caption}
        </p>
      </div>
      {!src ? (
        <div className="absolute bottom-5 right-5 z-10 text-right">
          <p className="font-script text-3xl leading-none text-rose">Bilqis</p>
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-cream/45">
            Illustrated portrait / 2026
          </p>
        </div>
      ) : null}
    </div>
  );
}
