import { isVisible } from "@/lib/verification";

export const site = {
  name: "Nasvel",
  legalName: "NASVEL Mühendislik, Danışmanlık Hizmetleri ve Tic. Ltd. Şti.",
  slogan: "Precision in every piece",
  url: "https://www.nasvel.com",
  email: "info@nasvel.com",
  description:
    "Nasvel, yeni malzemeleri ve üretim süreçlerini hesapla tasarlayan, sonucu kendi laboratuvarında doğrulayan bir hesaplamalı malzeme mühendisliği firmasıdır.",
  quoteResponse: "iki iş günü içinde",
} as const;

/**
 * Alt sayfaların openGraph ayarı kök ayarı tamamen ezer: site adı, dil ve paylaşım görseli kaybolur.
 * Bu yüzden ortak alanlar her sayfada yeniden verilir.
 */
export const openGraphBase = {
  type: "website" as const,
  locale: "tr_TR",
  siteName: site.name,
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
};

/** Doğrulanana kadar canlı sitede teklif süresi vaadi verilmez. */
export const quoteResponsePhrase = isVisible("quoteResponse") ? `${site.quoteResponse} ` : "";

/**
 * Şirket kuruluşu tamamlandığında doldurulacak bilgiler.
 * Boş bırakılan alanlar sitede gösterilmez.
 */
type LegalField =
  | "phone"
  | "address"
  | "city"
  | "mersisNo"
  | "tradeRegistryNo"
  | "taxOffice"
  | "taxNo"
  | "kep";

export const legal: Record<LegalField, string> = {
  phone: "",
  address: "",
  city: "İzmir",
  mersisNo: "",
  tradeRegistryNo: "",
  taxOffice: "",
  taxNo: "",
  kep: "",
};

export const legalRows = [
  { label: "Telefon", value: legal.phone },
  { label: "Adres", value: legal.address },
  { label: "MERSİS No", value: legal.mersisNo },
  { label: "Ticaret Sicil No", value: legal.tradeRegistryNo },
  { label: "Vergi Dairesi", value: legal.taxOffice },
  { label: "Vergi No", value: legal.taxNo },
  { label: "KEP", value: legal.kep },
].filter((row) => row.value.trim() !== "");

export const mainNav = [
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/laboratuvar", label: "Laboratuvar" },
  { href: "/sektorler", label: "Sektörler" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
] as const;

/**
 * Sosyal medya hesapları. Adres boşken ikon soluk görünür ama bağlantı olmaz.
 * Hesap açılınca adresi yazmak yeterli.
 */
export const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: "" },
  { id: "instagram", label: "Instagram", href: "" },
  { id: "x", label: "X", href: "" },
  { id: "youtube", label: "YouTube", href: "" },
  { id: "facebook", label: "Facebook", href: "" },
] as const;
