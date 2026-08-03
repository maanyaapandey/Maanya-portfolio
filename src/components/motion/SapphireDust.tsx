"use client";

import { useEffect, useRef } from "react";

/**
 * Sapphire dust — a lightweight canvas particle system evoking refracted
 * light through polished sapphire: sparse, tiny, translucent blue-white
 * motes drifting slowly with depth-based parallax. Individual particles
 * occasionally catch a brief specular highlight, then fade back.
 *
 * Design constraints:
 * - Architectural dust in light, not glitter: low density, low opacity, calm.
 * - Performance: single canvas, ~26 particles, DPR capped at 1.5, rAF paused
 *   when the canvas is off-screen or the tab is hidden.
 * - Disabled entirely on mobile (<768px) and under prefers-reduced-motion.
 *
 * Parent must be `relative overflow-hidden`.
 */

type Particle = {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  depth: number; // 0..1 — drives parallax factor, speed, and size feel
  vx: number;
  vy: number;
  sparkleAt: number; // timestamp (s) when next specular highlight begins
  sparkleDur: number;
};

const COUNT = 26;

export default function SapphireDust() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    if (reduced || mobile) return; // effect disabled — background stays clean

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const now = () => performance.now() / 1000;

    const spawn = (t: number): Particle => {
      const depth = 0.3 + Math.random() * 0.7;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + depth * 1.5,
        baseAlpha: 0.03 + depth * 0.07,
        depth,
        vx: (Math.random() - 0.5) * 4 * depth, // px/s — barely moving
        vy: -(2 + Math.random() * 5) * depth, // slow upward drift
        sparkleAt: t + 4 + Math.random() * 22,
        sparkleDur: 0.9 + Math.random() * 0.9,
      };
    };

    let particles: Particle[] = [];
    const seed = () => {
      const t = now();
      particles = Array.from({ length: COUNT }, () => spawn(t));
    };
    seed();

    let raf = 0;
    let running = true;
    let last = now();

    const draw = () => {
      if (!running) return;
      const t = now();
      const dt = Math.min(t - last, 0.05);
      last = t;

      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;

      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Wrap softly at edges
        if (p.y < -6) p.y = h + 6;
        if (p.x < -6) p.x = w + 6;
        if (p.x > w + 6) p.x = -6;

        // Depth-based parallax against page scroll
        const py = p.y - scroll * 0.06 * p.depth;
        const yy = ((py % (h + 12)) + h + 12) % (h + 12) - 6;

        // Specular highlight envelope — brief, smooth, then rescheduled
        let spec = 0;
        const st = t - p.sparkleAt;
        if (st >= 0) {
          if (st < p.sparkleDur) {
            spec = Math.sin((st / p.sparkleDur) * Math.PI); // 0 → 1 → 0
          } else {
            p.sparkleAt = t + 6 + Math.random() * 24;
            p.sparkleDur = 0.9 + Math.random() * 0.9;
          }
        }

        const alpha = p.baseAlpha + spec * 0.22;
        const radius = p.r + spec * 0.9;

        // Blue-white mote: white core refracting toward sapphire at the rim
        const g = ctx.createRadialGradient(p.x, yy, 0, p.x, yy, radius * 3);
        g.addColorStop(0, `rgba(235, 242, 255, ${alpha})`);
        g.addColorStop(0.45, `rgba(150, 180, 255, ${alpha * 0.5})`);
        g.addColorStop(1, "rgba(120, 155, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, yy, radius * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = now();
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    raf = requestAnimationFrame(draw);

    // Pause when off-screen
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    io.observe(canvas);

    // Pause when tab hidden
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onResize = () => {
      resize();
      seed();
    };
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}
