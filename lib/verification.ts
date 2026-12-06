/**
 * NASVEL tarafından henüz doğrulanmamış içerikler.
 * Bir bilgi doğrulandığında ilgili alanı `true` yapın; içerik canlı sitede görünür.
 * Doğrulanmamış içerik yalnızca geliştirme ortamında, işaretli olarak gösterilir.
 */
export const verified = {
  /** lib/content.ts → inHouseTests: test adları ve standart numaraları */
  inHouseTests: false,
  /** lib/content.ts → partnerTests: anlaşmalı laboratuvarlarda yapılan testler */
  partnerTests: false,
  /** lib/site.ts → quoteResponse: teklif dönüş süresi */
  quoteResponse: false,
  /** lib/content.ts → sectors: hizmet verilen sektörler */
  sectors: false,
} as const;

export type VerifiedKey = keyof typeof verified;

export const showUnverified = process.env.NODE_ENV === "development";

export function isVisible(key: VerifiedKey) {
  return verified[key] || showUnverified;
}
