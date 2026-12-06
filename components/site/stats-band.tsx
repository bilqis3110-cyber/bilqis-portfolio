"use client";

import { useLayoutEffect, useRef } from "react";
import { flightState, gsap, reducedMotion, registerGsap } from "@/lib/motion";

const SWEEP = 240; // degrees the needle can travel
const TICKS = 25;

/**
 * Real archive counts as cockpit instruments. When the panel comes into
 * view, each needle swings up to its value while the number rolls up.
 */
export function StatsBand({
  works,
  gallery,
  experiences,
}: {
  works: number;
  gallery: number;
  experiences: number;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const stats = [
    { value: works, label: "Karya terarsip", unit: "KRY" },
    { value: gallery, label: "Plate visual", unit: "IMG" },
    { value: experiences, label: "Kronik perjalanan", unit: "LOG" },
    { value: 1, label: "Peran ketua", unit: "CPT" },
  ];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    registerGsap();

    const context = gsap.context(() => {
      const trigger = { trigger: root, start: "top 72%", once: true };

      gsap.fromTo(
        "[data-gauge]",
        { y: 80, autoAlpha: 0, rotate: -8 },
        { y: 0, autoAlpha: 1, rotate: 0, duration: 1.3, stagger: 0.1, ease: "expo.out", scrollTrigger: trigger },
      );

      root.querySelectorAll<HTMLElement>("[data-needle]").forEach((needle) => {
        const end = Number(needle.dataset.needle ?? 0);
        gsap.fromTo(
          needle,
          { rotate: -SWEEP / 2 },
          {
            rotate: end,
            duration: 2.2,
            delay: 0.3,
            ease: "elastic.out(1, 0.45)",
            scrollTrigger: trigger,
          },
        );
      });

      root.querySelectorAll<HTMLElement>("[data-stat]").forEach((element) => {
        const end = Number(element.dataset.stat ?? 0);
        const counter = { value: 0 };
        element.textContent = "00";
        gsap.to(counter, {
          value: end,
          duration: 1.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: trigger,
          onUpdate: () => {
            element.textContent = String(Math.round(counter.value)).padStart(2, "0");
          },
        });
      });
    }, root);

    // Turbulence: scrolling shakes the needles and pushes them with the speed,
    // like instruments in a climbing plane. They settle when you stop.
    const fly = flightState();
    const shakers = Array.from(root.querySelectorAll<HTMLElement>("[data-shake]"));
    let time = 0;
    const tick = (_: number, delta: number) => {
      time += delta / 1000;
      const v = Math.max(-1, Math.min(1, fly.velocity / 42));
      shakers.forEach((shaker, index) => {
        const wobble = Math.sin(time * 31 + index * 2.1) * Math.sin(time * 7.3 + index) * fly.speed * 7;
        shaker.style.transform = `rotate(${(v * 14 + wobble).toFixed(2)}deg)`;
      });
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      context.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="relative py-24 md:py-36" aria-labelledby="stats-title">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <p className="eyebrow sky-light text-bone/80 md:col-span-3">(04) — Dalam angka</p>
          <div className="md:col-span-9">
            <p className="hand sky-light text-3xl text-acid md:text-4xl">angka nyata, bukan klaim</p>
            <h2 id="stats-title" className="display-xl sky-light text-bone">
              Panel instrumen
            </h2>
          </div>
        </div>

        <div className="mt-12 rounded-[2rem] bg-night/85 p-4 shadow-[0_50px_90px_-40px_rgba(15,27,61,0.8)] backdrop-blur-md md:mt-16 md:p-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            {stats.map((stat) => {
              const max = Math.max(10, Math.ceil((stat.value * 1.35) / 5) * 5);
              const angle = -SWEEP / 2 + Math.min(1, stat.value / max) * SWEEP;
              return (
                <figure key={stat.label} data-gauge className="flex flex-col items-center text-bone">
                  <div data-tilt="glare" data-tilt-max="16" className="relative aspect-square w-full max-w-[15rem] rounded-full bg-[radial-gradient(circle_at_50%_35%,#26396d,#0b1430_72%)] shadow-[inset_0_0_0_6px_#1a2a57,inset_0_0_0_8px_rgba(255,255,255,0.08),0_20px_40px_-20px_rgba(0,0,0,0.7)]">
                    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
                      {Array.from({ length: TICKS }, (_, tick) => {
                        const a = ((-SWEEP / 2 + (tick / (TICKS - 1)) * SWEEP - 90) * Math.PI) / 180;
                        const major = tick % 4 === 0;
                        const r1 = major ? 70 : 76;
                        return (
                          <line
                            key={tick}
                            x1={100 + Math.cos(a) * r1}
                            y1={100 + Math.sin(a) * r1}
                            x2={100 + Math.cos(a) * 84}
                            y2={100 + Math.sin(a) * 84}
                            stroke={tick > TICKS * 0.8 ? "#ff6b4a" : "#fffdf7"}
                            strokeOpacity={major ? 0.9 : 0.45}
                            strokeWidth={major ? 2.4 : 1.2}
                          />
                        );
                      })}
                      <text x="100" y="62" textAnchor="middle" fontSize="8" fill="#ffc94a" style={{ fontFamily: "var(--font-martian)" }}>
                        {stat.unit} × {max}
                      </text>
                    </svg>
                    <div data-needle={angle} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
                      <div data-shake className="absolute inset-0">
                        <span className="absolute left-1/2 top-[11%] h-[39%] w-[3px] -translate-x-1/2 rounded-full bg-acid shadow-[0_0_12px_rgba(255,201,74,0.7)]" />
                      </div>
                    </div>
                    <span className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone ring-4 ring-night" />
                    <span
                      data-stat={stat.value}
                      className="absolute inset-x-0 bottom-[16%] text-center font-display text-[clamp(2rem,4.4vw,3.6rem)] tabular-nums leading-none"
                    >
                      {String(stat.value).padStart(2, "0")}
                    </span>
                  </div>
                  <figcaption className="eyebrow mt-4 text-center text-bone/70">{stat.label}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
