"use client";

import { useEffect, useRef } from "react";
import { stillMotion } from "@/lib/motion";

/**
 * Hero arka planı: perlit oluşumu. Koloni (tane) sınırları baştan görünür, ekranın ortasındaki birkaç kolonide
 * ferrit/sementit lamelleri hemen büyümeye başlar, ötekiler sırayla gelir. Büyüme cephesi vurgu rengindedir.
 * Hepsi dolunca lameller kısa sürede söner ve yeni açılarla yeniden oluşur. Bütün desen çok yavaş döner.
 *
 * Tamamen dekoratiftir (aria-hidden). Hareket azaltma tercihinde ya da duraklat düğmesiyle dolu hâli tek kare
 * çizilir, ekran dışındayken ya da sekme gizliyken animasyon durur.
 */

type Point = [number, number];
type Colony = {
  seed: Point;
  angle: number;
  spacing: number;
  start: number;
  poly: Point[];
  reach: number;
  from: number;
  to: number;
};

const GROW = 25; // s: bir tanenin dolma süresi
const STAGGER = 30; // s: son tanenin başlama zamanı
const FIRST = 3; // açılışta hemen büyümeye başlayan tane sayısı
const HOLD = 1;
const FADE = 2.5;
const CYCLE = STAGGER + GROW + HOLD + FADE;
const SPIN = (2 * Math.PI) / 600; // rad/s: on dakikada bir tur

// Voronoi hücresi: dikdörtgen, öteki tohumlara olan orta dikmelerle kırpılır
function voronoiCell(seeds: Point[], index: number, size: number): Point[] {
  const [px, py] = seeds[index];
  let poly: Point[] = [
    [0, 0],
    [size, 0],
    [size, size],
    [0, size],
  ];
  seeds.forEach(([qx, qy], j) => {
    if (j === index || poly.length === 0) return;
    const nx = qx - px;
    const ny = qy - py;
    const c = (nx * (px + qx)) / 2 + (ny * (py + qy)) / 2;
    const side = ([x, y]: Point) => nx * x + ny * y - c;
    const next: Point[] = [];
    poly.forEach((a, k) => {
      const b = poly[(k + 1) % poly.length];
      const sa = side(a);
      const sb = side(b);
      if (sa <= 0) next.push(a);
      if (sa * sb < 0) {
        const t = sa / (sa - sb);
        next.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    });
    poly = next;
  });
  return poly;
}

function readRgb(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  const n = parseInt(value.replace("#", "").slice(0, 6), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

const shuffle = <T,>(list: T[]) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export default function HeroPearlite({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const steel = readRgb("--color-steel-light", "#a7aeb8");
    const accent = readRgb("--color-accent", "#d4623f");
    const reduceMotion = stillMotion();
    const color = (rgb: string, alpha: number) => `rgb(${rgb} / ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;

    let width = 0;
    let height = 0;
    let side = 0; // dönen desen ekranı her açıda kaplasın diye köşegenden büyük bir kare
    let frame = 0;
    let visible = true;
    let cycle = -1;
    let seeds: Point[] = [];
    let colonies: Colony[] = [];
    const start = performance.now();

    const reseed = () => {
      const inView = (i: number) =>
        Math.abs(seeds[i][0] - side / 2) < width * 0.42 && Math.abs(seeds[i][1] - side / 2) < height * 0.42;
      const order = shuffle(colonies.map((_, i) => i)).sort((a, b) => Number(inView(b)) - Number(inView(a)));
      const rest = Math.max(1, colonies.length - FIRST);
      order.forEach((index, rank) => {
        const colony = colonies[index];
        colony.angle = Math.random() * Math.PI;
        colony.spacing = 6 + Math.random() * 3.5;
        colony.start = rank < FIRST ? 0 : ((rank - FIRST + 1) / rest) * STAGGER;
        // Cephe, koloninin kendi doğrultusundaki ilk kenardan son kenara gider: hemen görünür
        const cos = Math.cos(-colony.angle);
        const sin = Math.sin(-colony.angle);
        const xs = colony.poly.map(([x, y]) => (x - colony.seed[0]) * cos - (y - colony.seed[1]) * sin);
        colony.from = Math.min(...xs);
        colony.to = Math.max(...xs);
      });
    };

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const oldSide = side;
      width = rect.width;
      height = rect.height;
      side = Math.hypot(width, height) + 40;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const fresh = seeds.length === 0;
      if (fresh) {
        const count = Math.max(10, Math.round((side * side) / 55000));
        seeds = Array.from({ length: count }, () => [Math.random() * side, Math.random() * side]);
        colonies = seeds.map((seed) => ({ seed, angle: 0, spacing: 7, start: 0, poly: [], reach: 0, from: 0, to: 0 }));
      } else if (oldSide) {
        // Boyut değişince tohumlar orantılı taşınır: desen yerinde kalır
        seeds = seeds.map(([x, y]) => [(x / oldSide) * side, (y / oldSide) * side]);
      }
      colonies.forEach((colony, i) => {
        colony.seed = seeds[i];
        colony.poly = voronoiCell(seeds, i, side);
        colony.reach = Math.max(...colony.poly.map(([x, y]) => Math.hypot(x - seeds[i][0], y - seeds[i][1])), 1);
      });
      if (fresh) reseed();
      else {
        // Kenar uçlarını yeni geometriye göre güncelle, açılar ve sıra aynı kalsın
        colonies.forEach((colony) => {
          const cos = Math.cos(-colony.angle);
          const sin = Math.sin(-colony.angle);
          const xs = colony.poly.map(([x, y]) => (x - colony.seed[0]) * cos - (y - colony.seed[1]) * sin);
          colony.from = Math.min(...xs);
          colony.to = Math.max(...xs);
        });
      }
    };

    const draw = (seconds: number, still = false) => {
      const round = Math.floor(seconds / CYCLE);
      if (cycle !== -1 && round !== cycle) reseed();
      cycle = round;
      const t = still ? STAGGER + GROW : seconds % CYCLE;
      const fade = t > CYCLE - FADE ? 1 - (t - (CYCLE - FADE)) / FADE : 1;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(still ? 0 : seconds * SPIN);
      ctx.translate(-side / 2, -side / 2);

      for (const colony of colonies) {
        const raw = Math.min(1, Math.max(0, (t - colony.start) / GROW));
        if (raw <= 0 || colony.poly.length < 3) continue;
        const eased = 1 - (1 - raw) ** 3;
        const r = colony.reach;
        const front = colony.from + eased * (colony.to - colony.from);

        ctx.save();
        ctx.beginPath();
        colony.poly.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.clip();
        ctx.translate(colony.seed[0], colony.seed[1]);
        ctx.rotate(colony.angle);

        ctx.beginPath();
        for (let y = -r; y <= r; y += colony.spacing) {
          ctx.moveTo(colony.from, y);
          ctx.lineTo(front, y);
        }
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = color(steel, 0.32 * fade);
        ctx.stroke();

        if (raw < 1) {
          ctx.beginPath();
          ctx.moveTo(front, -r);
          ctx.lineTo(front, r);
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = color(accent, 0.75 * fade);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.beginPath();
      for (const { poly } of colonies) {
        poly.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
      }
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = color(steel, 0.34);
      ctx.stroke();
      ctx.restore();
    };

    const loop = (time: number) => {
      draw((time - start) / 1000);
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches) draw(0, true);
      else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(() => {
      layout();
      if (reduceMotion.matches) draw(0, true);
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    layout();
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
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block size-full ${className}`} />;
}
