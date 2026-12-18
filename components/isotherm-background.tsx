"use client";

import { useEffect, useRef } from "react";
import { stillMotion } from "@/lib/motion";

const STEP = 22; // px: alan örnekleme aralığı
const LEVELS = 14;
const SPEED = 0.05;

function readRgb(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  const n = parseInt(value.replace("#", "").slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Koyu bantların arka planı: yavaşça kayan bir sıcaklık alanının eş-sıcaklık çizgileri. Soğuk çizgiler
 * camgöbeği, sıcak çizgiler akkor turuncusuna geçer. Tamamen dekoratiftir. `still` ile, hareket azaltma
 * tercihinde ya da duraklat düğmesiyle tek kare çizilir. Ekran dışındayken ya da sekme gizliyken durur.
 */
type Props = {
  className?: string;
  /** Hareketsiz tek kare: sayfa girişlerinde desen olarak */
  still?: boolean;
};

export default function IsothermBackground({ className = "", still = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const cold = readRgb("--color-cyan", "#00e5ff");
    const hot = readRgb("--color-accent", "#ff8a3d");
    const reduceMotion = stillMotion();
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (seconds: number) => {
      const t = seconds * SPEED;
      const cols = Math.ceil(width / STEP) + 1;
      const rows = Math.ceil(height / STEP) + 1;
      const field = new Float32Array(cols * rows);
      const spread = (Math.max(width, height) * 0.32) ** 2;
      const sources: [number, number, number][] = [
        [0.78 + 0.12 * Math.cos(t * 0.7), 0.45 + 0.3 * Math.sin(t * 1.3), 1],
        [0.95 + 0.1 * Math.sin(t * 0.9), 0.9 + 0.15 * Math.cos(t), 0.8],
        [0.3 + 0.25 * Math.sin(t * 0.5), 0.2 + 0.15 * Math.cos(t * 0.8), -0.7],
        [0.1 + 0.15 * Math.cos(t * 0.4), 0.85, -0.6],
      ];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * STEP;
          const y = r * STEP;
          let v = 0.15 * Math.sin(x * 0.005 + t * 2) * Math.cos(y * 0.006 - t);
          for (const [a, b, w] of sources) {
            const dx = x - a * width;
            const dy = y - b * height;
            v += w * Math.exp(-(dx * dx + dy * dy) / spread);
          }
          field[r * cols + c] = v;
        }
      }

      ctx.clearRect(0, 0, width, height);
      for (let l = 0; l < LEVELS; l++) {
        const level = -0.8 + l * (1.8 / LEVELS);
        const heat = l / (LEVELS - 1);
        ctx.beginPath();
        for (let r = 0; r < rows - 1; r++) {
          for (let c = 0; c < cols - 1; c++) {
            const x = c * STEP;
            const y = r * STEP;
            const a = field[r * cols + c];
            const b = field[r * cols + c + 1];
            const d = field[(r + 1) * cols + c];
            const e = field[(r + 1) * cols + c + 1];
            const points: [number, number][] = [];
            if ((a - level) * (b - level) < 0) points.push([x + (STEP * (level - a)) / (b - a), y]);
            if ((b - level) * (e - level) < 0) points.push([x + STEP, y + (STEP * (level - b)) / (e - b)]);
            if ((d - level) * (e - level) < 0) points.push([x + (STEP * (level - d)) / (e - d), y + STEP]);
            if ((a - level) * (d - level) < 0) points.push([x, y + (STEP * (level - a)) / (d - a)]);
            for (let k = 0; k + 1 < points.length; k += 2) {
              ctx.moveTo(points[k][0], points[k][1]);
              ctx.lineTo(points[k + 1][0], points[k + 1][1]);
            }
          }
        }
        const mix = heat;
        const rgb = cold.map((cv, i) => Math.round(cv + (hot[i] - cv) * mix)).join(" ");
        ctx.lineWidth = l % 5 === 0 ? 1.3 : 1;
        // Uçlar (soğuk camgöbeği, sıcak akkor) belirgin, ortadaki gri çizgiler silik
        const edge = Math.abs(heat - 0.5) * 2;
        const alpha = 0.1 + (heat > 0.5 ? 0.5 : 0.28) * edge;
        ctx.strokeStyle = `rgb(${rgb} / ${alpha.toFixed(3)})`;
        ctx.stroke();
      }
    };

    const loop = (time: number) => {
      draw((time - start) / 1000);
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (still || reduceMotion.matches) draw(20);
      else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (still || reduceMotion.matches) draw(20);
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    resize();
    resizeObserver.observe(canvas);
    intersection.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    reduceMotion.addEventListener("change", sync);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduceMotion.removeEventListener("change", sync);
    };
  }, [still]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block size-full ${className}`} />;
}
