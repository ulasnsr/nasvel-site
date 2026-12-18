"use client";

import { useEffect, useRef } from "react";
import { stillMotion } from "@/lib/motion";

const STEP = 1700; // ms: bir adımda kalma süresi

type LoopProps = {
  steps: string[];
  label: string;
  note: string;
  tone: "bad" | "good";
};

function BinIcon() {
  return (
    <svg
      viewBox="0 0 48 52"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      className="h-[3.25rem] w-12"
    >
      <g className="bin-lid">
        <path d="M6 14h36" />
        <path d="M18 14v-4h12v4" />
      </g>
      <path d="M10 18l3 30h22l3-30" />
      <path d="M20 24v18M28 24v18" />
    </svg>
  );
}

function FactoryIcon() {
  return (
    <svg
      viewBox="0 0 56 52"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      className="h-[3.25rem] w-14"
    >
      <circle className="factory-puff" cx="44" cy="8" r="3" fill="currentColor" stroke="none" />
      <circle className="factory-puff" cx="46" cy="5" r="2.4" fill="currentColor" stroke="none" />
      <path d="M40 48V14h7v34" />
      <path d="M4 48V26l11 7v-7l11 7v-7l11 7" />
      <path d="M2 48h52" />
      <rect className="factory-window" x="9" y="38" width="5" height="5" />
      <rect className="factory-window" x="20" y="38" width="5" height="5" />
      <rect className="factory-window" x="31" y="38" width="5" height="5" />
    </svg>
  );
}

function Loop({ steps, label, note, tone }: LoopProps) {
  const good = tone === "good";
  return (
    <figure
      className={`bubble grid gap-6 p-7 md:p-10 lg:grid-cols-[11rem_1fr] lg:gap-8 ${good ? "" : "bg-[#f1f3f5]"}`}
    >
      <p className={`kicker ${good ? "text-accent-ink" : "text-steel"}`}>
        {label}
        <span
          aria-hidden="true"
          className={`mt-2 block normal-case tracking-[0.04em] ${good ? "text-good" : "text-alert"}`}
        >
          {good ? "Tek tur" : (
            <>
              Deneme <span data-count>1</span>
            </>
          )}
        </span>
      </p>
      <div>
        <div data-loop className={`loop relative grid items-center gap-2 lg:grid-cols-[repeat(4,1fr)_3.5rem] lg:gap-8 lg:pt-9 ${good ? "good" : ""}`}>
          <ol className="contents">
            {steps.map((step, index) => (
              <li
                key={step}
                className={`relative flex items-center gap-3 rounded-[1rem] border border-ink/25 px-[1.125rem] py-3.5 font-display font-semibold ${
                  good ? "bg-white text-ink" : "bg-paper text-steel"
                }`}
              >
                <span aria-hidden="true" className="font-mono text-caption font-normal">
                  {index + 1}
                </span>
                {step}
                {index < steps.length - 1 && (
                  <span aria-hidden="true" className="absolute top-1/2 -right-8 hidden h-px w-8 bg-ink/25 lg:block" />
                )}
              </li>
            ))}
          </ol>
          <span aria-hidden="true" className="loop-target justify-self-start text-steel lg:justify-self-center">
            {good ? <FactoryIcon /> : <BinIcon />}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 14 14"
            className="loop-pointer pointer-events-none absolute top-0 left-0 size-3.5 opacity-0"
          >
            <path d="M1 2h12L7 12z" fill="currentColor" />
          </svg>
        </div>
        <p className={`mt-4 font-mono text-caption ${good ? "text-good" : "text-alert"}`}>
          {!good && <span aria-hidden="true">↺ </span>}
          {note}
        </p>
      </div>
    </figure>
  );
}

/**
 * İki döngü aynı zaman çizelgesinde ilerler: ok her adımda bir kutuyu yakar. Sonda alışılmış yolun kutuları
 * çöpe, NASVEL yolunun kutuları fabrikaya gider, sonra ikisi birlikte başa döner. Yalnızca ekrandayken çalışır.
 * Hareket azaltma tercihinde ya da duraklat düğmesiyle son adım yanık hâlde sabit kalır.
 */
export default function ProcessLoops({ oldWay, ourWay }: { oldWay: string[]; ourWay: string[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const loops = [...root.querySelectorAll<HTMLElement>("[data-loop]")].map((el) => ({
      el,
      items: [...el.querySelectorAll<HTMLLIElement>("li")],
      target: el.querySelector<HTMLElement>(".loop-target")!,
      pointer: el.querySelector<SVGElement>(".loop-pointer")!,
    }));
    const counter = root.querySelector<HTMLElement>("[data-count]");
    const reduceMotion = stillMotion();
    const wide = window.matchMedia("(min-width: 64rem)");

    let running = false;
    let timer = 0;
    let attempt = 1;
    const wait = (ms: number) => new Promise<void>((resolve) => (timer = window.setTimeout(resolve, ms)));

    const place = (loop: (typeof loops)[number], i: number) => {
      const box = loop.el.getBoundingClientRect();
      const item = loop.items[i].getBoundingClientRect();
      const x = wide.matches ? item.left - box.left + item.width / 2 - 7 : item.left - box.left - 18;
      const y = wide.matches ? item.top - box.top - 20 : item.top - box.top + item.height / 2 - 7;
      loop.pointer.style.transform = `translate(${x}px, ${y}px)${wide.matches ? "" : " rotate(-90deg)"}`;
    };

    const aim = (loop: (typeof loops)[number]) => {
      const goal = loop.target.getBoundingClientRect();
      loop.items.forEach((li) => {
        const r = li.getBoundingClientRect();
        li.style.setProperty("--dx", `${goal.left + goal.width / 2 - (r.left + r.width / 2)}px`);
        li.style.setProperty("--dy", `${goal.top + goal.height / 2 - (r.top + r.height / 2)}px`);
      });
    };

    const run = async () => {
      if (running) return;
      running = true;
      while (running) {
        loops.forEach((loop) => (loop.pointer.style.opacity = "1"));
        for (let i = 0; i < 4 && running; i++) {
          loops.forEach((loop) => {
            place(loop, i);
            loop.items.forEach((li, j) => {
              li.classList.toggle("on", j === i);
              li.classList.toggle("done", j < i);
            });
          });
          await wait(STEP);
        }
        if (!running) break;
        loops.forEach((loop) => {
          aim(loop);
          loop.target.classList.add("open");
          loop.pointer.style.opacity = "0";
        });
        await wait(350);
        loops.forEach((loop) => loop.el.classList.add("trash"));
        await wait(1300);
        loops.forEach((loop) => loop.target.classList.add("gulp"));
        await wait(1000);
        attempt += 1;
        if (counter) counter.textContent = String(attempt);
        loops.forEach((loop) => {
          loop.target.classList.remove("open", "gulp");
          loop.el.classList.remove("trash");
          loop.items.forEach((li) => li.classList.remove("on", "done"));
          loop.el.classList.add("reset");
        });
        void root.offsetWidth;
        loops.forEach((loop) => {
          loop.el.classList.remove("reset");
          loop.el.classList.add("enter");
        });
        await wait(1100);
        loops.forEach((loop) => loop.el.classList.remove("enter"));
        await wait(400);
      }
    };

    const stop = () => {
      running = false;
      window.clearTimeout(timer);
    };

    const staticView = () => {
      stop();
      loops.forEach((loop) => {
        loop.pointer.style.opacity = "0";
        loop.el.classList.remove("trash", "reset", "enter");
        loop.items.forEach((li, j) => {
          li.classList.toggle("on", j === loop.items.length - 1);
          li.classList.remove("done");
        });
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (reduceMotion.matches) staticView();
        else if (entry.isIntersecting) run();
        else stop();
      },
      { threshold: 0.3 },
    );
    observer.observe(root);
    const onMotion = () => (reduceMotion.matches ? staticView() : run());
    reduceMotion.addEventListener("change", onMotion);

    return () => {
      stop();
      observer.disconnect();
      reduceMotion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div ref={rootRef} className="mt-12 grid gap-10">
      <Loop steps={oldWay} label="Alışılmış yol" note="Başa dön: yeni eriyik, yeni numune" tone="bad" />
      <Loop steps={ourWay} label="NASVEL yolu" note="Döngü bilgisayarda döner, laboratuvara bir kez girilir." tone="good" />
    </div>
  );
}
