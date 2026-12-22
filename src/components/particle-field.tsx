"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  r: number;
  shade: number;
};

function helixTargets(count: number, width: number, height: number) {
  const points: { x: number; y: number; shade: number }[] = [];
  const cx = width * 0.5;
  const cy = height * 0.52;
  const span = Math.min(width, height) * 0.42;
  for (let i = 0; i < count; i += 1) {
    const t = i / Math.max(count - 1, 1);
    const strand = i % 2;
    const angle = t * Math.PI * 5.2 + strand * Math.PI;
    const x = cx + Math.cos(angle) * span * 0.72;
    const y = cy + (t - 0.5) * span * 2.05;
    const depth = (Math.sin(angle) + 1) / 2;
    points.push({ x, y, shade: depth });
  }
  const rungs = Math.floor(count * 0.18);
  for (let i = 0; i < rungs; i += 1) {
    const t = (i + 0.5) / rungs;
    const angle = t * Math.PI * 5.2;
    const y = cy + (t - 0.5) * span * 2.05;
    const left = cx + Math.cos(angle) * span * 0.72;
    const right = cx + Math.cos(angle + Math.PI) * span * 0.72;
    const mix = (i % 5) / 4;
    points.push({
      x: left + (right - left) * mix,
      y,
      shade: 0.35,
    });
  }
  return points;
}

function scatterTargets(count: number, width: number, height: number) {
  return Array.from({ length: count }, (_, index) => ({
    x: ((index * 97) % 1000) / 1000 * width,
    y: ((index * 53) % 1000) / 1000 * height,
    shade: (index % 7) / 7,
  }));
}

export function ParticleField({
  variant = "helix",
  className = "",
}: {
  variant?: "helix" | "ambient";
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];
    let frame = 0;
    let width = 0;
    let height = 0;
    let running = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (nextWidth === width && nextHeight === height && canvas.width === Math.floor(nextWidth * ratio)) {
        return;
      }
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count =
        variant === "helix"
          ? window.innerWidth < 700
            ? 280
            : 640
          : window.innerWidth < 700
            ? 48
            : 90;
      const targets =
        variant === "helix"
          ? helixTargets(count, width, height)
          : scatterTargets(count, width, height);
      particles = targets.map((target, index) => ({
        x: target.x,
        y: target.y,
        ox: target.x,
        oy: target.y,
        vx: 0,
        vy: 0,
        r: variant === "helix" ? 1.45 + (index % 3) * 0.4 : 1.4 + (index % 3) * 0.5,
        shade: target.shade,
      }));
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const draw = () => {
      if (!running) return;
      context.clearRect(0, 0, width, height);
      const radius = variant === "helix" ? 120 : 160;
      for (const particle of particles) {
        if (!reduced && pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < radius) {
            const force = (1 - dist / radius) * (variant === "helix" ? 7.5 : 4.2);
            particle.vx += (dx / dist) * force;
            particle.vy += (dy / dist) * force;
          }
        }
        if (!reduced) {
          particle.vx += (particle.ox - particle.x) * 0.045;
          particle.vy += (particle.oy - particle.y) * 0.045;
          particle.vx *= 0.82;
          particle.vy *= 0.82;
          particle.x += particle.vx;
          particle.y += particle.vy;
        }
        const alpha = variant === "ambient" ? 0.22 + particle.shade * 0.28 : 0.28 + particle.shade * 0.62;
        context.beginPath();
        context.fillStyle =
          variant === "ambient"
            ? `rgba(232, 246, 234, ${alpha})`
            : `rgba(18, 92, 36, ${alpha})`;
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fill();
      }
      if (!reduced) frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw();
    });
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [variant]);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
