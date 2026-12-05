"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Particle = {
  x: number;
  y: number;
  z: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  tone: number;
};

export function AmbientCanvas({
  className,
  density = 30,
}: {
  className?: string;
  density?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let frame = 0;
    let last = performance.now();
    let pointerX = 0;
    let pointerY = 0;
    let scroll = 0;

    const particles: Particle[] = Array.from({ length: density }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 0.9,
      radius: 0.7 + Math.random() * 2.6,
      speed: 0.004 + Math.random() * 0.012,
      drift: 0.3 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      tone: Math.random(),
    }));

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
    };

    const onScroll = () => {
      scroll = window.scrollY;
    };

    const draw = (time: number) => {
      const delta = Math.min(32, time - last);
      last = time;
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (!reduce) {
          particle.y -= (particle.speed * delta) / 16;
          if (particle.y < -0.05) {
            particle.y = 1.05;
            particle.x = Math.random();
          }
        }

        const sway =
          Math.sin(time * 0.00025 * particle.drift + particle.phase) * 0.012;
        const px =
          (particle.x + sway + pointerX * particle.z * 0.035) * width;
        const py =
          (particle.y +
            pointerY * particle.z * 0.028 +
            scroll * 0.00004 * particle.z) *
          height;

        const radius = particle.radius * particle.z;
        const alpha = (0.08 + particle.z * 0.22) * (reduce ? 0.7 : 1);

        context.beginPath();
        if (particle.tone > 0.55) {
          context.fillStyle = `rgba(201, 139, 139, ${alpha})`;
          context.ellipse(
            px,
            py,
            radius * 1.6,
            radius * 0.75,
            Math.sin(time * 0.0004 + particle.phase) * 0.8,
            0,
            Math.PI * 2,
          );
        } else {
          context.fillStyle = `rgba(243, 231, 211, ${alpha})`;
          context.arc(px, py, radius, 0, Math.PI * 2);
        }
        context.fill();
      }

      if (!reduce) frame = requestAnimationFrame(draw);
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("pointer-events-none h-full w-full", className)}
      aria-hidden="true"
    />
  );
}
