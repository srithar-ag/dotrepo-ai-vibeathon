"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface Point3D {
  x: number;
  y: number;
  z: number;
  phase: number;
  isAccent: boolean;
}

function createFibonacciSphere(count: number): Point3D[] {
  const points: Point3D[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    points.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
      phase: (i * 0.618) % (Math.PI * 2),
      isAccent: i % 9 === 0,
    });
  }
  return points;
}

function createEdges(points: Point3D[], maxDist: number): Array<[number, number]> {
  const edges: Array<[number, number]> = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const dz = points[i].z - points[j].z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < maxDist) {
        edges.push([i, j]);
      }
    }
  }
  return edges;
}

export function NeuralSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const points = createFibonacciSphere(76);
    const edges = createEdges(points, 0.56);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let rotY = 0.4;
    const rotX = 0.25;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (width <= 0 || height <= 0) return;

      const isLight = themeRef.current === "light";
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.36;

      // Soft internal radial glow
      const glow = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.1,
        cx,
        cy,
        radius * 1.35
      );
      if (isLight) {
        glow.addColorStop(0, "rgba(116, 178, 0, 0.14)");
        glow.addColorStop(0.5, "rgba(124, 58, 237, 0.06)");
        glow.addColorStop(1, "rgba(247, 248, 250, 0)");
      } else {
        glow.addColorStop(0, "rgba(184, 255, 87, 0.13)");
        glow.addColorStop(0.5, "rgba(139, 92, 246, 0.06)");
        glow.addColorStop(1, "rgba(7, 8, 10, 0)");
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Subtle latitude orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = isLight
        ? "rgba(10, 12, 16, 0.09)"
        : "rgba(255, 255, 255, 0.07)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 0.34, -0.22 + pointerY * 0.08, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = isLight
        ? "rgba(74, 124, 0, 0.22)"
        : "rgba(184, 255, 87, 0.18)";
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.09, radius * 0.42, 0.38 - pointerX * 0.08, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      const cosY = Math.cos(rotY + pointerX * 0.42);
      const sinY = Math.sin(rotY + pointerX * 0.42);
      const cosX = Math.cos(rotX + pointerY * 0.32);
      const sinX = Math.sin(rotX + pointerY * 0.32);

      const projected = points.map((p) => {
        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        const ry = p.y * cosX - rz1 * sinX;
        const rz = p.y * sinX + rz1 * cosX;

        const perspective = 2.8 / (2.8 - rz * 0.85);
        return {
          sx: cx + rx * radius * perspective,
          sy: cy + ry * radius * perspective,
          z: rz,
          perspective,
          phase: p.phase,
          isAccent: p.isAccent,
        };
      });

      // Draw neural edges
      for (let i = 0; i < edges.length; i++) {
        const [aIdx, bIdx] = edges[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.04, (depth + 1.1) * 0.14);

        const isLimeEdge = a.isAccent || b.isAccent;
        if (isLimeEdge) {
          ctx.strokeStyle = isLight
            ? `rgba(74, 124, 0, ${(alpha * 1.6).toFixed(3)})`
            : `rgba(184, 255, 87, ${(alpha * 1.45).toFixed(3)})`;
        } else {
          ctx.strokeStyle = isLight
            ? `rgba(15, 23, 42, ${(alpha * 0.72).toFixed(3)})`
            : `rgba(229, 231, 235, ${(alpha * 0.65).toFixed(3)})`;
        }

        ctx.lineWidth = isLimeEdge ? 1 : 0.75;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Draw particles sorted back-to-front
      const order = projected
        .map((pt, idx) => ({ pt, idx }))
        .sort((a, b) => a.pt.z - b.pt.z);

      for (const { pt } of order) {
        const norm = (pt.z + 1) * 0.5; // 0 (back) -> 1 (front)
        const pulse = 0.8 + 0.2 * Math.sin(time * 2.2 + pt.phase);
        const size = (pt.isAccent ? 2.8 : 1.7) * (0.65 + norm * 0.6) * pulse;

        if (pt.isAccent) {
          // Soft halo around accent nodes
          ctx.fillStyle = isLight
            ? `rgba(104, 168, 0, ${(0.14 + norm * 0.22).toFixed(3)})`
            : `rgba(184, 255, 87, ${(0.16 + norm * 0.24).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, size * 2.6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isLight
            ? `rgba(68, 118, 0, ${(0.55 + norm * 0.45).toFixed(3)})`
            : `rgba(184, 255, 87, ${(0.55 + norm * 0.45).toFixed(3)})`;
        } else {
          ctx.fillStyle = isLight
            ? `rgba(17, 24, 39, ${(0.18 + norm * 0.5).toFixed(3)})`
            : `rgba(245, 245, 247, ${(0.15 + norm * 0.62).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible) return;
      time += 0.016;
      rotY += 0.0028;
      pointerX += (targetPointerX - pointerX) * 0.06;
      pointerY += (targetPointerY - pointerY) * 0.06;
      drawFrame();
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointerX = Math.max(-1, Math.min(1, nx));
      targetPointerY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    resize();
    drawFrame();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame();
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const nowVisible = entries[0]?.isIntersecting ?? true;
        if (nowVisible && !isVisible) {
          isVisible = true;
          if (!prefersReducedMotion) {
            rafId = window.requestAnimationFrame(tick);
          }
        } else if (!nowVisible) {
          isVisible = false;
          if (rafId) window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(canvas);

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="relative flex aspect-square w-full max-w-[460px] items-center justify-center">
      {/* Subtle architectural frame corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full border border-[var(--border-subtle)]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l border-t border-[var(--accent-border)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r border-t border-[var(--accent-border)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b border-l border-[var(--accent-border)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b border-r border-[var(--accent-border)]"
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="h-full w-full cursor-crosshair"
      />
    </div>
  );
}
