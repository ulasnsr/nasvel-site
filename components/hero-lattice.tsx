"use client";

import { useEffect, useRef } from "react";

/**
 * Ana sayfa giriş grafiği: α-demirin (ferritik çelik) hacim merkezli kübik kafesi ve kayan bir kenar dislokasyonu.
 *
 * HMK'da kayma {110}<111> sistemindedir. Burada kayma düzlemi (110), Burgers vektörü b = a/2[-111],
 * dislokasyon çizgisi düzlem içinde b'ye dik, [1-12] yönündedir. Turuncu çizgi (dislokasyon) kayma düzleminde
 * b yönünde ilerler. Çevresindeki atomlar geçici olarak kayar ve turuncuya döner, geçtikten sonra kafes
 * yeniden düzgün hâle gelir: plastik deformasyon atom düzlemlerinin topluca değil, bu çizginin hareketiyle olur.
 *
 * Tamamen dekoratiftir (aria-hidden). Hareket azaltma tercihinde dislokasyon kafesin ortasındayken tek kare
 * çizilir, ekran dışındayken ya da sekme gizliyken animasyon durur.
 */

type Vec = [number, number, number];

const CELLS = 3; // 3 × 3 × 3 birim hücre
const HALF = CELLS / 2;

function buildLattice() {
  const corners: Vec[] = [];
  const centers: Vec[] = [];
  const edges: [number, number][] = [];
  const index = (i: number, j: number, k: number) => (i * (CELLS + 1) + j) * (CELLS + 1) + k;

  for (let i = 0; i <= CELLS; i++)
    for (let j = 0; j <= CELLS; j++)
      for (let k = 0; k <= CELLS; k++) {
        corners.push([i - HALF, j - HALF, k - HALF]);
        if (i < CELLS) edges.push([index(i, j, k), index(i + 1, j, k)]);
        if (j < CELLS) edges.push([index(i, j, k), index(i, j + 1, k)]);
        if (k < CELLS) edges.push([index(i, j, k), index(i, j, k + 1)]);
      }

  for (let i = 0; i < CELLS; i++)
    for (let j = 0; j < CELLS; j++)
      for (let k = 0; k < CELLS; k++) centers.push([i + 0.5 - HALF, j + 0.5 - HALF, k + 0.5 - HALF]);

  return { corners, centers, edges };
}

const LATTICE = buildLattice();

const norm = ([x, y, z]: Vec): Vec => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
};
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// Kayma sistemi: (110) düzlemi, b ∥ [-111], çizgi ∥ [1-12]
const NORMAL = norm([1, 1, 0]);
const GLIDE = norm([-1, 1, 1]);
const LINE = norm([1, -1, 2]);
const BURGERS = Math.sqrt(3) / 2; // |b| = a√3/2
// Kayma düzleminin küp içindeki kesiti (x + y = 0)
const PLANE: Vec[] = [
  [-HALF, HALF, -HALF],
  [HALF, -HALF, -HALF],
  [HALF, -HALF, HALF],
  [-HALF, HALF, HALF],
];
const SWEEP = 3.1; // dislokasyonun kayma yönünde gittiği mesafe (her iki yana)
const CYCLE = 9; // s: bir geçiş + kısa bekleme

// Dislokasyon çekirdeğinin atoma etkisi: kayma düzlemine ve çizgiye yakınlıkla azalır
function coreInfluence(p: Vec, front: number) {
  const s = dot(p, GLIDE) - front;
  const d = dot(p, NORMAL);
  return { weight: Math.exp(-((s / 0.55) ** 2)) * Math.exp(-((d / 0.75) ** 2)), side: Math.sign(d), s };
}

function readColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function withAlpha(hex: string, alpha: number) {
  let digits = hex.replace("#", "");
  // CSS kısaltılmış biçimi (#fff) tam biçime çevrilir
  if (digits.length === 3) digits = [...digits].map((d) => d + d).join("");
  const n = parseInt(digits.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha.toFixed(3)})`;
}

export default function HeroLattice({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const paper = readColor("--color-paper", "#f6f3ee");
    const signal = readColor("--color-accent", "#e8731c");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let tiltX = 0;
    let tiltY = 0;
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

    const draw = (time: number, still = false) => {
      const wide = width >= 1024;
      // Geniş ekranda başlığın sağındaki boşlukta, dar ekranda başlığın üstündeki boşlukta durur.
      const cx = wide ? width * (width >= 1280 ? 0.77 : 0.8) : width * 0.68;
      const cy = wide ? height * 0.45 : Math.min(height * 0.2, 175);
      const unit = wide ? Math.min(width * 0.082, height * 0.13) : Math.min(width * 0.1, 46);
      const camera = 7.5;
      const strength = wide ? 1 : 0.8;

      tiltX += (pointerY * 0.18 - tiltX) * 0.04;
      tiltY += (pointerX * 0.3 - tiltY) * 0.04;
      const yaw = (time - start) * 0.000085 + tiltY + 0.6;
      const pitch = -0.42 + tiltX;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      const project = ([x, y, z]: Vec) => {
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const scale = camera / (camera - z2);
        return { x: cx + x1 * unit * scale, y: cy + y1 * unit * scale, z: z2, scale };
      };
      const depth = (z: number) => 0.25 + 0.75 * ((z + HALF * 1.8) / (HALF * 3.6));

      // Dislokasyonun konumu: kafesin bir yanından girer, öbür yanından çıkar, kısa bekler
      const t = (time - start) / 1000;
      const phase = still ? 0.5 : (t % CYCLE) / (CYCLE - 1.6);
      const front = -SWEEP + Math.min(phase, 1) * SWEEP * 2;
      const active = phase <= 1;

      // Çekirdeğe yakın atomlar kayma yönünde kayar: düzlemin iki yanı zıt yönde (kayma gerilmesi)
      const displace = (p: Vec): { v: Vec; glow: number } => {
        if (!active) return { v: p, glow: 0 };
        const { weight, side } = coreInfluence(p, front);
        const shift = side * weight * BURGERS * 0.28;
        return {
          v: [p[0] + GLIDE[0] * shift, p[1] + GLIDE[1] * shift, p[2] + GLIDE[2] * shift],
          glow: weight,
        };
      };

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const cornerData = LATTICE.corners.map(displace);
      const corners = cornerData.map((c) => project(c.v));
      ctx.lineWidth = 1.4;
      for (const [a, b] of LATTICE.edges) {
        const p = corners[a];
        const q = corners[b];
        ctx.strokeStyle = withAlpha(paper, 0.32 * depth((p.z + q.z) / 2) * strength);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }

      // Kayma düzlemi: soluk turuncu yüzey
      const plane = PLANE.map(project);
      ctx.beginPath();
      plane.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.fillStyle = withAlpha(signal, 0.07 * strength);
      ctx.fill();
      ctx.setLineDash([4, 5]);
      ctx.lineWidth = 1;
      ctx.strokeStyle = withAlpha(signal, 0.35 * strength);
      ctx.stroke();
      ctx.setLineDash([]);

      const centerData = LATTICE.centers.map(displace);
      const atoms = [
        ...corners.map((p, i) => ({ ...p, body: false, glow: cornerData[i].glow })),
        ...centerData.map((c) => ({ ...project(c.v), body: true, glow: c.glow })),
      ].sort((a, b) => a.z - b.z);

      for (const atom of atoms) {
        const d = depth(atom.z);
        const r = (atom.body ? 3.1 : 2.5) * atom.scale;
        ctx.fillStyle = withAlpha(paper, (atom.body ? 0.7 : 0.9) * d * strength);
        ctx.beginPath();
        ctx.arc(atom.x, atom.y, r, 0, Math.PI * 2);
        ctx.fill();
        if (atom.glow > 0.05) {
          ctx.fillStyle = withAlpha(signal, Math.min(1, atom.glow * 1.3) * strength);
          ctx.beginPath();
          ctx.arc(atom.x, atom.y, r * (1 + atom.glow * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Dislokasyon çizgisi: kayma düzleminde, küpün içinde kalan kısım
      if (active) {
        const origin: Vec = [GLIDE[0] * front, GLIDE[1] * front, GLIDE[2] * front];
        const inside = (p: Vec) => Math.abs(p[0]) <= HALF && Math.abs(p[1]) <= HALF && Math.abs(p[2]) <= HALF;
        const points: { x: number; y: number }[] = [];
        for (let k = -5; k <= 5; k += 0.05) {
          const p: Vec = [origin[0] + LINE[0] * k, origin[1] + LINE[1] * k, origin[2] + LINE[2] * k];
          if (inside(p)) points.push(project(p));
        }
        if (points.length > 1) {
          ctx.save();
          ctx.shadowColor = withAlpha(signal, 0.9);
          ctx.shadowBlur = 14;
          ctx.strokeStyle = withAlpha(signal, strength);
          ctx.lineWidth = 3;
          ctx.beginPath();
          points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion.matches) {
        draw(start, true);
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(loop);
      }
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion.matches) draw(start, true);
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    resize();
    resizeObserver.observe(canvas);
    intersection.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", sync);
    reduceMotion.addEventListener("change", sync);
    sync();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", sync);
      reduceMotion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block size-full ${className}`} />;
}
