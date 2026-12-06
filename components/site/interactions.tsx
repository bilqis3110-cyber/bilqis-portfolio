"use client";

import { useEffect } from "react";
import {
  finePointer,
  flightState,
  gsap,
  reducedMotion,
  registerGsap,
  ScrollTrigger,
} from "@/lib/motion";

/**
 * One interactive layer for every page. Elements opt in with data
 * attributes, so server components can use them without any client code:
 *
 * - `data-tilt` (or `data-tilt="glare"`): 3D tilt toward the pointer, lifts
 *   on hover, sways with scroll speed. `data-tilt-max`, `data-sway`, `data-lift`.
 * - `.btn`, `[data-magnetic]`: pulled toward the pointer.
 * - `[data-parallax]`: image layer drifts inside its frame while scrolling.
 * - `[data-speed]`: column / layer moves at its own scroll speed.
 * - `[data-react] .split-word`: headline words lean away from the pointer.
 * - `[data-launch]`: a paper plane takes off from it when clicked.
 * - Every click sends out a small burst of planes and sparks.
 *
 * New elements are picked up automatically (route changes, lazy content).
 */

type Tilt = {
  glare: HTMLElement | null;
  hx: number;
  hy: number;
  hover: boolean;
  visible: boolean;
  max: number;
  sway: number;
  lift: number;
  side: number;
  last: string;
  rx: (value: number) => void;
  ry: (value: number) => void;
  rz: (value: number) => void;
  z: (value: number) => void;
  off: () => void;
};

const PLANE_SVG =
  '<svg viewBox="0 0 120 70" width="100%" height="100%"><path d="M118 30 L4 4 L40 36 Z" fill="#ffffff"/><path d="M118 30 L40 36 L30 66 Z" fill="#dfe8fb"/><path d="M40 36 L52 48" stroke="#ff6b4a" stroke-width="2"/></svg>';

function clamp(value: number) {
  return Math.max(-1, Math.min(1, value));
}

export function Interactions() {
  useEffect(() => {
    if (reducedMotion()) return;
    registerGsap();
    const fly = flightState();
    const fine = finePointer();

    const tilts = new Map<HTMLElement, Tilt>();
    const magnets = new Map<HTMLElement, () => void>();
    const scrubs = new Map<HTMLElement, () => void>();
    let words: HTMLElement[] = [];
    const wordTo = new WeakMap<HTMLElement, { x: (v: number) => void; skew: (v: number) => void }>();
    let counter = 0;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const tilt = tilts.get(entry.target as HTMLElement);
          if (tilt) tilt.visible = entry.isIntersecting;
        });
      },
      { rootMargin: "120px 0px" },
    );

    // ---------- Tilt ----------
    const addTilt = (element: HTMLElement) => {
      let glare: HTMLElement | null = null;
      if (element.dataset.tilt === "glare") {
        glare = document.createElement("span");
        glare.className = "tilt-glare";
        glare.setAttribute("aria-hidden", "true");
        element.appendChild(glare);
      }
      gsap.set(element, { transformPerspective: 1000 });
      const tilt: Tilt = {
        glare,
        hx: 0,
        hy: 0,
        hover: false,
        visible: false,
        max: Number(element.dataset.tiltMax ?? 10),
        sway: Number(element.dataset.sway ?? 1),
        lift: Number(element.dataset.lift ?? 50),
        side: counter++ % 2 === 0 ? -1 : 1,
        last: "",
        rx: gsap.quickTo(element, "rotationX", { duration: 0.7, ease: "power3" }),
        ry: gsap.quickTo(element, "rotationY", { duration: 0.7, ease: "power3" }),
        rz: gsap.quickTo(element, "rotation", { duration: 0.9, ease: "power3" }),
        z: gsap.quickTo(element, "z", { duration: 0.6, ease: "power3" }),
        off: () => {},
      };
      const move = (event: PointerEvent) => {
        const box = element.getBoundingClientRect();
        tilt.hx = (event.clientX - box.left) / box.width - 0.5;
        tilt.hy = (event.clientY - box.top) / box.height - 0.5;
        tilt.hover = true;
        if (glare) {
          glare.style.setProperty("--gx", `${(tilt.hx + 0.5) * 100}%`);
          glare.style.setProperty("--gy", `${(tilt.hy + 0.5) * 100}%`);
          glare.style.opacity = "1";
        }
      };
      const leave = () => {
        tilt.hx = 0;
        tilt.hy = 0;
        tilt.hover = false;
        if (glare) glare.style.opacity = "0";
      };
      if (fine) {
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", leave);
      }
      io.observe(element);
      tilt.off = () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", leave);
        io.unobserve(element);
        glare?.remove();
      };
      tilts.set(element, tilt);
    };

    // ---------- Magnetic ----------
    const addMagnet = (element: HTMLElement) => {
      const strength = Number(element.dataset.magnetic || 0.3);
      const xTo = gsap.quickTo(element, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(element, "y", { duration: 0.5, ease: "power3" });
      const move = (event: PointerEvent) => {
        const box = element.getBoundingClientRect();
        xTo((event.clientX - (box.left + box.width / 2)) * strength);
        yTo((event.clientY - (box.top + box.height / 2)) * strength);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      element.addEventListener("pointermove", move);
      element.addEventListener("pointerleave", leave);
      magnets.set(element, () => {
        element.removeEventListener("pointermove", move);
        element.removeEventListener("pointerleave", leave);
      });
    };

    // ---------- Scroll-linked layers ----------
    const addParallax = (element: HTMLElement) => {
      const amount = Number(element.dataset.parallax || 10);
      const tween = gsap.fromTo(
        element,
        { yPercent: -amount, scale: 1 + amount / 45 },
        {
          yPercent: amount,
          scale: 1 + amount / 45,
          ease: "none",
          scrollTrigger: {
            trigger: element.parentElement ?? element,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      scrubs.set(element, () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };

    const addSpeed = (element: HTMLElement) => {
      const speed = Number(element.dataset.speed || 0.1);
      const tween = gsap.fromTo(
        element,
        { y: () => window.innerHeight * speed },
        {
          y: () => -window.innerHeight * speed,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
      scrubs.set(element, () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
    };

    // ---------- Scan (initial + whenever the DOM changes) ----------
    const scan = () => {
      tilts.forEach((tilt, element) => {
        if (!element.isConnected) {
          tilt.off();
          tilts.delete(element);
        }
      });
      magnets.forEach((off, element) => {
        if (!element.isConnected) {
          off();
          magnets.delete(element);
        }
      });
      let scrubChanged = false;
      scrubs.forEach((off, element) => {
        if (!element.isConnected) {
          off();
          scrubs.delete(element);
          scrubChanged = true;
        }
      });

      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((element) => {
        if (!tilts.has(element)) addTilt(element);
      });
      if (fine) {
        document.querySelectorAll<HTMLElement>(".btn, [data-magnetic]").forEach((element) => {
          if (magnets.has(element) || element.closest("[data-magnet-wrap]")) return;
          addMagnet(element);
        });
      }
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((element) => {
        if (!scrubs.has(element)) {
          addParallax(element);
          scrubChanged = true;
        }
      });
      document.querySelectorAll<HTMLElement>("[data-speed]").forEach((element) => {
        if (!scrubs.has(element)) {
          addSpeed(element);
          scrubChanged = true;
        }
      });
      words = Array.from(document.querySelectorAll<HTMLElement>("[data-react] .split-word"));
      if (scrubChanged) ScrollTrigger.refresh();
    };

    // Touch the DOM only after React has hydrated the page, or the added
    // styles and glare nodes would not match the server HTML.
    let started = false;
    let scanTimer = 0;
    const queueScan = () => {
      if (!started) return;
      window.clearTimeout(scanTimer);
      scanTimer = window.setTimeout(scan, 120);
    };
    let startTimer = 0;
    const start = () => {
      startTimer = window.setTimeout(() => {
        started = true;
        scan();
      }, 500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const mutations = new MutationObserver((records) => {
      // Ignore our own glare / burst nodes.
      const relevant = records.some((record) =>
        Array.from(record.addedNodes).some(
          (node) => node instanceof HTMLElement && !node.classList.contains("tilt-glare") && !node.classList.contains("burst-layer"),
        ) || record.removedNodes.length > 0,
      );
      if (relevant) queueScan();
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    // ---------- Per-frame: tilt sway ----------
    const tick = () => {
      const v = clamp(fly.velocity / 42);
      tilts.forEach((tilt) => {
        if (!tilt.visible) return;
        const rx = tilt.hy * -tilt.max * 1.5 + v * 12 * tilt.sway;
        const ry = tilt.hx * tilt.max * 1.7 + v * tilt.side * 5 * tilt.sway;
        const rz = v * tilt.side * 3 * tilt.sway;
        const z = tilt.hover ? tilt.lift : Math.abs(v) * -36 * tilt.sway;
        const key = `${rx.toFixed(2)}|${ry.toFixed(2)}|${rz.toFixed(2)}|${z.toFixed(1)}`;
        if (key === tilt.last) return;
        tilt.last = key;
        tilt.rx(rx);
        tilt.ry(ry);
        tilt.rz(rz);
        tilt.z(z);
      });
    };
    gsap.ticker.add(tick);

    // ---------- Headline words lean away from the pointer ----------
    let pointerFrame = 0;
    let px = -9999;
    let py = -9999;
    const react = () => {
      pointerFrame = 0;
      const height = window.innerHeight;
      words.forEach((word) => {
        const box = word.getBoundingClientRect();
        if (box.bottom < 0 || box.top > height) return;
        const dx = box.left + box.width / 2 - px;
        const dy = box.top + box.height / 2 - py;
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.max(180, box.width * 1.1);
        const force = Math.max(0, 1 - distance / reach);
        let to = wordTo.get(word);
        if (!to) {
          to = {
            x: gsap.quickTo(word, "x", { duration: 0.8, ease: "power3" }),
            skew: gsap.quickTo(word, "skewX", { duration: 0.8, ease: "power3" }),
          };
          wordTo.set(word, to);
        }
        to.x((dx / distance) * force * 26);
        to.skew((dx / distance) * force * -10);
      });
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      px = event.clientX;
      py = event.clientY;
      if (!pointerFrame) pointerFrame = requestAnimationFrame(react);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // ---------- Click bursts and launches ----------
    const burst = (x: number, y: number) => {
      const layer = document.createElement("div");
      layer.className = "burst-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
      const ring = document.createElement("span");
      ring.className = "burst-ring";
      layer.appendChild(ring);
      gsap.fromTo(
        ring,
        { x, y, xPercent: -50, yPercent: -50, scale: 0.1, opacity: 0.9 },
        { scale: 1, opacity: 0, duration: 0.7, ease: "expo.out" },
      );
      const count = 7;
      const spin = Math.random() * Math.PI * 2;
      for (let i = 0; i < count; i += 1) {
        const angle = spin + (i / count) * Math.PI * 2;
        const distance = 60 + Math.random() * 60;
        const bit = document.createElement("span");
        const plane = i % 2 === 0;
        bit.className = plane ? "burst-plane" : "burst-spark";
        if (plane) bit.innerHTML = PLANE_SVG;
        layer.appendChild(bit);
        gsap.fromTo(
          bit,
          { x, y, xPercent: -50, yPercent: -50, scale: 0.2, rotation: (angle * 180) / Math.PI, opacity: 1 },
          {
            x: x + Math.cos(angle) * distance,
            y: y + Math.sin(angle) * distance,
            scale: 1,
            duration: 0.8,
            ease: "expo.out",
          },
        );
        gsap.to(bit, { opacity: 0, y: `+=${18}`, duration: 0.5, delay: 0.45, ease: "power2.in" });
      }
      window.setTimeout(() => layer.remove(), 1400);
    };

    const launch = (element: HTMLElement) => {
      const box = element.getBoundingClientRect();
      const layer = document.createElement("div");
      layer.className = "burst-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(layer);
      const plane = document.createElement("span");
      plane.className = "launch-plane";
      plane.innerHTML = PLANE_SVG;
      layer.appendChild(plane);
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      gsap
        .timeline({ onComplete: () => layer.remove() })
        .fromTo(plane, { x, y, xPercent: -50, yPercent: -50, rotation: 0, scale: 0.4 }, { scale: 1, duration: 0.25, ease: "back.out(3)" })
        .to(plane, { x: x + 80, y: y + 30, rotation: 18, duration: 0.35, ease: "sine.inOut" })
        .to(plane, {
          x: window.innerWidth + 200,
          y: -200,
          rotation: -32,
          scale: 1.6,
          duration: 1.1,
          ease: "power2.in",
        });
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const target = event.target as Element | null;
      if (target?.closest("input, textarea, select, [contenteditable], [data-no-burst]")) return;
      const launcher = target?.closest<HTMLElement>("[data-launch]");
      if (launcher) launch(launcher);
      burst(event.clientX, event.clientY);
    };
    window.addEventListener("pointerdown", onDown);

    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(startTimer);
      window.clearTimeout(scanTimer);
      mutations.disconnect();
      io.disconnect();
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onDown);
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      tilts.forEach((tilt) => tilt.off());
      magnets.forEach((off) => off());
      scrubs.forEach((off) => off());
    };
  }, []);

  return null;
}
