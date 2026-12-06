import type { ReactNode } from "react";
import { showUnverified, verified, type VerifiedKey } from "@/lib/verification";

/**
 * Doğrulanmamış içerik: geliştirmede önizleme için işaretsiz gösterilir,
 * canlı sitede doğrulanana kadar hiç işlenmez (lib/verification.ts).
 */
export function Unverified({ item, children }: { item: VerifiedKey; children: ReactNode }) {
  if (verified[item] || showUnverified) return children;
  return null;
}
