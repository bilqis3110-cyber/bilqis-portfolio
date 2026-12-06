"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ChevronLeft,
  ChevronRight,
  CloseIcon,
} from "@/components/ui/icons";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import type { GalleryItem } from "@/lib/types";

type LightboxProps = {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const item = items[index];
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const previous = useCallback(() => {
    onChange((index - 1 + items.length) % items.length);
  }, [index, items.length, onChange]);

  const next = useCallback(() => {
    onChange((index + 1) % items.length);
  }, [index, items.length, onChange]);

  useEffect(() => {
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          "button, [href]",
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [next, onClose, previous]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lockScroll();

    return () => {
      document.body.style.overflow = previousOverflow;
      unlockScroll();
    };
  }, []);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!panelRef.current || !frameRef.current) return;

    const timeline = gsap.timeline();
    timeline
      .fromTo(
        panelRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.25, ease: "power2.out" },
      )
      .fromTo(
        frameRef.current,
        { autoAlpha: 0, scale: 0.97 },
        { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power3.out" },
        "-=0.15",
      );

    return () => {
      timeline.kill();
    };
  }, [index]);

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri: ${item.title}`}
      className="fixed inset-0 z-[110] flex flex-col bg-night text-bone"
    >
      <header className="flex items-center justify-between gap-4 border-b border-bone/15 px-5 py-3 md:px-8">
        <p className="eyebrow text-bone/60">
          Plate {String(index + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="grid size-12 place-items-center rounded-full border border-bone/25 transition-colors hover:border-acid hover:bg-acid hover:text-night"
          aria-label="Tutup galeri"
        >
          <CloseIcon className="size-5" />
        </button>
      </header>

      <div
        className="flex flex-1 items-center justify-center overflow-hidden px-4 py-4 md:px-10"
        onClick={onClose}
      >
        <div
          ref={frameRef}
          className="relative h-full max-h-[68vh] w-full max-w-5xl"
          onClick={(event) => event.stopPropagation()}
        >
          <Image
            src={item.image_url}
            alt={item.title}
            fill
            priority
            sizes="(min-width: 1024px) 80vw, 95vw"
            className="rounded-[1.2rem] object-contain"
          />
        </div>
      </div>

      <footer className="flex flex-col gap-5 border-t border-bone/15 px-5 py-5 sm:flex-row sm:items-end sm:justify-between md:px-8">
        <div className="max-w-xl">
          <p className="eyebrow mb-2 text-acid">{item.year ?? "Arsip"}</p>
          <h3 className="text-2xl font-bold leading-tight tracking-tight md:text-4xl">
            {item.title}
          </h3>
          {item.caption ? (
            <p className="mt-2 text-base leading-snug text-bone/65">
              {item.caption}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={previous}
            className="grid size-12 place-items-center rounded-full border border-bone/25 transition-colors hover:border-acid hover:bg-acid hover:text-night"
            aria-label="Plate sebelumnya"
          >
            <ChevronLeft className="size-5" />
          </button>
          <span className="min-w-16 text-center font-mono text-xs text-bone/60">
            {index + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={next}
            className="grid size-12 place-items-center rounded-full border border-bone/25 transition-colors hover:border-acid hover:bg-acid hover:text-night"
            aria-label="Plate berikutnya"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
