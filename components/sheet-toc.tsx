"use client";

import { useEffect, useState } from "react";

type Item = { id: string; no: string; title: string };

export default function SheetToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        const first = items.find((item) => visible.has(item.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    for (const item of items) {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <ol>
      {items.map((item) => (
        <li key={item.id} className="border-b border-line">
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            className="grid grid-cols-[2rem_1fr] gap-2 py-3 text-[0.95rem] text-steel transition-colors hover:bg-white hover:text-ink aria-[current=location]:font-semibold aria-[current=location]:text-ink"
          >
            <span className="font-mono text-caption text-accent-ink">{item.no}</span>
            {item.title}
          </a>
        </li>
      ))}
    </ol>
  );
}
