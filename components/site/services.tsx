"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/site/reveal";
import { SplitReveal } from "@/components/site/split-reveal";
import { reducedMotion } from "@/lib/motion";
import type { Skill } from "@/lib/types";

const fallback: Skill[] = [
  {
    label: "Public Speaking",
    note: "Membawakan acara dengan alur yang jelas, tenang, dan hidup.",
  },
  {
    label: "Monolog & Puisi",
    note: "Menghidupkan teks di atas panggung lewat suara, jeda, dan kehadiran.",
  },
  {
    label: "Leadership",
    note: "Memimpin Pramuka, kelas, dan kepanitiaan dengan tanggung jawab.",
  },
  {
    label: "Report Writing",
    note: "Merapikan data dan menutup program dengan pertanggungjawaban jujur.",
  },
];

const times = ["06:30", "07:45", "09:10", "10:25", "13:00", "15:40"];
const gates = ["A1", "A3", "B2", "B7", "C1", "C4"];
const statuses = [
  { label: "Boarding", tone: "bg-acid text-night animate-[blink_1.4s_steps(2)_infinite]" },
  { label: "Tepat waktu", tone: "bg-bone/10 text-bone" },
  { label: "Terbang", tone: "bg-stage text-bone" },
  { label: "Panggilan akhir", tone: "bg-flare text-night" },
];
const FLAPS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ&0123456789";

/**
 * Skills as a split-flap departure board. Each destination rattles
 * through random letters before it settles, row by row, when the board
 * flies into view.
 */
export function Services({ skills }: { skills: Skill[] }) {
  const boardRef = useRef<HTMLDivElement>(null);
  const services = skills.length >= 4 ? skills.slice(0, 6) : fallback;

  useEffect(() => {
    const board = boardRef.current;
    if (!board || reducedMotion()) return;

    const tiles = Array.from(board.querySelectorAll<HTMLElement>("[data-flap]"));
    tiles.forEach((tile) => {
      if (tile.dataset.flap !== " ") tile.textContent = " ";
    });

    let frame = 0;
    let start = 0;
    let last = 0;
    const settleAt = tiles.map((tile) => {
      const row = Number(tile.dataset.row ?? 0);
      const col = Number(tile.dataset.col ?? 0);
      return 450 + row * 260 + col * 55 + Math.random() * 260;
    });

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      if (now - last > 55) {
        last = now;
        let pending = 0;
        tiles.forEach((tile, index) => {
          const final = tile.dataset.flap ?? "";
          if (final === " ") return;
          if (elapsed >= settleAt[index]) {
            if (tile.textContent !== final) tile.textContent = final;
            return;
          }
          pending += 1;
          tile.textContent = FLAPS[Math.floor(Math.random() * FLAPS.length)];
        });
        if (pending === 0) return;
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(board);

    // Hovering a row makes its letters flip again, like a board updating.
    const rowTimers = new Map<number, number>();
    const rows = Array.from(board.querySelectorAll<HTMLElement>("li"));
    const reflap = (row: number) => {
      if (rowTimers.has(row) || frame === 0) return;
      const rowTiles = tiles.filter((tile) => tile.dataset.row === String(row) && tile.dataset.flap !== " ");
      const begin = performance.now();
      const ends = rowTiles.map((_, index) => 140 + index * 32 + Math.random() * 140);
      const id = window.setInterval(() => {
        const elapsed = performance.now() - begin;
        let pending = 0;
        rowTiles.forEach((tile, index) => {
          if (elapsed >= ends[index]) {
            tile.textContent = tile.dataset.flap ?? "";
          } else {
            pending += 1;
            tile.textContent = FLAPS[Math.floor(Math.random() * FLAPS.length)];
          }
        });
        if (!pending) {
          window.clearInterval(id);
          rowTimers.delete(row);
        }
      }, 50);
      rowTimers.set(row, id);
    };
    const enters = rows.map((row, index) => {
      const enter = () => reflap(index);
      row.addEventListener("pointerenter", enter);
      return () => row.removeEventListener("pointerenter", enter);
    });

    return () => {
      enters.forEach((off) => off());
      rowTimers.forEach((id) => window.clearInterval(id));
      observer.disconnect();
      cancelAnimationFrame(frame);
      tiles.forEach((tile) => (tile.textContent = tile.dataset.flap ?? ""));
    };
  }, []);

  return (
    <section className="relative py-24 md:py-36" aria-labelledby="services-title">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <p className="eyebrow sky-ink text-night/60 md:col-span-3">(02) — Keahlian</p>
          <div className="md:col-span-9">
            <p className="hand sky-ink text-3xl text-flare md:text-4xl">mau terbang ke mana?</p>
            <SplitReveal id="services-title" className="display-xl sky-ink text-night">
              Papan keberangkatan
            </SplitReveal>
          </div>
        </div>

        <Reveal y={80} className="mt-12 md:mt-16">
          <div
            ref={boardRef}
            className="relative overflow-hidden rounded-[1.8rem] bg-night p-3 text-bone shadow-[0_50px_90px_-40px_rgba(15,27,61,0.75),inset_0_0_0_1px_rgba(255,255,255,0.06)] md:p-5"
          >
            {/* Board header */}
            <div className="flex items-center justify-between gap-4 rounded-[1.2rem] bg-night-2 px-4 py-3 md:px-6">
              <span className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-acid text-night">✈</span>
                <span className="font-display text-xl md:text-2xl">Keberangkatan</span>
                <span className="eyebrow hidden text-bone/40 sm:inline">/ Departures</span>
              </span>
              <span className="eyebrow hidden text-acid sm:inline">Bandara GNS · Terminal SMA</span>
            </div>

            <div className="eyebrow mt-4 hidden grid-cols-[4.5rem_minmax(0,1.7fr)_minmax(0,1fr)_3rem_8.5rem] gap-6 px-6 text-bone/40 lg:grid">
              <span>Waktu</span>
              <span>Tujuan</span>
              <span>Keterangan</span>
              <span>Gate</span>
              <span className="text-right">Status</span>
            </div>

            <ul className="mt-2">
              {services.map((service, row) => {
                const status = statuses[row % statuses.length];
                const words = service.label.toUpperCase().split(" ");
                const longest = Math.max(...words.map((word) => word.length));
                let col = 0;
                return (
                  <li
                    key={service.label}
                    className="group grid grid-cols-[3.6rem_1fr] items-center gap-x-4 gap-y-3 border-t border-bone/10 px-3 py-5 transition-colors duration-500 hover:bg-bone/[0.04] lg:grid-cols-[4.5rem_minmax(0,1.7fr)_minmax(0,1fr)_3rem_8.5rem] lg:gap-6 lg:px-6 lg:py-6"
                  >
                    <span className="font-mono text-sm text-acid md:text-base">{times[row % times.length]}</span>

                    <h3 className="@container min-w-0">
                      <span className="sr-only">{service.label}</span>
                      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.5em] gap-y-1.5"
                        style={{ fontSize: `min(1.3rem, ${(94 / (longest * 1.2)).toFixed(2)}cqw)` }}>
                        {words.map((word, wordIndex) => (
                          <span key={wordIndex} className="flex gap-[0.12em]">
                            {word.split("").map((char, charIndex) => {
                              const index = col++;
                              return (
                                <span
                                  key={charIndex}
                                  data-flap={char}
                                  data-row={row}
                                  data-col={index}
                                  className="flap grid h-[1.55em] w-[1.08em] place-items-center rounded-[0.18em] bg-night-3 font-mono font-semibold leading-none text-bone transition-colors duration-500 group-hover:bg-acid group-hover:text-night"
                                >
                                  {char}
                                </span>
                              );
                            })}
                          </span>
                        ))}
                      </span>
                    </h3>

                    {service.note ? (
                      <p className="col-start-2 text-sm leading-snug text-bone/60 lg:col-start-auto md:text-base">
                        {service.note}
                      </p>
                    ) : (
                      <span className="hidden lg:block" />
                    )}

                    <span className="hidden font-mono text-sm text-bone/70 lg:block">
                      {gates[row % gates.length]}
                    </span>

                    <span className="col-start-2 lg:col-start-auto lg:justify-self-end">
                      <span className={`inline-flex rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.04em] ${status.tone}`}>
                        {status.label}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
