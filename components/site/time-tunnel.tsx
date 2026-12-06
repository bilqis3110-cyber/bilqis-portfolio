"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { flightState, gsap, reducedMotion, registerGsap, ScrollTrigger } from "@/lib/motion";
import type { Experience } from "@/lib/types";

type Gate = { year: string; title: string; role: string | null };

type Item =
  | { kind: "gate"; z: number; gate: Gate; index: number }
  | { kind: "cloud"; z: number; x: number; y: number; size: number }
  | { kind: "spark"; z: number; x: number; y: number }
  | { kind: "plane"; z: number; x: number; y: number; flip: boolean };

const GAP = 1500; // px of depth between two gates

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Lorong waktu — the 4D centrepiece. The section pins, and scrolling
 * drives the camera forward through clock-face gates, one per year of
 * the journey. Clouds, sparks and paper planes rush past at their own
 * depths, the clock hands spin faster as each gate approaches, and the
 * whole tunnel banks with scroll speed and the pointer.
 */
export function TimeTunnel({ experiences }: { experiences: Experience[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const yearRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  const gates = useMemo<Gate[]>(() => {
    const sorted = [...experiences]
      .sort((a, b) => (parseInt(a.year, 10) || 0) - (parseInt(b.year, 10) || 0) || a.sort_order - b.sort_order)
      .slice(-5)
      .map((item) => ({ year: item.year, title: item.title, role: item.role }));
    return [...sorted, { year: "Esok", title: "Penerbangan berikutnya: masa depan", role: "Boarding sekarang" }];
  }, [experiences]);

  const items = useMemo<Item[]>(() => {
    const random = seeded(2026);
    const list: Item[] = gates.map((gate, index) => ({
      kind: "gate" as const,
      z: -(index + 1) * GAP,
      gate,
      index,
    }));
    const total = (gates.length + 1) * GAP;
    for (let i = 0; i < 26; i += 1) {
      const side = random() < 0.5 ? -1 : 1;
      list.push({
        kind: "cloud",
        z: -random() * total,
        x: side * (34 + random() * 38),
        y: -30 + random() * 70,
        size: 26 + random() * 34,
      });
    }
    for (let i = 0; i < 70; i += 1) {
      const a = random() * Math.PI * 2;
      const r = 22 + random() * 60;
      list.push({ kind: "spark", z: -random() * total, x: Math.cos(a) * r, y: Math.sin(a) * r * 0.7 });
    }
    for (let i = 0; i < 5; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      list.push({
        kind: "plane",
        z: -(i + 0.5) * GAP * 1.1,
        x: side * (18 + random() * 14),
        y: -18 + random() * 30,
        flip: side > 0,
      });
    }
    return list;
  }, [gates]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion()) return;
    registerGsap();

    const world = section.querySelector<HTMLElement>("[data-world]");
    const nodes = Array.from(section.querySelectorAll<HTMLElement>("[data-item]"));
    const hands = nodes.map((node) => ({
      hour: node.querySelector<HTMLElement>("[data-hour]"),
      minute: node.querySelector<HTMLElement>("[data-minute]"),
      ring: node.querySelector<HTMLElement>("[data-ring]"),
      face: node.querySelector<HTMLElement>("[data-face]"),
    }));
    const zs = items.map((item) => item.z);
    const total = (gates.length + 1) * GAP;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const vw = () => window.innerWidth / 100;
    const vh = () => window.innerHeight / 100;

    let target = 0;
    let cam = 0;
    let visible = false;
    let lastGate = -1;
    const fly = flightState();
    let swayX = 0;
    let swayY = 0;
    let bank = 0;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => `+=${window.innerHeight * (gates.length * 0.95 + 0.8)}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        target = self.progress;
      },
      onToggle: (self) => {
        visible = self.isActive || visible;
      },
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(section);

    const render = () => {
      if (!visible) return;
      cam += (target * total - cam) * 0.12;
      swayX += (fly.px * 40 - swayX) * 0.05;
      swayY += (fly.py * 26 - swayY) * 0.05;
      const v = Math.max(-1, Math.min(1, fly.velocity / 42));
      bank += (v * 6 + fly.px * -5 - bank) * 0.06;
      if (world) {
        world.style.transform = `translate3d(${-swayX}px, ${-swayY}px, 0) rotateZ(${bank}deg)`;
      }

      const unitX = vw();
      const unitY = vh();
      let nearest = -1;
      let nearestZ = -Infinity;

      for (let i = 0; i < nodes.length; i += 1) {
        const item = items[i];
        const node = nodes[i];
        const rel = zs[i] + cam;
        if (rel > 700 || rel < -total) {
          if (node.style.visibility !== "hidden") node.style.visibility = "hidden";
          continue;
        }
        node.style.visibility = "visible";
        const fadeIn = Math.min(1, Math.max(0, (rel + 4200) / 2200));
        const fadeOut = 1 - Math.min(1, Math.max(0, (rel - 150) / 450));
        node.style.opacity = String(fadeIn * fadeOut);

        if (item.kind === "gate") {
          node.style.transform = `translate3d(0, 0, ${rel}px)`;
          const h = hands[i];
          const spin = rel * 0.09;
          if (h.hour) h.hour.style.transform = `rotate(${spin}deg)`;
          if (h.minute) h.minute.style.transform = `rotate(${spin * 12}deg)`;
          if (h.ring) h.ring.style.transform = `rotate(${rel * -0.02}deg)`;
          // Only the gate you are about to pass through speaks; the ones behind stay quiet.
          if (h.face) {
            const arrive = Math.min(1, Math.max(0, (rel + 2600) / 1100));
            const pass = 1 - Math.min(1, Math.max(0, (rel + 260) / 300));
            h.face.style.opacity = String(arrive * pass);
          }
          if (rel <= -40 && rel > nearestZ) {
            nearestZ = rel;
            nearest = item.index;
          }
        } else {
          const x = item.x * unitX * (small ? 0.8 : 1);
          const y = item.y * unitY;
          node.style.transform = `translate3d(${x}px, ${y}px, ${rel}px)`;
        }
      }

      if (nearest !== lastGate && nearest >= 0) {
        lastGate = nearest;
        const gate = gates[nearest];
        if (yearRef.current) yearRef.current.textContent = gate.year;
        if (titleRef.current) titleRef.current.textContent = gate.title;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${target})`;
    };

    gsap.ticker.add(render);
    visible = true;
    render();
    visible = false;

    return () => {
      gsap.ticker.remove(render);
      observer.disconnect();
      trigger.kill();
    };
  }, [gates, items]);

  return (
    <section
      ref={sectionRef}
      className="relative h-svh overflow-hidden"
      aria-labelledby="tunnel-title"
    >
      {/* Static version for reduced motion */}
      <div className="shell hidden h-full flex-col justify-center motion-reduce:flex">
        <h2 className="display-lg sky-ink text-night">Lorong waktu</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2">
          {gates.map((gate) => (
            <li key={`${gate.year}-${gate.title}`} className="rounded-[1.4rem] bg-bone/90 p-5 text-night">
              <p className="font-display text-4xl">{gate.year}</p>
              <p className="mt-1">{gate.title}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="absolute inset-0 motion-reduce:hidden">
        {/* Tunnel vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_35%,rgba(15,27,61,0.28)_100%)]"
        />

        {/* 3D world */}
        <div aria-hidden="true" className="absolute inset-0 [perspective:900px] [perspective-origin:50%_50%]">
          <div data-world className="absolute inset-0 [transform-style:preserve-3d] will-change-transform">
            {items.map((item, index) => {
              if (item.kind === "gate") {
                return (
                  <div
                    key={index}
                    data-item
                    className="invisible absolute left-[calc(50%-36vmin)] top-[calc(50%-36vmin)] size-[72vmin] will-change-transform"
                  >
                    <div data-ring className="absolute inset-0 rounded-full border-[0.6vmin] border-night/85 shadow-[0_0_0_1.4vmin_rgba(255,253,247,0.35),inset_0_0_6vmin_rgba(255,255,255,0.35)]">
                      <span className="absolute inset-[2.2vmin] rounded-full bg-[repeating-conic-gradient(#0f1b3d_0_0.5deg,transparent_0.5deg_6deg)] [mask:radial-gradient(closest-side,transparent_91%,#000_92%)]" />
                      <span className="absolute inset-[1.2vmin] rounded-full bg-[repeating-conic-gradient(#ffc94a_0_1.4deg,transparent_1.4deg_30deg)] [mask:radial-gradient(closest-side,transparent_86%,#000_87%)]" />
                    </div>
                    <span data-hour className="absolute inset-0">
                      <span className="absolute bottom-1/2 left-[calc(50%-0.5vmin)] h-[20vmin] w-[1vmin] rounded-full bg-night/70" />
                    </span>
                    <span data-minute className="absolute inset-0">
                      <span className="absolute bottom-1/2 left-[calc(50%-0.3vmin)] h-[30vmin] w-[0.6vmin] rounded-full bg-flare/80" />
                    </span>
                    <div data-face className="absolute inset-0 grid place-items-center text-center">
                      <div>
                        <p className="eyebrow sky-ink text-[1.6vmin] text-night/70">
                          Gerbang 0{item.index + 1}
                        </p>
                        <p className="font-display sky-ink text-[15vmin] leading-[0.9] text-night">
                          {item.gate.year}
                        </p>
                        <p className="mx-auto mt-[1vmin] max-w-[46vmin] rounded-full bg-bone/90 px-[2vmin] py-[0.8vmin] font-display text-[2.6vmin] leading-tight text-night">
                          {item.gate.title}
                        </p>
                        {item.gate.role ? (
                          <p className="hand sky-ink mt-[0.8vmin] text-[3vmin] text-flare">{item.gate.role}</p>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              }
              if (item.kind === "cloud") {
                return (
                  <div
                    key={index}
                    data-item
                    className="invisible absolute left-1/2 top-1/2 will-change-transform"
                    style={{ width: `${item.size}vmin`, height: `${item.size * 0.5}vmin`, marginLeft: `${-item.size / 2}vmin`, marginTop: `${-item.size / 4}vmin` }}
                  >
                    <span className="absolute inset-x-0 bottom-0 h-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,255,255,0.7)_55%,transparent)]" />
                    <span className="absolute left-[18%] top-0 h-[80%] w-[46%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.95),rgba(255,255,255,0.65)_55%,transparent)]" />
                    <span className="absolute right-[12%] top-[14%] h-[66%] w-[40%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0.6)_55%,transparent)]" />
                  </div>
                );
              }
              if (item.kind === "spark") {
                return (
                  <span
                    key={index}
                    data-item
                    className="invisible absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] size-[6px] rounded-full bg-bone shadow-[0_0_10px_3px_rgba(255,253,247,0.8)] will-change-transform"
                  />
                );
              }
              return (
                <div
                  key={index}
                  data-item
                  className="invisible absolute left-1/2 top-1/2 -ml-[5vmin] -mt-[3vmin] w-[10vmin] will-change-transform"
                >
                  <svg viewBox="0 0 120 70" className={item.flip ? "-scale-x-100" : undefined}>
                    <path d="M118 30 L4 4 L40 36 Z" fill="#ffffff" />
                    <path d="M118 30 L40 36 L30 66 Z" fill="#dfe8fb" />
                    <path d="M40 36 L52 48" stroke="#ff6b4a" strokeWidth="1.4" />
                  </svg>
                </div>
              );
            })}
          </div>
        </div>

        {/* HUD */}
        <div className="pointer-events-none absolute inset-x-0 top-0 pt-24 md:pt-28">
          <div className="shell flex items-start justify-between gap-6">
            <div>
              <p className="eyebrow sky-ink text-night/70">✦ Lorong waktu</p>
              <h2 id="tunnel-title" className="font-display sky-ink mt-2 text-[clamp(1.8rem,3.4vw,3rem)] leading-none text-night">
                Terbang menembus waktu
              </h2>
            </div>
            <p className="hand sky-ink hidden max-w-[16rem] text-right text-2xl text-flare sm:block">
              tiap gerbang = satu tahun perjalanan
            </p>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 pb-8">
          <div className="shell">
            <div className="flex items-end justify-between gap-6 rounded-[1.2rem] bg-night/80 px-5 py-4 text-bone backdrop-blur-md">
              <div className="min-w-0">
                <p className="eyebrow text-acid">Sedang melewati</p>
                <p className="mt-1 truncate font-display text-xl md:text-2xl">
                  <span ref={yearRef}>{gates[0]?.year}</span>
                  <span className="text-bone/40"> — </span>
                  <span ref={titleRef}>{gates[0]?.title}</span>
                </p>
              </div>
              <p className="eyebrow hidden shrink-0 text-bone/60 sm:block">Scroll = maju waktu</p>
            </div>
            <span className="mt-3 block h-1 overflow-hidden rounded-full bg-night/15">
              <span ref={barRef} className="block h-full origin-left scale-x-0 rounded-full bg-night" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
