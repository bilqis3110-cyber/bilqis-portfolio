"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { instagramHref } from "@/lib/links";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/types";

const links = [
  { href: "/tentang", label: "Tentang", index: "01" },
  { href: "/karya", label: "Karya", index: "02" },
  { href: "/galeri", label: "Galeri", index: "03" },
  { href: "/kontak", label: "Kontak", index: "04" },
];

export function SiteNav({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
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
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/20 bg-paper/90 backdrop-blur-md">
        <div className="container-editorial flex h-16 items-center justify-between gap-6 md:h-20">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="Bilqis Keysa Abiyana — beranda"
          >            <span className="grid size-9 place-items-center border border-ink/60 font-display text-sm italic transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
              BKA
            </span>
            <span className="hidden flex-col gap-0.5 sm:flex">
              <span className="font-mono text-[9px] uppercase leading-none tracking-[0.18em] text-cocoa">
                The Bilqis Review
              </span>
              <span className="font-display text-base leading-none tracking-tight">
                Bilqis Keysa Abiyana
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors",
                  isActive(link.href) ? "text-oxblood" : "text-ink/70 hover:text-ink",
                )}
              >
                <span className="text-[8px] text-caramel">{link.index}</span>
                <span className="link-sweep">{link.label}</span>
              </Link>
            ))}
            <Link href="/kontak" className="btn-stamp ml-2 py-3">
              Ajak kolaborasi
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex items-center gap-3 md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
              Menu
            </span>
            <MenuIcon className="size-6" />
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
          "fixed inset-0 z-[80] flex flex-col bg-paper px-6 pb-8 pt-5 transition-[opacity,visibility] duration-500 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="flex items-center justify-between border-b border-ink/20 pb-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
            The Bilqis Review — Ed. 01
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-10 place-items-center border border-ink/30"
            aria-label="Tutup menu"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-2" aria-label="Navigasi mobile">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-baseline justify-between border-b border-ink/15 py-3"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] text-caramel">
                  {link.index}
                </span>
                <span
                  className={cn(
                    "font-display text-5xl tracking-tight",
                    isActive(link.href) && "italic text-oxblood",
                  )}
                >
                  {link.label}
                </span>
              </span>
              <span className="font-mono text-[10px] text-ink/40">↗</span>
            </Link>
          ))}
        </nav>

        <div className="space-y-4 border-t border-ink/20 pt-5">
          <p className="label">{site.tagline}</p>
          <p className="max-w-xs font-body text-base leading-snug text-cocoa">
            {site.location} · {site.school}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {site.email ? (
              <a className="label link-sweep" href={`mailto:${site.email}`}>
                Email
              </a>
            ) : null}
            {site.instagram ? (
              <a
                className="label link-sweep"
                href={instagramHref(site.instagram)}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            ) : null}
            <Link className="label link-sweep" href="/admin">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
