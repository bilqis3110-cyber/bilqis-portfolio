"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  registered = true;
  return gsap;
}

export function reducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function finePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

const READY_EVENT = "bq:ready";

declare global {
  interface Window {
    __bqReady?: boolean;
  }
}

/** Called by the preloader once the stage is clear. */
export function markReady() {
  if (typeof window === "undefined" || window.__bqReady) return;
  window.__bqReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

/**
 * Run `callback` once the preloader has finished (or right away when there
 * is no preloader this visit). Returns a cleanup.
 */
export function onReady(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const seen = document.documentElement.classList.contains("seen");
  if (window.__bqReady || seen) {
    callback();
    return () => {};
  }
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    callback();
  };
  window.addEventListener(READY_EVENT, run, { once: true });
  const safety = window.setTimeout(run, 3600);
  return () => {
    done = true;
    window.removeEventListener(READY_EVENT, run);
    window.clearTimeout(safety);
  };
}

/**
 * Shared flight state: smoothed scroll velocity (px per frame, signed),
 * speed (0–1) and the pointer position (-0.5…0.5 from the centre). One
 * loop feeds every effect, so the sky, sections and objects move as one.
 * Also mirrored to CSS as --fly-v (-1…1) and --fly-s (0…1) on <html>.
 */
const flight = { velocity: 0, speed: 0, px: 0, py: 0 };
let tracking = false;

export function flightState() {
  if (!tracking && typeof window !== "undefined") {
    tracking = true;
    let last = window.scrollY;
    let lastV = "";
    const root = document.documentElement;
    const tick = () => {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      // Ignore teleports (route changes, anchor jumps).
      const v = Math.abs(delta) > 400 ? 0 : delta;
      flight.velocity += (v - flight.velocity) * 0.16;
      flight.speed = Math.min(1, Math.abs(flight.velocity) / 42);
      const cssV = Math.max(-1, Math.min(1, flight.velocity / 42)).toFixed(3);
      if (cssV !== lastV) {
        root.style.setProperty("--fly-v", cssV);
        root.style.setProperty("--fly-s", flight.speed.toFixed(3));
        lastV = cssV;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    window.addEventListener(
      "pointermove",
      (event) => {
        flight.px = event.clientX / window.innerWidth - 0.5;
        flight.py = event.clientY / window.innerHeight - 0.5;
      },
      { passive: true },
    );
  }
  return flight;
}

export { gsap, ScrollTrigger, SplitText };
