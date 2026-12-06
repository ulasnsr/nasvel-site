"use client";

import { useEffect, useRef } from "react";

/**
 * Ana sayfa giriş grafiği: dağlanmış çeliğin optik mikroskop görüntüsü gibi tane yapısı.
 *
 * Taneler ağırlıklı Voronoi (power diagram) ile hesaplanır. Her tanenin bir büyüme hızı vardır:
 * büyüyenler komşularını yutar, küçülenler kaybolur (tane büyümesi). Tane sayısı azaldıkça tane
 * sınırlarındaki noktalarda yeni çekirdekler oluşur ve kısa süre turuncu görünür (yeniden kristalleşme).
 * Sağ altta 50 µm ölçek çubuğu vardır.
 *
 * Görüntü düşük çözünürlüklü bir ızgarada hesaplanır ve yumuşatılarak büyütülür; tane sınırları
 * mikroskop görüntüsündeki gibi hafif bulanık görünür. Tamamen dekoratiftir (aria-hidden).
 * Hareket azaltma tercihinde tek kare çizilir, ekran dışındayken ya da sekme gizliyken durur.
 */

type Grain = {
  x: number; // ızgara birimi
  y: number;
  w: number; // ağırlık (power diagram)
  rate: number; // ağırlık değişim hızı
  tone: number; // 0–1: dağlama sonrası tane tonu (kristal yönelimine bağlı parlaklık farkı)
  born: number; // oluşma zamanı (s); yeni çekirdekler kısa süre turuncu görünür
};

const CELL = 1.8; // ekranda bir ızgara hücresinin piksel boyu
const TARGET_GRAINS = 58;
const NEW_GRAIN_GLOW = 6; // s
const UPDATE_EVERY = 1000 / 10; // yavaş hareket: saniyede 10 güncelleme yeter

function readVar(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function rgb(hex: string) {
  let digits = hex.replace("#", "");
  if (digits.length === 3) digits = [...digits].map((d) => d + d).join("");
  const n = parseInt(digits.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
}

export default function HeroMicrostructure({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const paper = rgb(readVar("--color-paper", "#f6f3ee"));
    const accent = rgb(readVar("--color-accent", "#e8731c"));
    const stage = rgb(readVar("--color-stage", "#181a1f"));
    const mono = readVar("--font-mono", "ui-monospace, monospace");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const field = document.createElement("canvas");
    const fieldCtx = field.getContext("2d");
    if (!fieldCtx) return;

    let width = 0;
    let height = 0;
    let area = { x: 0, y: 0, w: 0, h: 0 };
    let cols = 0;
    let rows = 0;
    let owner = new Int16Array(0);
    // Düzlem bükmesi: tane sınırlarını gerçek metaldeki gibi kavisli yapar
    let warpX = new Float32Array(0);
    let warpY = new Float32Array(0);
    // Dağlama dokusu: hücre başına sabit, küçük parlaklık sapması
    let grainNoise = new Float32Array(0);
    let image: ImageData | null = null;
    let grains: Grain[] = [];
    let frame = 0;
    let visible = true;
    let lastUpdate = 0;
    let lastTime = 0;
    const start = performance.now();

    const random = (min: number, max: number) => min + Math.random() * (max - min);
    const newGrain = (x: number, y: number, now: number, w = 0): Grain => ({
      x,
      y,
      w,
      rate: random(-1, 1),
      tone: random(0, 1),
      born: now,
    });

    const seed = () => {
      grains = Array.from({ length: TARGET_GRAINS }, () =>
        newGrain(random(0, cols), random(0, rows), -NEW_GRAIN_GLOW, random(-40, 40)),
      );
    };

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const wide = width >= 1024;
      if (wide) {
        const w = Math.min(width * 0.34, 540);
        const h = Math.min(w * 0.8, height * 0.7);
        area = { x: width * (width >= 1280 ? 0.6 : 0.62), y: height * 0.47 - h / 2, w, h };
      } else {
        area = { x: width * 0.06, y: 28, w: width * 0.88, h: 190 };
      }

      const nextCols = Math.max(40, Math.round(area.w / CELL));
      const nextRows = Math.max(30, Math.round(area.h / CELL));
      if (nextCols !== cols || nextRows !== rows) {
        cols = nextCols;
        rows = nextRows;
        field.width = cols;
        field.height = rows;
        owner = new Int16Array(cols * rows);
        warpX = new Float32Array(cols * rows);
        warpY = new Float32Array(cols * rows);
        grainNoise = new Float32Array(cols * rows);
        const p1 = random(0, 6.28);
        const p2 = random(0, 6.28);
        const p3 = random(0, 6.28);
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const k = j * cols + i;
            warpX[k] = i + 0.5 + 3.2 * Math.sin(j * 0.11 + p1) + 1.6 * Math.sin((i + j) * 0.23 + p3);
            warpY[k] = j + 0.5 + 3.2 * Math.sin(i * 0.09 + p2) + 1.6 * Math.sin((i - j) * 0.21 + p1);
            grainNoise[k] = random(-1, 1);
          }
        }
        image = fieldCtx.createImageData(cols, rows);
        seed();
      }
    };

    // Her hücre için en yakın taneyi (power distance) bulur, alanları sayar
    const assign = () => {
      const areas = new Int32Array(grains.length);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const cx = warpX[j * cols + i];
          const cy = warpY[j * cols + i];
          let best = 0;
          let bestD = Infinity;
          for (let g = 0; g < grains.length; g++) {
            const grain = grains[g];
            const dx = cx - grain.x;
            const dy = cy - grain.y;
            const d = dx * dx + dy * dy - grain.w;
            if (d < bestD) {
              bestD = d;
              best = g;
            }
          }
          owner[j * cols + i] = best;
          areas[best]++;
        }
      }
      return areas;
    };

    const evolve = (dt: number, now: number, areas: Int32Array) => {
      // Ağırlıklar: büyüyen taneler genişler, küçülenler daralır; hız yavaşça değişir
      for (const grain of grains) {
        grain.rate += random(-0.25, 0.25) * dt;
        grain.rate = Math.max(-1.2, Math.min(1.2, grain.rate));
        grain.w += grain.rate * 9 * dt;
      }
      // Ağırlıkların ortalamasını sıfırla (power diagram sabit kaymadan etkilenmez)
      const mean = grains.reduce((sum, g) => sum + g.w, 0) / grains.length;
      for (const grain of grains) grain.w -= mean;

      // Alanı çok küçülen tane kaybolur
      grains = grains.filter((grain, index) => areas[index] > 6 || now - grain.born < 2);

      // Tane sayısı azaldıkça tane sınırında yeni çekirdek oluşur
      if (grains.length < TARGET_GRAINS && Math.random() < 0.35) {
        for (let attempt = 0; attempt < 20; attempt++) {
          const i = 1 + Math.floor(Math.random() * (cols - 2));
          const j = 1 + Math.floor(Math.random() * (rows - 2));
          const k = j * cols + i;
          if (owner[k] !== owner[k + 1] || owner[k] !== owner[k + cols]) {
            const minW = Math.min(...grains.map((g) => g.w));
            const nucleus = newGrain(i + 0.5, j + 0.5, now, minW - 4);
            nucleus.rate = random(0.8, 1.2);
            grains.push(nucleus);
            break;
          }
        }
      }
    };

    const paint = (now: number) => {
      if (!image) return;
      const data = image.data;
      // Her tanenin rengi: zemin ile fildişi arasında, yönelime bağlı ton; yeni taneler turuncu
      const colors = grains.map((grain) => {
        const mix = 0.05 + grain.tone * 0.16;
        const age = (now - grain.born) / NEW_GRAIN_GLOW;
        const glow = age < 1 ? (1 - age) * 0.26 : 0;
        return [0, 1, 2].map(
          (c) => stage[c] + (paper[c] - stage[c]) * mix + (accent[c] - stage[c]) * glow,
        );
      });
      const edge = [0, 1, 2].map((c) => stage[c] + (paper[c] - stage[c]) * 0.62);

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const id = owner[k];
          const boundary =
            (i < cols - 1 && owner[k + 1] !== id) || (j < rows - 1 && owner[k + cols] !== id);
          const color = boundary ? edge : (colors[id] ?? edge);
          const speckle = boundary ? 0 : grainNoise[k] * 4;
          const p = k * 4;
          data[p] = color[0] + speckle;
          data[p + 1] = color[1] + speckle;
          data[p + 2] = color[2] + speckle;
          data[p + 3] = 255;
        }
      }
      fieldCtx.putImageData(image, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.save();
      ctx.filter = "blur(0.6px)";
      ctx.drawImage(field, area.x, area.y, area.w, area.h);
      ctx.restore();

      // Mikroskop vinyeti: kenarlara doğru hafif kararma
      const vignette = ctx.createRadialGradient(
        area.x + area.w / 2,
        area.y + area.h / 2,
        Math.min(area.w, area.h) * 0.3,
        area.x + area.w / 2,
        area.y + area.h / 2,
        Math.max(area.w, area.h) * 0.75,
      );
      vignette.addColorStop(0, `rgba(${stage.join(",")},0)`);
      vignette.addColorStop(1, `rgba(${stage.join(",")},0.55)`);
      ctx.fillStyle = vignette;
      ctx.fillRect(area.x, area.y, area.w, area.h);

      // Görüntü çerçevesi
      ctx.strokeStyle = `rgba(${paper.join(",")},0.35)`;
      ctx.lineWidth = 1;
      ctx.strokeRect(area.x + 0.5, area.y + 0.5, area.w - 1, area.h - 1);

      // Ölçek çubuğu: 50 µm. Ortalama tane çapı yaklaşık 35–45 µm olacak şekilde
      const wide = width >= 1024;
      const barPx = Math.round(area.w * (wide ? 0.16 : 0.17));
      const pad = wide ? 16 : 10;
      const bx = area.x + area.w - pad - barPx;
      const by = area.y + area.h - pad;
      const fontSize = wide ? 12 : 10;
      ctx.font = `${fontSize}px ${mono}`;
      const label = "50 µm";
      const labelW = ctx.measureText(label).width;
      const boxW = Math.max(barPx, labelW) + 16;
      ctx.fillStyle = `rgba(${stage.join(",")},0.82)`;
      ctx.fillRect(bx - 8 - (boxW - 16 - barPx), by - fontSize - 16, boxW, fontSize + 24);
      ctx.fillStyle = `rgba(${paper.join(",")},0.95)`;
      ctx.fillRect(bx, by - 3, barPx, 3);
      ctx.textBaseline = "alphabetic";
      ctx.fillText(label, bx + barPx - labelW, by - 9);
    };

    const step = (time: number) => {
      const now = (time - start) / 1000;
      if (time - lastUpdate >= UPDATE_EVERY) {
        const dt = Math.min(0.25, (time - (lastTime || time)) / 1000) || UPDATE_EVERY / 1000;
        lastTime = time;
        lastUpdate = time;
        const areas = assign();
        evolve(dt, now, areas);
        paint(now);
        draw();
      }
      frame = requestAnimationFrame(step);
    };

    const still = () => {
      assign();
      paint(NEW_GRAIN_GLOW * 2);
      draw();
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (reduceMotion.matches) {
        still();
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(step);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      layout();
      if (reduceMotion.matches || !visible) still();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    layout();
    still();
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
