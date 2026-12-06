"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "@/components/ui/icons";
import { instagramHref } from "@/lib/links";
import { gsap, onReady, reducedMotion } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/lib/types";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang" },
  { href: "/karya", label: "Karya" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function SiteNav({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Hide on the way down, return on the way up. */
  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    if (reducedMotion()) return;

    gsap.set(header, { yPercent: -120 });
    const cancel = onReady(() =>
      gsap.to(header, { yPercent: 0, duration: 1, ease: "expo.out", delay: 0.4 }),
    );

    let last = window.scrollY;
    let hidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > last + 4;
      const goingUp = y < last - 4;
      if (goingDown && y > 160 && !hidden) {
        hidden = true;
        gsap.to(header, { yPercent: -130, duration: 0.6, ease: "power3.out" });
      } else if ((goingUp || y < 80) && hidden) {
        hidden = false;
        gsap.to(header, { yPercent: 0, duration: 0.6, ease: "power3.out" });
      }
      if (Math.abs(y - last) > 4) last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancel();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  /* Menu open/close choreography. */
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const items = panel.querySelectorAll("[data-menu-item]");
    const fades = panel.querySelectorAll("[data-menu-fade]");

    if (reducedMotion()) {
      gsap.set(panel, { autoAlpha: open ? 1 : 0 });
      return;
    }

    if (open) {
      gsap
        .timeline()
        .set(panel, { autoAlpha: 1 })
        .fromTo(
          panel,
          { clipPath: "circle(0% at 100% 0%)" },
          { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "power4.inOut" },
        )
        .fromTo(
          items,
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "expo.out" },
          0.35,
        )
        .fromTo(
          fades,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.05 },
          0.55,
        );
    } else {
      gsap.to(panel, {
        clipPath: "circle(0% at 100% 0%)",
        duration: 0.6,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(panel, { autoAlpha: 0 });
        },
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lockScroll();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [
        toggleRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a[href]"),
      ].filter(Boolean) as HTMLElement[];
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
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-[90] px-3 pt-3 md:px-5 md:pt-4"
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3">
          <Link
            href="/"
            className={cn(
              "group flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 backdrop-blur-xl transition-colors",
              open ? "bg-bone/10 text-bone" : "bg-bone/75 text-night shadow-[0_1px_0_rgba(12,12,17,0.06)]",
            )}
            aria-label={`${site.display_name} — beranda`}
          >
            <span className="grid size-9 place-items-center rounded-full bg-night text-bone transition-transform duration-500 group-hover:rotate-[360deg]">
              <span className="text-base leading-none">✈</span>
            </span>
            <span className="font-display text-xl leading-none">
              Bilqis<span className="text-stage">.</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-full bg-bone/75 p-1.5 text-night backdrop-blur-xl lg:flex"
            aria-label="Navigasi utama"
          >
            {links.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-300",
                  isActive(link.href)
                    ? "bg-night text-bone"
                    : "hover:bg-night/8",
                )}
              >
                <span className="roll">
                  <span>{link.label}</span>
                  <span aria-hidden="true">{link.label}</span>
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/kontak"
              className="btn btn-acid hidden !py-3.5 sm:inline-flex"
              data-cursor="Halo!"
            >
              Ajak kolaborasi
              <ArrowUpRight className="size-3.5" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              className={cn(
                "relative grid size-12 place-items-center rounded-full transition-colors lg:hidden",
                open ? "bg-acid text-night" : "bg-night text-bone",
              )}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Tutup menu" : "Buka menu"}
            >
              <span
                className={cn(
                  "absolute h-[1.5px] w-5 bg-current transition-transform duration-500",
                  open ? "rotate-45" : "-translate-y-[4px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.5px] w-5 bg-current transition-transform duration-500",
                  open ? "-rotate-45" : "translate-y-[4px]",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
        className="invisible fixed inset-0 z-[85] flex flex-col overflow-y-auto overscroll-contain bg-night px-5 pb-8 pt-24 text-bone opacity-0 lg:hidden"
      >
        <nav className="flex flex-1 flex-col justify-center" aria-label="Navigasi mobile">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              className="group flex items-end justify-between border-b border-bone/12 py-2"
            >
              <span className="overflow-clip">
                <span
                  data-menu-item
                  className={cn(
                    "display-xxl block text-[17vw] leading-[0.92] sm:text-[12vw]",
                    isActive(link.href) && "text-acid",
                  )}
                >
                  {link.label}
                </span>
              </span>
              <span data-menu-fade className="mb-3 font-mono text-xs text-bone/40">
                0{index + 1}
              </span>
            </Link>
          ))}
        </nav>

        <div data-menu-fade className="mt-8 space-y-4">
          <p className="serif-i text-3xl leading-tight text-bone/85">
            Punya acara? <span className="text-acid">Ayo bicara.</span>
          </p>
          <p className="eyebrow text-bone/45">
            {site.location} · {site.school}
          </p>
          <div className="flex flex-wrap gap-2">
            {site.email ? (
              <a
                tabIndex={open ? 0 : -1}
                className="chip border border-bone/25"
                href={`mailto:${site.email}`}
              >
                Email
              </a>
            ) : null}
            {site.instagram ? (
              <a
                tabIndex={open ? 0 : -1}
                className="chip border border-bone/25"
                href={instagramHref(site.instagram)}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            ) : null}
            <Link
              tabIndex={open ? 0 : -1}
              className="chip bg-acid text-night"
              href="/kontak"
            >
              Kirim pesan ↗
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
