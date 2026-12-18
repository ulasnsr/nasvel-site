"use client";

import { useId, useState } from "react";
import {
  CARBON_MAX,
  CARBON_MIN,
  formatRate,
  hardenabilityShift,
  microstructure,
  msTemperature,
  round1,
  VALIDATED_CARBON_MAX,
} from "@/lib/steel-model";

const T0 = 850;
const T_ROOM = 20;
const A3 = 780;
const LN_85 = Math.log((800 - T_ROOM) / (500 - T_ROOM));

const W = 560;
const H = 400;
const PAD = { left: 52, right: 16, top: 16, bottom: 44 };
const LOG_MIN = -1; // 0,1 s
const LOG_MAX = 4; // 10 000 s
const T_MAX = 900;

// Sabit metin: toLocaleString sunucu ile tarayıcıda farklı sonuç verip hidrasyonu bozabiliyor
const TIME_TICKS: [number, string][] = [
  [-1, "0,1"],
  [0, "1"],
  [1, "10"],
  [2, "100"],
  [3, "1.000"],
  [4, "10.000"],
];

const x = (t: number) =>
  round1(PAD.left + ((Math.log10(t) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (W - PAD.left - PAD.right));
const y = (T: number) => round1(PAD.top + (1 - T / T_MAX) * (H - PAD.top - PAD.bottom));

function cCurve(tn: number, Tn: number, Tlow: number, Thigh: number, a: number) {
  const points: string[] = [];
  for (let T = Thigh; T >= Tlow; T -= 5) {
    const logt = Math.log10(tn) + a * ((T - Tn) / 100) ** 2;
    points.push(`${x(10 ** Math.min(logt, LOG_MAX))},${y(T)}`);
  }
  return points.join(" ");
}

function coolingPath(rate: number) {
  const tau = 300 / rate / LN_85;
  const points: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const t = 10 ** (LOG_MIN + (i / 160) * (LOG_MAX - LOG_MIN));
    const T = T_ROOM + (T0 - T_ROOM) * Math.exp(-t / tau);
    if (T < 25) break;
    points.push(`${x(t)},${y(T)}`);
  }
  return points.join(" ");
}

const RATE_MIN = 0.5;
const RATE_MAX = 200;
const toRate = (s: number) => 10 ** (Math.log10(RATE_MIN) + (s / 1000) * Math.log10(RATE_MAX / RATE_MIN));

const pct = (v: number) => Math.round(v * 100).toString();
const formatCarbon = (c: number) => c.toFixed(2).replace(".", ",");

export default function CctExplorer() {
  const [rateSlider, setRateSlider] = useState(700);
  const [carbon, setCarbon] = useState(0.4);
  const id = useId();

  const rate = toRate(rateSlider);
  const { martensite, bainite, ferritePearlite, hrc, crack } = microstructure(carbon, rate);
  const f = hardenabilityShift(carbon);
  const ms = Math.round(msTemperature(carbon));
  const bainiteNose = Math.max(420, ms + 30);

  const phases = [
    { key: "m", label: "Martenzit", value: martensite, className: "bg-[#e5383b]" },
    { key: "b", label: "Beynit", value: bainite, className: "bg-steel-light" },
    { key: "fp", label: "Ferrit + perlit", value: ferritePearlite, className: "bg-paper/30" },
  ];

  const hardness = hrc < 20 ? "< 20 HRC" : `≈ ${Math.round(hrc)} HRC`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_18rem] lg:gap-10">
      <div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-labelledby={`${id}-baslik`}
          className="block h-auto w-full font-mono text-paper"
        >
          <title id={`${id}-baslik`}>
            {`Şematik CCT diyagramı. Karbon yüzde ${formatCarbon(carbon)}, soğuma hızı ${formatRate(rate)} °C/s.`}
          </title>

          {TIME_TICKS.map(([p, label]) => (
            <g key={p}>
              <line x1={x(10 ** p)} x2={x(10 ** p)} y1={PAD.top} y2={H - PAD.bottom} className="stroke-paper/10" />
              <text
                x={x(10 ** p)}
                y={H - PAD.bottom + 18}
                textAnchor={p === LOG_MAX ? "end" : "middle"}
                className="fill-paper/60 text-[10px]"
              >
                {label}
              </text>
            </g>
          ))}
          {[100, 300, 500, 700, 900].map((T) => (
            <g key={T}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(T)} y2={y(T)} className="stroke-paper/10" />
              <text x={PAD.left - 8} y={y(T) + 4} textAnchor="end" className="fill-paper/60 text-[11px]">
                {T}
              </text>
            </g>
          ))}
          <text x={(W + PAD.left) / 2} y={H - 6} textAnchor="middle" className="fill-paper/60 text-[11px]">
            Süre (s, logaritmik)
          </text>
          <text
            x={14}
            y={(H - PAD.bottom + PAD.top) / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${(H - PAD.bottom + PAD.top) / 2})`}
            className="fill-paper/60 text-[11px]"
          >
            Sıcaklık (°C)
          </text>

          <line x1={PAD.left} x2={W - PAD.right} y1={y(A3)} y2={y(A3)} strokeDasharray="4 5" className="stroke-paper/40" />
          <text x={W - PAD.right - 4} y={y(A3) - 6} textAnchor="end" className="fill-paper/70 text-[11px]">
            A3
          </text>
          <line x1={PAD.left} x2={W - PAD.right} y1={y(ms)} y2={y(ms)} strokeDasharray="4 5" strokeWidth={2} className="stroke-[#e5383b]" />
          <text x={W - PAD.right - 4} y={y(ms) - 6} textAnchor="end" className="fill-alert-light text-[11px]">
            {`Ms ${ms} °C`}
          </text>

          <polyline points={cCurve(22 * f, 600, 520, 720, 1.4)} fill="none" strokeWidth={1.5} className="stroke-paper/75" />
          <polyline
            points={cCurve(4.5 * f, bainiteNose, ms, bainiteNose + 120, 1.2)}
            fill="none"
            strokeWidth={1.5}
            className="stroke-paper/75"
          />
          <text x={x(Math.min(400 * f, 2500))} y={y(650)} className="fill-paper/80 text-[12px]">
            Ferrit + perlit
          </text>
          <text x={x(Math.min(90 * f, 2500))} y={y(bainiteNose + 10)} className="fill-paper/80 text-[12px]">
            Beynit
          </text>
          <text x={x(0.13)} y={y(ms) + 22} className="fill-alert-light text-[12px]">
            Martenzit
          </text>
          <text x={x(1500)} y={y(830)} textAnchor="end" className="fill-paper/60 text-[11px]">
            Östenit
          </text>

          <polyline
            points={coolingPath(rate)}
            fill="none"
            strokeWidth={2.5}
            strokeLinecap="round"
            className={crack === "risk" ? "stroke-alert-light" : "stroke-cyan"}
          />
        </svg>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-hiz`} className="flex items-baseline justify-between gap-4 text-small">
              <span className="font-semibold text-paper">Soğuma hızı</span>
              <output htmlFor={`${id}-hiz`} className="font-mono text-paper tabular-nums">
                {formatRate(rate)} °C/s
              </output>
            </label>
            <input
              id={`${id}-hiz`}
              type="range"
              min={0}
              max={1000}
              value={rateSlider}
              onChange={(event) => setRateSlider(Number(event.currentTarget.value))}
              aria-valuetext={`${formatRate(rate)} derece bölü saniye`}
              className="mt-2 h-6 w-full cursor-pointer accent-[var(--color-accent)]"
            />
            <div className="mt-1 flex justify-between font-mono text-caption text-paper/55">
              <span>Fırında</span>
              <span>Suda</span>
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-karbon`} className="flex items-baseline justify-between gap-4 text-small">
              <span className="font-semibold text-paper">Karbon</span>
              <output htmlFor={`${id}-karbon`} className="font-mono text-paper tabular-nums">
                %{formatCarbon(carbon)} C
              </output>
            </label>
            <input
              id={`${id}-karbon`}
              type="range"
              min={CARBON_MIN}
              max={CARBON_MAX}
              step={0.01}
              value={carbon}
              onChange={(event) => setCarbon(Number(event.currentTarget.value))}
              aria-valuetext={`yüzde ${formatCarbon(carbon)} karbon`}
              className="mt-2 h-6 w-full cursor-pointer accent-[var(--color-accent)]"
            />
            <div className="mt-1 flex justify-between font-mono text-caption text-paper/55">
              <span>%0,20</span>
              <span>%0,80</span>
            </div>
            <p aria-live="polite" className="mt-2 min-h-[2.5rem] font-mono text-caption text-paper/75">
              {carbon > VALIDATED_CARBON_MAX &&
                "Kapsam dışı: %0,60 C üstü tahmindir, kalıntı östenit hesaba katılmadı."}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 lg:pt-2">
        <div>
          <p className="kicker text-steel-light">Tahmini mikroyapı</p>
          <div className="mt-3 flex h-3 w-full overflow-hidden bg-paper/10" aria-hidden="true">
            {phases.map((phase) => (
              <span
                key={phase.key}
                className={`${phase.className} h-full transition-[width] duration-200`}
                style={{ width: `${(phase.value * 100).toFixed(1)}%` }}
              />
            ))}
          </div>
          <dl className="mt-4 space-y-2 text-small">
            {phases.map((phase) => (
              <div key={phase.key} className="flex items-center justify-between gap-4">
                <dt className="flex items-center gap-2.5 text-paper/80">
                  <span aria-hidden="true" className={`${phase.className} block size-2.5`} />
                  {phase.label}
                </dt>
                <dd className="font-mono text-paper tabular-nums">%{pct(phase.value)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <dl className="grid grid-cols-2 gap-3">
          <div className="border border-line-dark p-4">
            <dt className="kicker text-steel-light">Sertlik</dt>
            <dd className="mt-2 font-mono text-xl font-semibold whitespace-nowrap tabular-nums">{hardness}</dd>
          </div>
          <div className="border border-line-dark p-4">
            <dt className="kicker text-steel-light">Ms</dt>
            <dd className="mt-2 font-mono text-xl font-semibold whitespace-nowrap tabular-nums">{ms} °C</dd>
          </div>
        </dl>

        <div role="status" aria-live="polite" className="min-h-[6.5rem]">
          {crack === "risk" && (
            <p className="border border-alert-light bg-alert/15 p-4 text-small text-paper">
              <span className="kicker block text-alert-light">⚠ Çatlama riski</span>
              <span className="mt-1.5 block">
                Yüksek karbonlu martenzit, sert soğuma. Yağ ya da polimer, kademeli su verme ve bekletmeden
                meneviş düşünülmeli.
              </span>
            </p>
          )}
          {crack === "dikkat" && (
            <p className="border border-line-dark p-4 text-small text-paper/85">
              <span className="kicker block text-paper">Dikkat · iç gerilme</span>
              <span className="mt-1.5 block">Çarpılma payı bırakın, su vermeden sonra bekletmeden menevişleyin.</span>
            </p>
          )}
        </div>

        <p className="text-caption text-paper/60">
          Şematik model, gerçek bir alaşım için hesap değildir. Gerçek hesap döküm analizinizle
          Thermo-Calc&apos;ta yapılır, sonuç laboratuvarımızda sertlik ve mikroyapı ölçümüyle doğrulanır.
        </p>
      </div>
    </div>
  );
}
