"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { instagramHref } from "@/lib/links";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/types";

const links = [
  { href: "/tentang", label: "Tentang" },
  { href: "/karya", label: "Karya" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteNav({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lockScroll();
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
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
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      unlockScroll();
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-cream/10 bg-wine-deep/88 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-editorial flex h-20 items-center justify-between gap-6 md:h-24">
          <Link
            href="/"
            className="group flex items-center gap-4"
            aria-label="Bilqis Keysa Abiyana — beranda"
          >
            <span className="grid size-10 place-items-center rounded-full border border-cream/35 font-display text-sm italic text-cream transition-colors group-hover:border-rose group-hover:text-rose">
              B
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-display text-xl leading-none tracking-tight text-cream md:text-2xl">
                Bilqis
              </span>
              <span className="label text-[8px] text-cream/45">
                Creative Portfolio
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative font-mono text-[9px] uppercase tracking-[0.2em] transition-colors",
                  isActive(link.href)
                    ? "text-cream"
                    : "text-cream/55 hover:text-cream",
                )}
              >
                <span
                  className={cn(
                    "mr-2 inline-block size-1 rounded-full align-middle transition-colors",
                    isActive(link.href) ? "bg-rose" : "bg-cream/20 group-hover:bg-rose/70",
                  )}
                />
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="size-1.5 rounded-full bg-rose" />
            <span className="label whitespace-nowrap text-[8px] text-cream/45">
              Based in Gunungsindur, Indonesia
            </span>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-3 md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Buka menu"
          >
            <span className="label text-[9px] text-cream/60">Menu</span>
            <MenuIcon className="size-6 text-cream" />
          </button>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        className={cn(
          "fixed inset-0 z-[80] flex flex-col overflow-y-auto overscroll-contain bg-wine-deep px-6 pb-8 pt-0 transition-[opacity,visibility] duration-500 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="sticky top-0 z-10 -mx-6 flex items-center justify-between border-b border-cream/15 bg-wine-deep px-6 pb-5 pt-5">
          <div>
            <p className="label text-[8px] text-cream/45">Bilqis Keysa Abiyana</p>
            <p className="mt-1 font-display text-xl leading-none">Portfolio 2026</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-10 place-items-center rounded-full border border-cream/25 text-cream"
            aria-label="Tutup menu"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-1" aria-label="Navigasi mobile">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-baseline justify-between border-b border-cream/10 py-4"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[9px] tracking-[0.18em] text-rose/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display text-5xl tracking-tight text-cream",
                    isActive(link.href) && "italic text-rose",
                  )}
                >
                  {link.label}
                </span>
              </span>
              <span className="font-mono text-xs text-cream/35">↗</span>
            </Link>
          ))}
        </nav>

        <div className="space-y-4 border-t border-cream/15 pt-5">
          <p className="font-script text-3xl leading-none text-rose">
            Let&apos;s tell your story.
          </p>
          <p className="label max-w-xs text-[8px] text-cream/45">
            {site.location} · {site.school}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {site.email ? (
              <a className="label text-cream/60" href={`mailto:${site.email}`}>
                Email
              </a>
            ) : null}
            {site.instagram ? (
              <a
                className="label text-cream/60"
                href={instagramHref(site.instagram)}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            ) : null}
            <Link className="label text-cream/60" href="/admin">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
