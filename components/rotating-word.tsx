"use client";

import { useEffect, useRef } from "react";
import { stillMotion } from "@/lib/motion";

const LETTER = 35; // ms: harfler arası gecikme
const EVERY = 2600; // ms: kelime değişim aralığı

/**
 * Kelimeyi harf harf döndürerek değiştirir. Sunucu HTML'inde yalnızca ilk kelime bulunur, böylece başlık
 * arama motorlarına ve ekran okuyuculara tek ve anlamlı bir cümle olarak gider. Hareket azaltma tercihinde
 * ilk kelime sabit kalır.
 */
export default function RotatingWord({ words, className = "" }: { words: string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || words.length < 2) return;
    const still = stillMotion();

    const make = (word: string, delay = 0) => {
      const span = document.createElement("span");
      [...word].forEach((char, i) => {
        const letter = document.createElement("i");
        letter.textContent = char;
        letter.style.transitionDelay = `${delay + i * LETTER}ms`;
        span.append(letter);
      });
      return span;
    };

    let current = make(words[0]);
    el.replaceChildren(current);
    let index = 0;
    const timers: number[] = [];

    const interval = window.setInterval(() => {
      if (document.hidden || still.matches) return;
      index = (index + 1) % words.length;
      const from = current.offsetWidth;
      const next = make(words[index], current.textContent!.length * LETTER + 120);
      next.classList.add("pre");
      current.classList.add("out");
      current.querySelectorAll("i").forEach((letter, i) => (letter.style.transitionDelay = `${i * LETTER}ms`));
      el.style.width = `${from}px`;
      el.append(next);
      const to = next.offsetWidth;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          next.classList.remove("pre");
          el.style.width = `${to}px`;
        }),
      );
      const old = current;
      current = next;
      timers.push(
        window.setTimeout(() => {
          old.remove();
          el.style.width = "";
        }, 1100),
      );
    }, EVERY);

    return () => {
      window.clearInterval(interval);
      timers.forEach(window.clearTimeout);
    };
  }, [words]);

  return (
    <span ref={ref} className={`rotating-word ${className}`}>
      {words[0]}
    </span>
  );
}
