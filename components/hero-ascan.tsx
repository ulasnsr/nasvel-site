"use client";

import { useEffect, useRef } from "react";

/**
 * Ana sayfa giriş grafiği: açılı problu ultrasonik muayene (UT) ve A-tarama ekranı.
 *
 * Üstte tek V ağızlı alın kaynağının kesiti: 60° açılı prob yüzeyde ileri geri tarar, ses demeti
 * plakaya girer, alt yüzeyden yansır (atlama). Sol erime çizgisinde küçük bir birleşme hatası vardır.
 * Altta A-tarama: başlangıç darbesi ve demet hataya geldiğinde yükselen hata yankısı. Yankı kapı
 * (gate) seviyesini geçince kapı ve yankı turuncuya döner; ses yolu ve derinlik okunur.
 *
 * Geometri birimsiz çizilir, ölçüler 20 mm et kalınlığına göre hesaplanır.
 * Tamamen dekoratiftir (aria-hidden). Hareket azaltma tercihinde hatanın tam üstünde tek kare çizilir,
 * ekran dışındayken ya da sekme gizliyken animasyon durur.
 */

const THICKNESS_MM = 20;
const ANGLE = (60 * Math.PI) / 180;
const TAN = Math.tan(ANGLE);
// Plaka kalınlığı = 1 birim. Kaynak ağzı: üstte yarı genişlik 0,6, kökte 0,1.
const WELD_TOP = 0.6;
const WELD_ROOT = 0.1;
// Hata: sol erime çizgisinde, 0,55 derinlikte
const FLAW_DEPTH = 0.55;
const FLAW_X = -WELD_TOP + (WELD_TOP - WELD_ROOT) * FLAW_DEPTH;
const PEAK_PROBE_X = FLAW_X - FLAW_DEPTH * TAN; // demetin hatayı tam ortaladığı prob konumu
const SCAN_FROM = -2.25;
const SCAN_TO = -0.78;
const RANGE = 2.5; // ekranın kapsadığı ses yolu (et kalınlığı cinsinden): 50 mm
const GATE = { from: 0.34, to: 0.6, level: 0.42 };

function readVar(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function withAlpha(hex: string, alpha: number) {
  let digits = hex.replace("#", "");
  if (digits.length === 3) digits = [...digits].map((d) => d + d).join("");
  const n = parseInt(digits.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha.toFixed(3)})`;
}

function mm(value: number) {
  return (value * THICKNESS_MM).toFixed(1).replace(".", ",");
}

// Sinyal: genliği zarf ile sınırlanmış, tam dalga doğrultulmuş RF darbe
function pulse(t: number, at: number, amp: number, width: number) {
  const x = (t - at) / width;
  if (Math.abs(x) > 3) return 0;
  return amp * Math.exp(-x * x) * Math.abs(Math.cos(x * 5.2));
}

// Zemin gürültüsü (çimen): zamana bağlı, tekrar etmeyen küçük sapmalar
function grass(t: number, seed: number) {
  const v = Math.sin(t * 913.7 + seed * 3.1) * Math.sin(t * 217.3 - seed * 1.7) + Math.sin(t * 1531.1 + seed);
  return Math.abs(v) * 0.018;
}

export default function HeroAscan({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const ink = readVar("--color-paper", "#f6f3ee");
    const signal = readVar("--color-accent", "#e8731c");
    const mono = readVar("--font-mono", "ui-monospace, monospace");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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

    const draw = (time: number, still = false) => {
      ctx.clearRect(0, 0, width, height);
      const wide = width >= 1024;

      // Çizim alanı: geniş ekranda başlığın sağında, dar ekranda başlığın üstünde
      const area = wide
        ? {
            x: width * (width >= 1280 ? 0.6 : 0.62),
            y: height * 0.15,
            w: Math.min(width * 0.34, 540),
            h: height * 0.68,
          }
        : { x: width * 0.06, y: 28, w: width * 0.88, h: 196 };

      const t = (time - start) / 1000;
      // Prob konumu: yavaş, yumuşak ileri geri tarama
      const sweep = 0.5 - 0.5 * Math.cos(t * 0.42);
      const probeX = still ? PEAK_PROBE_X : SCAN_FROM + (SCAN_TO - SCAN_FROM) * sweep;

      // ---- Kaynak kesiti ----
      const secH = area.h * 0.4;
      const unit = Math.min(secH * 0.62, area.w / 4.4); // 1 et kalınlığının piksel karşılığı
      const plateTop = area.y + secH * 0.3;
      const weldCx = area.x + area.w * 0.68;
      const px = (u: number) => weldCx + u * unit;
      const py = (z: number) => plateTop + z * unit;
      const left = area.x;
      const right = area.x + area.w;

      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // Plaka
      ctx.fillStyle = withAlpha(ink, 0.05);
      ctx.fillRect(left, py(0), right - left, unit);
      ctx.strokeStyle = withAlpha(ink, 0.45);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(left, py(0));
      ctx.lineTo(px(-WELD_TOP), py(0));
      ctx.moveTo(px(WELD_TOP), py(0));
      ctx.lineTo(right, py(0));
      ctx.moveTo(left, py(1));
      ctx.lineTo(px(-WELD_ROOT), py(1));
      ctx.moveTo(px(WELD_ROOT), py(1));
      ctx.lineTo(right, py(1));
      ctx.stroke();

      // Kaynak dikişi: kep ve kök takviyesiyle
      ctx.beginPath();
      ctx.moveTo(px(-WELD_TOP - 0.06), py(0));
      ctx.quadraticCurveTo(px(0), py(-0.22), px(WELD_TOP + 0.06), py(0));
      ctx.lineTo(px(WELD_ROOT), py(1));
      ctx.quadraticCurveTo(px(0), py(1.14), px(-WELD_ROOT), py(1));
      ctx.closePath();
      ctx.fillStyle = withAlpha(ink, 0.1);
      ctx.fill();
      ctx.strokeStyle = withAlpha(ink, 0.55);
      ctx.stroke();

      // Erime çizgileri (ağız yüzeyleri), kesik
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = withAlpha(ink, 0.3);
      ctx.beginPath();
      ctx.moveTo(px(-WELD_TOP), py(0));
      ctx.lineTo(px(-WELD_ROOT), py(1));
      ctx.moveTo(px(WELD_TOP), py(0));
      ctx.lineTo(px(WELD_ROOT), py(1));
      ctx.stroke();
      ctx.setLineDash([]);

      // Hata: erime çizgisi boyunca uzanan birleşme hatası
      const flawDx = (WELD_TOP - WELD_ROOT) * 0.07;
      ctx.strokeStyle = withAlpha(signal, 0.95);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(px(FLAW_X - flawDx), py(FLAW_DEPTH - 0.07));
      ctx.lineTo(px(FLAW_X + flawDx), py(FLAW_DEPTH + 0.07));
      ctx.stroke();

      // Ses demeti: birinci bacak, alt yüzeyden yansıma, ikinci bacak
      const hitX = probeX + TAN;
      const endX = Math.min(probeX + 2 * TAN, (right - weldCx) / unit);
      const endZ = 1 - (endX - hitX) / TAN;
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = withAlpha(signal, 0.75);
      ctx.beginPath();
      ctx.moveTo(px(probeX), py(0));
      ctx.lineTo(px(hitX), py(1));
      ctx.stroke();
      ctx.strokeStyle = withAlpha(signal, 0.3);
      ctx.beginPath();
      ctx.moveTo(px(hitX), py(1));
      ctx.lineTo(px(endX), py(endZ));
      ctx.stroke();

      // Demet boyunca ilerleyen ses darbesi
      if (!still) {
        const phase = (t * 0.9) % 1;
        const along = phase * 2;
        const dot =
          along <= 1
            ? { x: probeX + along * TAN, z: along }
            : { x: hitX + (along - 1) * TAN, z: 2 - along };
        if (dot.x <= endX) {
          ctx.fillStyle = withAlpha(signal, along <= 1 ? 0.95 : 0.45);
          ctx.beginPath();
          ctx.arc(px(dot.x), py(dot.z), 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Açılı prob: kama ve gövde
      const wedgeW = 0.62;
      const wedgeH = 0.3;
      ctx.lineWidth = 1.2;
      ctx.fillStyle = withAlpha(ink, 0.14);
      ctx.strokeStyle = withAlpha(ink, 0.85);
      ctx.beginPath();
      ctx.moveTo(px(probeX - wedgeW * 0.75), py(0));
      ctx.lineTo(px(probeX + wedgeW * 0.25), py(0));
      ctx.lineTo(px(probeX + wedgeW * 0.25), py(-wedgeH * 0.45));
      ctx.lineTo(px(probeX - wedgeW * 0.55), py(-wedgeH));
      ctx.lineTo(px(probeX - wedgeW * 0.75), py(-wedgeH));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Kablo
      ctx.strokeStyle = withAlpha(ink, 0.35);
      ctx.beginPath();
      ctx.moveTo(px(probeX - wedgeW * 0.65), py(-wedgeH));
      ctx.quadraticCurveTo(px(probeX - wedgeW * 0.9), py(-wedgeH * 2.2), px(probeX - wedgeW * 1.6), py(-wedgeH * 2.1));
      ctx.stroke();

      // Açı etiketi
      const fontSize = wide ? 11 : 10;
      ctx.font = `${fontSize}px ${mono}`;
      ctx.fillStyle = withAlpha(ink, 0.55);
      ctx.textBaseline = "alphabetic";
      ctx.fillText("60°", px(probeX + 0.04), py(0.62));

      // ---- A-tarama ekranı ----
      const scr = {
        x: area.x,
        y: area.y + secH + area.h * 0.12,
        w: area.w,
        h: area.h * 0.42,
      };

      ctx.lineWidth = 1;
      ctx.strokeStyle = withAlpha(ink, 0.08);
      ctx.beginPath();
      for (let i = 1; i < 10; i++) {
        const gx = scr.x + (scr.w * i) / 10;
        ctx.moveTo(gx, scr.y);
        ctx.lineTo(gx, scr.y + scr.h);
      }
      for (let i = 1; i < 5; i++) {
        const gy = scr.y + (scr.h * i) / 5;
        ctx.moveTo(scr.x, gy);
        ctx.lineTo(scr.x + scr.w, gy);
      }
      ctx.stroke();
      ctx.strokeStyle = withAlpha(ink, 0.28);
      ctx.strokeRect(scr.x + 0.5, scr.y + 0.5, scr.w - 1, scr.h - 1);

      // Hata yankısı: konum gerçek ses yoluna, genlik demetin hataya hizasına bağlı
      const dx = FLAW_X - probeX;
      const soundPath = Math.hypot(dx, FLAW_DEPTH);
      const offAxis = Math.atan2(dx, FLAW_DEPTH) - ANGLE;
      const amp = 0.9 * Math.exp(-((offAxis / 0.085) ** 2));
      const echoAt = soundPath / RANGE;
      const gated = amp > GATE.level && echoAt >= GATE.from && echoAt <= GATE.to;

      const base = scr.y + scr.h - 2;
      const samples = Math.max(120, Math.round(scr.w));
      const seed = still ? 0 : Math.floor(t * 24);
      const trace = (from: number, to: number, color: string, lineWidth: number) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        for (let i = Math.floor(from * samples); i <= Math.ceil(to * samples); i++) {
          const s = i / samples;
          const v =
            grass(s, seed) + pulse(s, 0.035, 0.95, 0.018) + pulse(s, 0.075, 0.2, 0.014) + pulse(s, echoAt, amp, 0.016);
          const x = scr.x + s * scr.w;
          const y = base - Math.min(v, 1) * (scr.h - 6);
          if (i === Math.floor(from * samples)) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };
      trace(0, 1, withAlpha(ink, 0.85), 1.3);
      if (gated) trace(echoAt - 0.05, echoAt + 0.05, withAlpha(signal, 1), 1.6);

      // Kapı (gate)
      const gy = base - GATE.level * (scr.h - 6);
      const gx1 = scr.x + GATE.from * scr.w;
      const gx2 = scr.x + GATE.to * scr.w;
      ctx.strokeStyle = gated ? withAlpha(signal, 1) : withAlpha(ink, 0.45);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(gx1, gy - 4);
      ctx.lineTo(gx1, gy);
      ctx.lineTo(gx2, gy);
      ctx.lineTo(gx2, gy - 4);
      ctx.stroke();

      // Okuma: ses yolu ve derinlik (yalnızca kapı tetiklenince)
      ctx.font = `${fontSize}px ${mono}`;
      ctx.textBaseline = "top";
      const readY = scr.y + 7;
      ctx.fillStyle = gated ? withAlpha(signal, 1) : withAlpha(ink, 0.4);
      const reading = gated ? `S ${mm(soundPath)} mm  D ${mm(soundPath * Math.cos(ANGLE))} mm` : "S —  D —";
      const textW = ctx.measureText(reading).width;
      ctx.fillText(reading, scr.x + scr.w - textW - 8, readY);
      ctx.fillStyle = withAlpha(ink, 0.4);
      ctx.fillText("A-TARAMA", scr.x + 8, readY);

      // Zaman tabanı ölçeği: 0 – 50 mm ses yolu
      ctx.textBaseline = "top";
      ctx.fillStyle = withAlpha(ink, 0.4);
      const ticks = [0, 10, 20, 30, 40, 50];
      ticks.forEach((value, index) => {
        const label = String(value);
        const lw = ctx.measureText(label).width;
        const tx = scr.x + (scr.w * index) / (ticks.length - 1);
        const x = index === 0 ? tx : index === ticks.length - 1 ? tx - lw : tx - lw / 2;
        ctx.fillText(label, x, scr.y + scr.h + 6);
      });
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
