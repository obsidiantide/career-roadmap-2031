"use client";

import { useEffect, useRef } from "react";

const POINTS = 1100;
const SIZE = 640;

/** Вращающаяся точечная сфера: равномерная сетка точек по спирали Фибоначчи. */
export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.scale(dpr, dpr);

    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = Array.from({ length: POINTS }, (_, i) => {
      const y = 1 - (i / (POINTS - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      return { x: Math.cos(golden * i) * r, y, z: Math.sin(golden * i) * r };
    });

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const radius = SIZE * 0.42;
    let angle = 0.6;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      for (const p of pts) {
        const x = p.x * cos + p.z * sin;
        const z = -p.x * sin + p.z * cos;
        const depth = (z + 1) / 2;
        ctx.fillStyle = `rgba(196,208,232,${0.06 + 0.62 * depth ** 1.6})`;
        ctx.beginPath();
        ctx.arc(SIZE / 2 + x * radius, SIZE / 2 + p.y * radius, 0.6 + 1.2 * depth, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still) {
        angle += 0.0025;
        frame = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(640px,150vw)] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(circle,black_42%,transparent_70%)]"
    />
  );
}
