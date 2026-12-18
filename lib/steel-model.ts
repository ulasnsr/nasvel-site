/*
 * Ana sayfadaki CCT aracı için şematik çelik modeli.
 * Öğretici ve kaba ön tahmin amaçlıdır: gerçek bir alaşım için hesap değildir.
 * Gerçek hesap döküm analiziyle Thermo-Calc ve ANSYS'te yapılır, laboratuvarda ölçülerek doğrulanır.
 *
 * Kullanılan yaklaşımlar (kaynaklar ve sınırlar: docs/arastirma-standartlar-ve-cct-modeli.md):
 * - Tam martenzit sertliği: HRC ≈ 20 + 60·√C (C ağ.%), en çok 66 HRC. İkincil kaynaklar Hodge & Orehoski'ye
 *   (Trans. AIME 167, 1946) dayandırır, orijinalde doğrulanamadı. %0,6 C üstünde kalıntı östenit artar ve
 *   sertlik düz kalmaz, tepe yapar. Buradaki düz tavan bunu basitleştirir.
 * - Martenzit başlangıç sıcaklığı: Ms ≈ 539 − 423·C. Andrews (1965) doğrusal formülünün yalnızca karbon terimi.
 *   Tam hâli: 539 − 423C − 30,4Mn − 17,7Ni − 12,1Cr − 7,5Mo. Andrews verisi %0,6 C'ye kadardır.
 * - Soğuma hızı, 800 → 500 °C arasının ortalaması: v = 300 / t8/5 (t8/5 tanımı EN 1011-2).
 * - %0,6 C üstü (VALIDATED_CARBON_MAX) formüllerin kapsamı dışıdır. Arayüz bu bölgede uyarı gösterir.
 */

export const logistic = (v: number, center: number, width: number) => 1 / (1 + Math.exp(-(v - center) / width));

/** Sunucu ile tarayıcı son ondalıkta farklı hesaplayabildiği için ekrandaki her sayı yuvarlanır. */
export const round1 = (v: number) => Math.round(v * 10) / 10;

/** Türkçe ondalık: 10'dan küçükse bir basamak, virgülle. */
export const formatRate = (v: number) => (v < 10 ? v.toFixed(1).replace(".", ",") : Math.round(v).toString());

/* ---------- 1. Karbon + soğuma hızı → mikroyapı (CCT aracı) ---------- */

export const CARBON_MIN = 0.2;
export const CARBON_MAX = 0.8;
/** Andrews Ms verisinin ve sertlik yaklaşımının geçerli olduğu üst sınır. Üstü dış değerleme (tahmin). */
export const VALIDATED_CARBON_MAX = 0.6;

/** Karbon arttıkça dönüşüm burunları sağa (daha uzun süreye) kayar. */
export const hardenabilityShift = (carbon: number) => 10 ** (1.0 * (carbon - 0.4));

export const msTemperature = (carbon: number) => 539 - 423 * carbon;

export const martensiteHrc = (carbon: number) => Math.min(66, 20 + 60 * Math.sqrt(carbon));

export type Microstructure = {
  martensite: number;
  bainite: number;
  ferritePearlite: number;
  /** Rockwell C. 20'nin altı HRC ölçeğinin dışıdır. */
  hrc: number;
  crack: "yok" | "dikkat" | "risk";
};

export function microstructure(carbon: number, rate: number): Microstructure {
  const t85 = 300 / rate;
  const f = hardenabilityShift(carbon);
  const v = Math.log10(t85);
  const ferritePearlite = logistic(v, Math.log10(90 * f), 0.18);
  const rest = 1 - ferritePearlite;
  const bainite = rest * logistic(v, Math.log10(7 * f), 0.16);
  const martensite = Math.max(0, rest - bainite);

  const hM = martensiteHrc(carbon);
  // Faz oranına göre ağırlıklı sertlik fikri Maynier vd. (1978) yaklaşımına benzer. Katsayılar ise şematiktir,
  // Maynier'in katsayıları değildir: beynit martenzit ile perlit arasında kalacak şekilde seçildi.
  const hB = 0.55 * hM + 5;
  const hFP = 6 + 20 * carbon;
  const hrc = martensite * hM + bainite * hB + ferritePearlite * hFP;

  // Su verme çatlağı: karbonu yüksek, büyük oranda martenzite dönmüş ve hızlı soğutulmuş parça.
  // İkincil kaynaklar suda yaklaşık %0,35 C ve üstünü riskli sayar. Eşikler bu aralığa göre seçildi.
  // Model parça geometrisini, kesit kalınlığını ve soğutma ortamını hesaba katmaz.
  let crack: Microstructure["crack"] = "yok";
  if (martensite >= 0.5 && carbon >= 0.45) crack = "risk";
  else if (martensite >= 0.7 && carbon >= 0.35) crack = "dikkat";

  return { martensite, bainite, ferritePearlite, hrc, crack };
}
