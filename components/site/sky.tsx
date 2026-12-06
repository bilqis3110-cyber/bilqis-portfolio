"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { onReady } from "@/lib/motion";

/* ────────────────────────────────────────────────────────────────────
   The living sky behind every public page.

   • Space: clouds live in 3D. Scrolling moves the camera forward, so they
     rush out of the distance and past the edges of the screen.
   • Time: scroll progress is also the time of day — dawn at the top of
     the page, noon, golden hour, sunset, then a starry night at the end.
   • A paper plane flies with the reader and leaves a contrail that stays
     put in the page (world space), so the flight path scrolls away
     behind it.
   ──────────────────────────────────────────────────────────────────── */

type RGB = [number, number, number];

const hex = (value: string): RGB => {
  const n = parseInt(value.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const SKY: Array<[number, RGB, RGB, RGB]> = [
  [0.0, hex("#7fa6e8"), hex("#f4c3c7"), hex("#ffe2c4")], // dawn
  [0.16, hex("#5a9af2"), hex("#a9d0ff"), hex("#e8f3ff")], // morning
  [0.38, hex("#3f86f4"), hex("#8fc3ff"), hex("#d9edff")], // noon
  [0.56, hex("#577fd8"), hex("#f1bb8f"), hex("#ffd79c")], // golden hour
  [0.7, hex("#36408c"), hex("#dc6a7d"), hex("#ff9e5e")], // sunset
  [0.84, hex("#121a48"), hex("#3b2f71"), hex("#7c4c80")], // dusk
  [1.0, hex("#050a20"), hex("#0b1536"), hex("#18244f")], // night
];

const TINT: Array<[number, RGB, number]> = [
  [0.0, hex("#ffd2cc"), 0.32],
  [0.16, hex("#ffffff"), 0],
  [0.38, hex("#ffffff"), 0],
  [0.56, hex("#ffd5a3"), 0.32],
  [0.7, hex("#ff9584"), 0.5],
  [0.84, hex("#6b5aa0"), 0.62],
  [1.0, hex("#26325f"), 0.74],
];

/** Which slice of the day each page lives in. Home flies the whole day. */
function rangeFor(pathname: string): [number, number] {
  if (pathname === "/") return [0, 1];
  if (pathname.startsWith("/tentang")) return [0.02, 0.4];
  if (pathname.startsWith("/karya")) return [0.12, 0.46];
  if (pathname.startsWith("/galeri")) return [0.2, 0.52];
  if (pathname.startsWith("/kontak")) return [0.08, 0.44];
  return [0.1, 0.4];
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixRGB = (a: RGB, b: RGB, t: number): RGB => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
  mix(a[2], b[2], t),
];
const css = (c: RGB, alpha = 1) =>
  `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${alpha})`;
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

function sample<T extends [number, ...unknown[]]>(keys: T[], p: number) {
  for (let i = 0; i < keys.length - 1; i += 1) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p <= b[0]) {
      const t = smooth(0, 1, (p - a[0]) / (b[0] - a[0]));
      return { a, b, t };
    }
  }
  const last = keys[keys.length - 1];
  return { a: last, b: last, t: 0 };
}

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Paint one fluffy cumulus sprite from soft overlapping puffs. */
function makeCloud(seed: number) {
  const random = rng(seed * 7919 + 13);
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 288;
  const g = canvas.getContext("2d")!;
  const puffs = 16 + Math.floor(random() * 8);
  for (let i = 0; i < puffs; i += 1) {
    const cx = 70 + random() * 372;
    const lift = 1 - Math.abs(cx - 256) / 256;
    const cy = 205 - random() * 95 * lift;
    const r = 34 + random() * 62 * (0.6 + lift * 0.6);
    const gradient = g.createRadialGradient(cx, cy - r * 0.2, 0, cx, cy, r);
    gradient.addColorStop(0, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.55, "rgba(255,255,255,0.75)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gradient;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
  }
  // Shade the underside.
  g.globalCompositeOperation = "source-atop";
  const shade = g.createLinearGradient(0, 110, 0, 288);
  shade.addColorStop(0, "rgba(160,180,220,0)");
  shade.addColorStop(1, "rgba(120,142,196,0.55)");
  g.fillStyle = shade;
  g.fillRect(0, 0, 512, 288);
  return canvas;
}

type Cloud = { x: number; y: number; z: number; sprite: number; size: number };

export function Sky() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const altRef = useRef<HTMLSpanElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const rangeRef = useRef<[number, number]>(rangeFor(pathname));
  const trailRef = useRef<Array<{ x: number; y: number }>>([]);

  useEffect(() => {
    rangeRef.current = rangeFor(pathname);
    // A new page is a new leg of the flight: start a fresh contrail.
    trailRef.current.length = 0;
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const plane = planeRef.current;
    if (!canvas || !plane) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    const sprites = [1, 2, 3, 4].map(makeCloud);
    const random = rng(42);
    const DEPTH = 11;
    const NEAR = 0.55;
    const clouds: Cloud[] = Array.from({ length: small ? 18 : 32 }, () => {
      const side = random() < 0.5 ? -1 : 1;
      return {
        // Keep the centre lane clear so text stays readable.
        x: side * (0.38 + random() * 1.5),
        y: -0.35 + random() * 1.25,
        z: random() * DEPTH,
        sprite: Math.floor(random() * sprites.length),
        size: 0.8 + random() * 0.9,
      };
    });
    const stars = Array.from({ length: small ? 90 : 170 }, () => ({
      x: random(),
      y: random() * 0.85,
      r: 0.4 + random() * 1.2,
      tw: random() * Math.PI * 2,
    }));

    /* Plane state */
    const trail = trailRef.current;
    let px = -0.15;
    let py = 0.32;
    let angle = 0;
    let introStart = -1;
    const cancelReady = onReady(() => {
      introStart = performance.now();
    });

    let progress = 0;
    let smoothP = -1;
    let lastScroll = window.scrollY;
    let velocity = 0;
    let lastAlt = "";
    let lastClock = "";
    let lastPhase = "";
    let frame = 0;
    let running = true;

    const render = (now: number) => {
      if (!running) return;
      const scrollY = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - H);
      const raw = Math.min(1, Math.max(0, scrollY / max));
      const [r0, r1] = rangeRef.current;
      progress = mix(r0, r1, raw);
      smoothP = smoothP < 0 ? progress : smoothP + (progress - smoothP) * 0.08;
      const p = smoothP;
      velocity += (scrollY - lastScroll - velocity) * 0.2;
      lastScroll = scrollY;
      const t = now / 1000;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, W, H);

      /* ── Clouds (3D fly-through) ─────────────────────────────── */
      const camZ = scrollY * (small ? 0.0042 : 0.0034) + (reduce ? 0 : t * 0.06);
      const F = Math.max(W, H) * 0.62;
      const horizon = H * 0.4;
      const visible = clouds
        .map((cloud) => {
          const z = NEAR + ((((cloud.z - camZ) % DEPTH) + DEPTH) % DEPTH);
          return { cloud, z };
        })
        .sort((a, b) => b.z - a.z);

      for (const { cloud, z } of visible) {
        const scale = F / z;
        const w = cloud.size * 0.9 * scale;
        const h = w * 0.5625;
        const sx = W / 2 + cloud.x * scale * 0.55;
        const sy = horizon + cloud.y * scale * 0.42;
        if (sx + w / 2 < -50 || sx - w / 2 > W + 50 || sy - h > H + 50) continue;
        const alpha =
          smooth(DEPTH + NEAR, DEPTH * 0.62, z) * smooth(NEAR, NEAR + 1.1, z) * 0.92;
        if (alpha < 0.01) continue;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites[cloud.sprite], sx - w / 2, sy - h / 2, w, h);
      }

      /* Tint clouds for the hour. */
      const tint = sample(TINT, p);
      const tintColor = mixRGB(tint.a[1], tint.b[1], tint.t);
      const tintStrength = mix(tint.a[2], tint.b[2], tint.t);
      if (tintStrength > 0.01) {
        ctx.globalCompositeOperation = "source-atop";
        ctx.globalAlpha = tintStrength;
        ctx.fillStyle = css(tintColor);
        ctx.fillRect(0, 0, W, H);
      }

      /* ── Behind the clouds: sun / moon, stars, sky ───────────── */
      ctx.globalCompositeOperation = "destination-over";
      ctx.globalAlpha = 1;

      // Sun travels an arc and sinks toward the horizon by sunset.
      const sunP = Math.min(1, p / 0.76);
      const sunX = W * (0.18 + 0.64 * sunP);
      const sunY = H * (0.62 - Math.sin(sunP * Math.PI) * 0.46 + smooth(0.55, 1, sunP) * 0.28);
      const sunAlpha = 1 - smooth(0.7, 0.8, p);
      if (sunAlpha > 0.01) {
        const warm = smooth(0.45, 0.72, p);
        const core: RGB = mixRGB(hex("#fff6d8"), hex("#ffb066"), warm);
        const radius = Math.min(W, H) * (0.06 + warm * 0.04);
        const glow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, radius * 6);
        glow.addColorStop(0, css(core, 0.95 * sunAlpha));
        glow.addColorStop(0.16, css(core, 0.85 * sunAlpha));
        glow.addColorStop(0.22, css(core, 0.35 * sunAlpha));
        glow.addColorStop(1, css(core, 0));
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);
      }

      // Moon and stars after dusk.
      const night = smooth(0.74, 0.95, p);
      if (night > 0.01) {
        const mx = W * 0.78;
        const my = H * 0.2;
        const mr = Math.min(W, H) * 0.045;
        const halo = ctx.createRadialGradient(mx, my, mr * 0.9, mx, my, mr * 5);
        halo.addColorStop(0, `rgba(220,230,255,${0.35 * night})`);
        halo.addColorStop(1, "rgba(220,230,255,0)");
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = `rgba(246,244,232,${night})`;
        ctx.beginPath();
        ctx.arc(mx, my, mr, 0, Math.PI * 2);
        ctx.fill();

        for (const star of stars) {
          const twinkle = reduce ? 1 : 0.55 + 0.45 * Math.sin(t * 2 + star.tw);
          ctx.fillStyle = `rgba(255,255,255,${night * twinkle})`;
          ctx.beginPath();
          ctx.arc(star.x * W, star.y * H, star.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // The sky itself.
      const sky = sample(SKY, p);
      const top = mixRGB(sky.a[1], sky.b[1], sky.t);
      const mid = mixRGB(sky.a[2], sky.b[2], sky.t);
      const bottom = mixRGB(sky.a[3], sky.b[3], sky.t);
      const gradient = ctx.createLinearGradient(0, 0, 0, H);
      gradient.addColorStop(0, css(top));
      gradient.addColorStop(0.62, css(mid));
      gradient.addColorStop(1, css(bottom));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      /* ── Paper plane + contrail ──────────────────────────────── */
      ctx.globalCompositeOperation = "source-over";
      if (!reduce) {
        const TAU = Math.PI * 2;
        const tx = 0.5 + 0.34 * Math.sin(raw * TAU * 2.1 + 0.4) + 0.02 * Math.sin(t * 0.9);
        const ty =
          0.26 + 0.1 * Math.sin(raw * TAU * 3.3 + 1.2) + 0.015 * Math.sin(t * 1.7);
        const intro = introStart < 0 ? 0 : Math.min(1, (now - introStart) / 2400);
        const ease = 1 - Math.pow(1 - intro, 3);
        const targetX = mix(-0.15, tx, ease);
        const targetY = mix(0.5, ty, ease);
        const nx = px + (targetX - px) * 0.06;
        const ny = py + (targetY - py) * 0.06;
        const dx = (nx - px) * W;
        const dy = (ny - py) * H - velocity * 0.15;
        px = nx;
        py = ny;
        if (Math.hypot(dx, dy) > 0.15) {
          const target = Math.atan2(dy, dx);
          let delta = target - angle;
          delta = Math.atan2(Math.sin(delta), Math.cos(delta));
          angle += delta * 0.12;
        }

        const worldX = px * W;
        const worldY = py * H + scrollY;
        const last = trail[trail.length - 1];
        if (!last || Math.hypot(last.x - worldX, last.y - worldY) > 6) {
          trail.push({ x: worldX, y: worldY });
          if (trail.length > 140) trail.shift();
        }

        if (trail.length > 2 && intro > 0) {
          ctx.lineCap = "round";
          ctx.setLineDash([2, 9]);
          ctx.lineWidth = 2.4;
          for (let i = 1; i < trail.length; i += 1) {
            const a = trail[i - 1];
            const b = trail[i];
            const alpha = (i / trail.length) * 0.85;
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y - scrollY);
            ctx.lineTo(b.x, b.y - scrollY);
            ctx.stroke();
          }
          ctx.setLineDash([]);
        }

        const flip = Math.cos(angle) < 0;
        plane.style.transform = `translate3d(${worldX}px, ${py * H}px, 0) translate(-50%, -50%) rotate(${angle}rad) scaleY(${flip ? -1 : 1})`;
        plane.style.opacity = intro > 0 ? "1" : "0";
      }

      /* ── HUD ─────────────────────────────────────────────────── */
      const altitude = Math.round((p * 36000) / 100) * 100;
      const alt = altitude.toLocaleString("id-ID");
      if (alt !== lastAlt && altRef.current) {
        altRef.current.textContent = alt;
        lastAlt = alt;
      }
      const minutes = Math.round(mix(5 * 60 + 30, 21 * 60 + 40, p));
      const clock = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
      if (clock !== lastClock && clockRef.current) {
        clockRef.current.textContent = clock;
        lastClock = clock;
      }
      const phase =
        p < 0.1 ? "Fajar" : p < 0.45 ? "Siang" : p < 0.62 ? "Sore" : p < 0.78 ? "Senja" : "Malam";
      if (phase !== lastPhase && phaseRef.current) {
        phaseRef.current.textContent = phase;
        lastPhase = phase;
        document.documentElement.dataset.sky = phase.toLowerCase();
      }

      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!running) {
        running = true;
        frame = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelReady();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full"
        aria-hidden="true"
      />

      {/* Paper plane, folded from notebook paper */}
      <div
        ref={planeRef}
        className="pointer-events-none fixed left-0 top-0 z-[45] w-[clamp(3.2rem,5vw,4.8rem)] opacity-0 motion-reduce:hidden"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 70" className="w-full drop-shadow-[0_10px_12px_rgba(15,27,61,0.35)]">
          <path d="M118 30 L4 4 L40 36 Z" fill="#ffffff" />
          <path d="M118 30 L40 36 L30 66 Z" fill="#dfe8fb" />
          <path d="M118 30 L40 36 L4 4" fill="none" stroke="#9fb6e6" strokeWidth="1" />
          <path d="M40 36 L52 48" stroke="#ff6b4a" strokeWidth="1.4" />
          <path d="M14 9 L100 28" stroke="#b9ccf2" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Flight instruments */}
      <div
        className="pointer-events-none fixed bottom-4 left-4 z-[44] hidden items-center gap-3 rounded-full bg-night/80 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.04em] text-bone/85 backdrop-blur-md md:flex"
        aria-hidden="true"
      >
        <span className="text-acid">✈ BK-2026</span>
        <span className="h-3 w-px bg-bone/25" />
        <span>
          ALT <span ref={altRef} className="tabular-nums text-bone">0</span> FT
        </span>
        <span className="h-3 w-px bg-bone/25" />
        <span ref={clockRef} className="tabular-nums text-bone">
          05:30
        </span>
        <span ref={phaseRef} className="text-acid">
          Fajar
        </span>
      </div>
    </>
  );
}
