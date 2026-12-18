"use client";

import { useEffect, useSyncExternalStore } from "react";
import { isMotionPaused, setMotionPaused, subscribeMotion } from "@/lib/motion";

/** Sitedeki sürekli hareketleri durdurup yeniden başlatan küçük düğme. */
export default function MotionToggle({ className = "" }: { className?: string }) {
  const paused = useSyncExternalStore(subscribeMotion, isMotionPaused, () => false);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-motion-paused", isMotionPaused());
  }, []);

  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      aria-label={paused ? "Arka plan hareketini başlat" : "Arka plan hareketini durdur"}
      title={paused ? "Hareketi başlat" : "Hareketi durdur"}
      className={`grid size-9 place-items-center rounded-full border border-paper/25 bg-ink/70 text-paper/80 backdrop-blur-sm transition-colors hover:border-paper/60 hover:text-paper motion-reduce:hidden ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
        {paused ? <path d="M3 1.5v9l7.5-4.5z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
      </svg>
    </button>
  );
}
