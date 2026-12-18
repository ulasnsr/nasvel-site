/**
 * Sitedeki sürekli hareketlerin (perlit, dönen kelime, döngüler, eş-sıcaklık) ortak durdurma anahtarı.
 * Sistem ayarında "hareketi azalt" açıksa ya da ziyaretçi duraklat düğmesine bastıysa hareket durur.
 * Tercih tarayıcıda saklanır, sayfa değişse de korunur.
 */

const KEY = "nasvel-motion-paused";
const EVENT = "nasvel:motion";
const REDUCE = "(prefers-reduced-motion: reduce)";

export function isMotionPaused() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function setMotionPaused(paused: boolean) {
  try {
    if (paused) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {
    // Depolama kapalıysa tercih yalnız bu sayfada geçerli olur
  }
  document.documentElement.toggleAttribute("data-motion-paused", paused);
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeMotion(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** matchMedia gibi davranır: `matches` true ise hareket durmalı, `change` iki kaynaktan da gelir. */
export function stillMotion() {
  const media = window.matchMedia(REDUCE);
  return {
    get matches() {
      return media.matches || isMotionPaused();
    },
    addEventListener(_type: "change", callback: () => void) {
      media.addEventListener("change", callback);
      window.addEventListener(EVENT, callback);
    },
    removeEventListener(_type: "change", callback: () => void) {
      media.removeEventListener("change", callback);
      window.removeEventListener(EVENT, callback);
    },
  };
}
