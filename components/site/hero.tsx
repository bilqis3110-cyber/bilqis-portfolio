"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ArrowUpRight } from "@/components/ui/icons";
import { Magnetic } from "@/components/site/magnetic";
import { CloudBank, WindowPortrait } from "@/components/site/window-portrait";
import {
  finePointer,
  gsap,
  onReady,
  reducedMotion,
  registerGsap,
} from "@/lib/motion";
import type { SiteContent } from "@/lib/types";

const FIRST = "Bilqis".split("");

export function Hero({ site }: { site: SiteContent }) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (reducedMotion()) {
      root
        .querySelectorAll<HTMLElement>("[data-hero-hide]")
        .forEach((element) => (element.style.visibility = "visible"));
      return;
    }

    registerGsap();
    gsap.registerPlugin(Draggable, InertiaPlugin);

    const q = gsap.utils.selector(root);
    const cleanups: Array<() => void> = [];

    const context = gsap.context(() => {
      /* ── Initial states ─────────────────────────────────────────── */
      gsap.set(q("[data-hero-hide]"), { autoAlpha: 1 });
      gsap.set(q(".hero-letter"), {
        yPercent: 120,
        rotateX: -80,
        transformPerspective: 800,
        transformOrigin: "50% 100%",
      });
      gsap.set(q("[data-window-frame]"), { scale: 0.6, autoAlpha: 0, rotate: -6 });
      gsap.set(q("[data-window-photo]"), { yPercent: 45, autoAlpha: 0 });
      gsap.set(q("[data-window-clouds]"), { yPercent: 60, autoAlpha: 0 });
      gsap.set(q(".hero-pass"), { y: 140, rotate: -24, autoAlpha: 0 });
      gsap.set(q(".hero-sticker"), { scale: 0, rotate: "-=50" });
      gsap.set(q("[data-hero-fade]"), { y: 30, autoAlpha: 0 });
      gsap.set(q(".hero-bank"), { yPercent: 50, autoAlpha: 0 });

      /* ── Take-off ───────────────────────────────────────────────── */
      const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      intro
        .to(q(".hero-bank"), { yPercent: 0, autoAlpha: 1, duration: 2 }, 0)
        .to(q(".hero-letter"), { yPercent: 0, rotateX: 0, duration: 1.6, stagger: 0.07 }, 0.1)
        .to(
          q("[data-window-frame]"),
          { scale: 1, autoAlpha: 1, rotate: 0, duration: 1.6, ease: "elastic.out(1, 0.75)" },
          0.3,
        )
        .to(q("[data-window-photo]"), { yPercent: 0, autoAlpha: 1, duration: 1.6 }, 0.75)
        .to(q("[data-window-clouds]"), { yPercent: 0, autoAlpha: 1, duration: 1.8 }, 0.9)
        .to(q("[data-hero-fade]"), { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.06 }, 0.7)
        .to(
          q(".hero-pass"),
          { y: 0, rotate: -5, autoAlpha: 1, duration: 1.4, ease: "back.out(1.4)" },
          1.05,
        )
        .to(
          q(".hero-sticker"),
          { scale: 1, rotate: "+=50", duration: 0.9, stagger: 0.1, ease: "back.out(2.2)" },
          1.35,
        );
      cleanups.push(onReady(() => intro.play()));

      /* ── Scroll: fly past the window into the sky ───────────────── */
      const scroll = { trigger: root, start: "top top", end: "bottom top", scrub: 0.9 };

      q(".hero-letter-wrap").forEach((letter, index) => {
        const spread = index - (FIRST.length - 1) / 2;
        gsap.to(letter, {
          xPercent: spread * 40,
          yPercent: -60,
          scale: 1.6,
          autoAlpha: 0,
          ease: "power1.in",
          scrollTrigger: scroll,
        });
      });
      gsap.to(q(".hero-portrait-wrap"), {
        scale: 1.35,
        yPercent: -8,
        autoAlpha: 0,
        ease: "power1.in",
        scrollTrigger: { ...scroll, start: "10% top" },
      });
      gsap.to(q(".hero-pass-wrap"), {
        yPercent: -60,
        xPercent: -20,
        rotate: -18,
        ease: "none",
        scrollTrigger: scroll,
      });
      gsap.to(q(".hero-copy"), {
        yPercent: -30,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { ...scroll, start: "15% top", end: "70% top" },
      });
      gsap.to(q(".hero-bank-scroll"), {
        yPercent: -40,
        scale: 1.3,
        ease: "none",
        scrollTrigger: scroll,
      });

      /* ── Pointer parallax ───────────────────────────────────────── */
      if (finePointer()) {
        const layers = [
          { el: q(".hero-name")[0], depth: -18 },
          { el: q(".hero-portrait-tilt")[0], depth: 22 },
          { el: q("[data-window-photo]")[0], depth: 10 },
          { el: q(".hero-sticker-layer")[0], depth: 40 },
          { el: q(".hero-bank-inner")[0], depth: 30 },
        ].filter((layer) => layer.el);
        const movers = layers.map((layer) => ({
          x: gsap.quickTo(layer.el, "x", { duration: 1, ease: "power3" }),
          y: gsap.quickTo(layer.el, "y", { duration: 1, ease: "power3" }),
          depth: layer.depth,
        }));
        const tilt = q(".hero-portrait-tilt")[0];
        gsap.set(tilt, { transformPerspective: 1000 });
        const rx = gsap.quickTo(tilt, "rotateX", { duration: 1, ease: "power3" });
        const ry = gsap.quickTo(tilt, "rotateY", { duration: 1, ease: "power3" });

        const onMove = (event: PointerEvent) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          movers.forEach((mover) => {
            mover.x(nx * mover.depth);
            mover.y(ny * mover.depth * 0.6);
          });
          ry(nx * 12);
          rx(-ny * 8);
        };
        const onLeave = () => {
          movers.forEach((mover) => {
            mover.x(0);
            mover.y(0);
          });
          rx(0);
          ry(0);
        };
        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        });
      }

      /* ── Things you can pick up ─────────────────────────────────── */
      const draggables = Draggable.create(q(".hero-drag"), {
        bounds: root,
        inertia: true,
        zIndexBoost: true,
        onPress() {
          gsap.to(this.target, { scale: 1.06, duration: 0.25 });
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.5)" });
        },
      });
      cleanups.push(() => draggables.forEach((draggable) => draggable.kill()));
    }, root);

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative isolate min-h-svh overflow-hidden pb-24 pt-24 md:pt-28"
      aria-labelledby="hero-title"
    >
      <div className="shell relative">
        {/* Flight strip */}
        <div
          data-hero-hide
          data-hero-fade
          className="eyebrow sky-ink flex items-center justify-between gap-4 border-b border-night/20 pb-3 text-night/70"
        >
          <span>Penerbangan BK-2026</span>
          <span className="hidden md:block">GNS ✈ MSD · Gate 01 · Boarding 06:30</span>
          <span>{site.school}</span>
        </div>

        <div className="relative mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Copy */}
          <div className="hero-copy relative z-20 lg:col-span-7 lg:pt-6">
            <p data-hero-hide data-hero-fade className="hand sky-ink text-[clamp(1.8rem,2.6vw,2.6rem)] text-flare">
              halo, penumpang! saya —
            </p>
            <h1 id="hero-title" className="sr-only">
              {site.display_name} — Student Leader &amp; Storyteller
            </h1>
            <div
              aria-hidden="true"
              data-hero-hide
              className="hero-name display-xxl sky-ink mt-1 flex text-[clamp(6rem,21vw,22rem)] leading-[0.82] text-night"
            >
              {FIRST.map((letter, index) => (
                <span key={index} className="hero-letter-wrap inline-block overflow-clip pb-[0.08em] pr-[0.01em]">
                  <span className="hero-letter inline-block will-change-transform">
                    {letter}
                  </span>
                </span>
              ))}
            </div>
            <p
              data-hero-hide
              data-hero-fade
              className="display-md sky-ink -mt-[0.1em] text-night/85"
            >
              Keysa Abiyana
            </p>

            <p
              data-hero-hide
              data-hero-fade
              className="lede sky-ink mt-6 max-w-[30rem] text-night/80"
            >
              {site.hero_quote}
            </p>

            <div data-hero-hide data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <Link href="/karya" className="btn btn-night" data-cursor="Terbang">
                  Lihat karya
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Link href="/tentang" className="btn btn-paper">
                  Kenali saya
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Window + boarding pass */}
          <div className="relative z-10 lg:col-span-5">
            <div
              data-hero-hide
              className="hero-portrait-wrap relative mx-auto mt-6 w-[80vw] max-w-[420px] sm:w-[56vw] lg:mt-10 lg:w-full lg:max-w-[460px]"
            >
              <div className="hero-portrait-tilt relative">
                <WindowPortrait src={site.portrait_url} priority />
              </div>

              <div className="hero-sticker-layer pointer-events-none absolute inset-0 z-20">
                <button
                  type="button"
                  data-hero-hide
                  data-cursor="Seret"
                  aria-label="Label bagasi: Ketua Pramuka 2025/2026"
                  className="hero-sticker hero-drag pointer-events-auto absolute -right-[8%] top-[14%] w-[8.5rem] rotate-[10deg] cursor-grab touch-none select-none text-left active:cursor-grabbing"
                >
                  <span className="relative block rounded-[0.9rem] bg-acid px-3 pb-3 pt-6 shadow-[0_16px_30px_-14px_rgba(15,27,61,0.55)]">
                    <span className="absolute left-1/2 top-2 size-2.5 -translate-x-1/2 rounded-full bg-[#9fc0f2] ring-2 ring-night/20" />
                    <span className="eyebrow block text-night/60">Label bagasi</span>
                    <span className="mt-1 block font-display text-xl leading-none">
                      Ketua Pramuka
                    </span>
                    <span className="mt-1 block font-mono text-[10px]">25/26 · ✈ GNS</span>
                  </span>
                </button>

                <div
                  data-hero-hide
                  data-cursor="Seret"
                  aria-hidden="true"
                  className="hero-sticker hero-drag pointer-events-auto absolute -left-[10%] top-[38%] size-[clamp(6.2rem,8.5vw,8rem)] cursor-grab touch-none select-none"
                >
                  <div className="spin-slow absolute inset-0">
                    <svg viewBox="0 0 120 120" className="h-full w-full">
                      <defs>
                        <path id="stamp-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                      </defs>
                      <circle cx="60" cy="60" r="58" fill="#0f1b3d" />
                      <circle cx="60" cy="60" r="52" fill="none" stroke="#ffc94a" strokeDasharray="2 4" />
                      <text fill="#fffdf7" fontSize="9" letterSpacing="1.6" style={{ fontFamily: "var(--font-martian)" }}>
                        <textPath href="#stamp-circle">MC • MONOLOG • PUISI • SPEAKER •</textPath>
                      </text>
                    </svg>
                  </div>
                  <span className="absolute inset-0 grid place-items-center text-2xl text-acid">✈</span>
                </div>
              </div>
            </div>

            {/* Boarding pass */}
            <div className="hero-pass-wrap relative z-30 mx-auto -mt-10 w-[min(92vw,26rem)] lg:absolute lg:-left-[38%] lg:bottom-[2%] lg:mt-0">
              <BoardingPass site={site} />
            </div>
          </div>
        </div>

        <div
          data-hero-hide
          data-hero-fade
          className="eyebrow sky-ink relative z-20 mt-16 flex items-center justify-between gap-4 text-night/70 lg:mt-10"
        >
          <span className="flex items-center gap-3">
            <span className="relative h-8 w-px overflow-hidden bg-night/20">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-night" />
            </span>
            Scroll untuk lepas landas
          </span>
          <span className="hidden sm:block">Seret boarding pass-nya ✦</span>
          <span>{site.location}</span>
        </div>
      </div>

      {/* Cloud floor */}
      <div
        data-hero-hide
        className="hero-bank pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[34vh] min-h-[180px]"
        aria-hidden="true"
      >
        <div className="hero-bank-scroll absolute inset-0">
          <div className="hero-bank-inner absolute -inset-x-[10%] bottom-[-6vh] h-full">
            <CloudBank />
          </div>
        </div>
      </div>
    </section>
  );
}

function BoardingPass({ site }: { site: SiteContent }) {
  return (
    <div
      data-hero-hide
      data-cursor="Seret"
      className="hero-pass hero-drag relative cursor-grab touch-none select-none text-night active:cursor-grabbing"
      style={{ filter: "drop-shadow(0 22px 26px rgba(15,27,61,0.3))" }}
    >
      <div className="ticket rounded-[1.2rem] [--cut:62%]">
        <div className="flex items-center justify-between rounded-t-[1.2rem] bg-night px-4 py-2.5 text-bone">
          <span className="font-mono text-[10px] uppercase tracking-[0.06em]">
            Boarding pass
          </span>
          <span className="font-display text-base leading-none">
            BK Air <span className="text-acid">✈</span>
          </span>
        </div>

        <div className="px-5 pb-3 pt-3">
          <p className="eyebrow text-night/50">Penumpang</p>
          <p className="font-mono text-[12px] font-semibold uppercase leading-tight">
            {site.display_name}
          </p>

          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-display text-[2.6rem] leading-none">GNS</p>
              <p className="eyebrow text-night/50">Gunungsindur</p>
            </div>
            <div className="mb-3 flex flex-1 items-center gap-1 px-1 text-stage">
              <span className="h-px flex-1 border-t border-dashed border-stage/60" />
              <span className="text-lg leading-none">✈</span>
              <span className="h-px flex-1 border-t border-dashed border-stage/60" />
            </div>
            <div className="text-right">
              <p className="font-display text-[2.6rem] leading-none">MSD</p>
              <p className="eyebrow text-night/50">Masa Depan</p>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-dashed border-night/15 px-5 pb-4 pt-3">
          <dl className="grid grid-cols-4 gap-2">
            {[
              ["Flight", "BK26"],
              ["Kelas", "XI"],
              ["Kursi", "11A"],
              ["Gate", "01"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow text-[9px] text-night/45">{label}</dt>
                <dd className="font-mono text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div
              aria-hidden="true"
              className="h-9 flex-1 bg-[repeating-linear-gradient(90deg,#0f1b3d_0_2px,transparent_2px_4px,#0f1b3d_4px_5px,transparent_5px_8px,#0f1b3d_8px_11px,transparent_11px_13px)]"
            />
            <p className="hand -rotate-6 text-2xl text-flare">siap terbang!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
