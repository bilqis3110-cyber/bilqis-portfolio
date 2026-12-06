"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CloudBank } from "@/components/site/window-portrait";
import { gsap } from "@/lib/motion";

let hasBooted = false;

const titles: Record<string, string> = {
  "/": "Beranda",
  "/tentang": "Tentang",
  "/karya": "Karya",
  "/galeri": "Galeri",
  "/kontak": "Kontak",
};

/**
 * Client navigation transition: we fly through a cloud. A wall of cloud
 * holding the destination name lifts away upwards, puffy edges and all.
 * The very first paint never shows it (the preloader or hero handles
 * that), which keeps LCP fast.
 */
export default function SiteTemplate({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const bootHandled = useRef(false);

  const title =
    titles[pathname] ?? (pathname.startsWith("/karya/") ? "Karya" : "Bilqis");

  useLayoutEffect(() => {
    const curtain = curtainRef.current;
    const content = contentRef.current;
    if (!curtain || !content) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      curtain.style.display = "none";
      return;
    }

    if (!hasBooted) {
      hasBooted = true;
      bootHandled.current = true;
      curtain.style.display = "none";
      return;
    }
    if (bootHandled.current) return;

    curtain.style.display = "block";
    const word = curtain.querySelector("[data-curtain-word]");
    const label = curtain.querySelector("[data-curtain-label]");

    const timeline = gsap.timeline({ defaults: { ease: "expo.out" } });
    timeline
      .set(curtain, { yPercent: 0 })
      .fromTo([label, word], { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05 })
      .to([label, word], { yPercent: -60, autoAlpha: 0, duration: 0.45, ease: "power3.in" }, 0.6)
      .to(curtain, { yPercent: -100, duration: 1, ease: "power3.inOut" }, 0.7)
      .fromTo(content, { y: 140, scale: 0.97, autoAlpha: 0.4 }, { y: 0, scale: 1, autoAlpha: 1, duration: 1.2 }, 0.9);

    timeline.eventCallback("onComplete", () => {
      // A leftover transform turns fixed overlays (lightbox, menu, hover
      // preview) relative to this wrapper. Clear it once settled.
      curtain.style.display = "none";
      gsap.set(content, { clearProps: "transform,opacity,visibility" });
    });

    const safety = window.setTimeout(() => {
      curtain.style.display = "none";
      gsap.set(content, { clearProps: "transform,opacity,visibility" });
    }, 2800);

    return () => {
      clearTimeout(safety);
      timeline.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={curtainRef}
        className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[100lvh]"
        style={{ display: "none" }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 grid place-items-center bg-[#f7f9ff] text-night">
          <div className="text-center">
            <span className="block overflow-clip">
              <span data-curtain-label className="eyebrow block text-stage">
                ✈ Menuju
              </span>
            </span>
            <span className="block overflow-clip">
              <span
                data-curtain-word
                className="display-xxl block pb-[0.08em] text-[22vw] leading-[0.9] md:text-[14vw]"
              >
                {title}
                <span className="text-flare">.</span>
              </span>
            </span>
          </div>
        </div>
        <div className="absolute inset-x-[-10%] top-full h-[26vh] -translate-y-[38%] -scale-y-100">
          <CloudBank tone="#f7f9ff" />
        </div>
      </div>
      <div ref={contentRef}>{children}</div>
    </>
  );
}
