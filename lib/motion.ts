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

export { gsap, ScrollTrigger, SplitText };
