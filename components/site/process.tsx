"use client";

import { useLayoutEffect, useRef } from "react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitReveal } from "@/components/site/split-reveal";
import { gsap, reducedMotion, registerGsap, ScrollTrigger } from "@/lib/motion";
import { cn } from "@/lib/utils";

const steps = [
  {
    code: "DNGR",
    title: "Pahami",
    note: "Mendengarkan tujuan, audiens, dan konteks acara sebelum menulis satu kata pun.",
    alt: "1.000 ft",
  },
  {
    code: "SUSN",
    title: "Susun",
    note: "Menyusun alur, naskah, dan rencana yang jelas — siapa bicara kapan, dan kenapa.",
    alt: "8.500 ft",
  },
  {
    code: "LATH",
    title: "Latih",
    note: "Menguji tempo, suara, dan detail sampai bagian yang sulit terasa ringan.",
    alt: "21.000 ft",
  },
  {
    code: "TMPL",
    title: "Tampil",
    note: "Hadir dengan tenang, hangat, dan bertanggung jawab di depan semua orang.",
    alt: "35.000 ft",
  },
  {
    code: "EVAL",
    title: "Evaluasi",
    note: "Menutup dengan catatan, umpan balik, dan laporan yang jujur.",
    alt: "Mendarat",
  },
];

/**
 * The process as a flight plan. A route curves through five waypoints
 * and a plane flies along it as you scroll, drawing the line behind it.
 */
export function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const route = routeRef.current;
    if (!root || !route) return;

    const svg = route.querySelector<SVGSVGElement>("svg");
    const base = route.querySelector<SVGPathElement>("[data-route-base]");
    const done = route.querySelector<SVGPathElement>("[data-route-done]");
    const plane = route.querySelector<HTMLElement>("[data-route-plane]");
    if (!svg || !base || !done || !plane) return;

    const build = () => {
      // Layout offsets, not screen rects: ancestors may be mid-3D-transform.
      const box = { width: route.offsetWidth, height: route.offsetHeight };
      const offsetIn = (element: HTMLElement) => {
        let x = 0;
        let y = 0;
        let node: HTMLElement | null = element;
        while (node && node !== route) {
          x += node.offsetLeft;
          y += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        return { x, y };
      };
      const points = Array.from(route.querySelectorAll<HTMLElement>("[data-waypoint]")).map((dot) => {
        const at = offsetIn(dot);
        return { x: at.x + dot.offsetWidth / 2, y: at.y + dot.offsetHeight / 2 };
      });
      if (points.length < 2) return;
      const start = { x: points[0].x, y: Math.max(0, points[0].y - 140) };
      const all = [start, ...points];
      let d = `M${all[0].x},${all[0].y}`;
      for (let i = 1; i < all.length; i += 1) {
        const a = all[i - 1];
        const b = all[i];
        const bend = (b.y - a.y) * 0.55;
        d += ` C${a.x},${a.y + bend} ${b.x},${b.y - bend} ${b.x},${b.y}`;
      }
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      base.setAttribute("d", d);
      done.setAttribute("d", d);
    };

    build();
    if (reducedMotion()) {
      plane.style.display = "none";
      const onResize = () => build();
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    registerGsap();
    gsap.registerPlugin(MotionPathPlugin);

    let context = gsap.context(() => {});
    const animate = () => {
      context.revert();
      build();
      context = gsap.context(() => {
        const length = done.getTotalLength();
        gsap.set(done, { strokeDasharray: length, strokeDashoffset: length });
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: route,
            start: "top 65%",
            end: "bottom 55%",
            scrub: 1,
          },
        });
        timeline
          .to(done, { strokeDashoffset: 0 }, 0)
          .to(
            plane,
            {
              motionPath: { path: base, align: base, alignOrigin: [0.5, 0.5], autoRotate: 90 },
            },
            0,
          );

        gsap.utils.toArray<HTMLElement>("[data-waypoint-card]").forEach((card) => {
          const fromLeft = card.dataset.side === "left";
          gsap.fromTo(
            card,
            { x: fromLeft ? -80 : 80, rotate: fromLeft ? -4 : 4, autoAlpha: 0 },
            {
              x: 0,
              rotate: 0,
              autoAlpha: 1,
              duration: 1.2,
              ease: "expo.out",
              scrollTrigger: { trigger: card, start: "top 82%", once: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>("[data-waypoint]").forEach((dot) => {
          gsap.fromTo(
            dot,
            { scale: 0.4 },
            {
              scale: 1,
              ease: "back.out(3)",
              duration: 0.6,
              scrollTrigger: { trigger: dot, start: "top 60%", toggleActions: "play none none reverse" },
            },
          );
        });
      }, root);
    };
    animate();

    let resizeTimer = 0;
    let lastWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        animate();
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      context.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="relative py-24 md:py-36" aria-labelledby="process-title">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow sky-light text-bone/80">(05) — Cara saya bekerja</p>
          <p className="hand sky-light mt-4 text-3xl text-acid md:text-4xl">rencana penerbangan</p>
          <SplitReveal id="process-title" className="display-xl sky-light text-bone">
            Lima titik, satu tanggung jawab.
          </SplitReveal>
          <p className="lede sky-light mx-auto mt-6 max-w-lg text-bone/80">
            Pendekatan yang sama dipakai dari ide pertama sampai laporan
            terakhir — di panggung maupun di balik layar.
          </p>
        </div>

        <div ref={routeRef} className="relative mx-auto mt-24 max-w-5xl pb-10 md:mt-32">
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <path data-route-base fill="none" stroke="#fffdf7" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
            <path data-route-done fill="none" stroke="#ffc94a" strokeWidth="3" strokeLinecap="round" />
          </svg>

          <div
            data-route-plane
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 grid size-12 place-items-center rounded-full bg-bone text-2xl text-night shadow-[0_0_0_6px_rgba(255,253,247,0.25),0_14px_24px_-10px_rgba(15,27,61,0.7)]"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
              <path d="M12 2c.9 0 1.5 1.2 1.5 2.6V9l7.5 4.4v2.1l-7.5-2.2v4.6l2.3 1.7V21L12 20l-3.8 1v-1.4l2.3-1.7v-4.6L3 15.5v-2.1L10.5 9V4.6C10.5 3.2 11.1 2 12 2z" />
            </svg>
          </div>

          <ol className="relative grid gap-16 md:gap-24">
            {steps.map((step, index) => {
              const left = index % 2 === 0;
              return (
                <li
                  key={step.title}
                  className="relative grid grid-cols-[3rem_1fr] items-center gap-5 md:grid-cols-[1fr_4rem_1fr] md:gap-8"
                >
                  <span
                    data-waypoint
                    className="relative z-10 col-start-1 row-start-1 mx-auto grid size-11 place-items-center rounded-full bg-night font-mono text-xs text-acid ring-4 ring-bone/80 md:col-start-2"
                  >
                    0{index + 1}
                  </span>
                  <div
                    data-waypoint-card
                    data-side={left ? "left" : "right"}
                    className={cn("col-start-2 row-start-1", left ? "md:col-start-1 md:text-right" : "md:col-start-3")}
                  >
                  <div
                    data-tilt="glare"
                    className="rounded-[1.4rem] bg-bone/95 p-6 text-night shadow-[0_30px_60px_-30px_rgba(15,27,61,0.7)] backdrop-blur md:p-8"
                  >
                    <p className={cn("flex items-center gap-3 font-mono text-[11px] uppercase text-night/50", left && "md:justify-end")}>
                      <span>WPT 0{index + 1} · {step.code}</span>
                      <span className="rounded-full bg-night/5 px-2 py-0.5 text-stage">{step.alt}</span>
                    </p>
                    <h3 className="mt-3 font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-none">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base leading-snug text-night/70 md:text-lg">{step.note}</p>
                  </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
