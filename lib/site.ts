import { isVisible } from "@/lib/verification";

export const site = {
  name: "Nasvel",
  legalName: "NASVEL Mühendislik, Danışmanlık Hizmetleri ve Tic. Ltd. Şti.",
  slogan: "Precision in every piece",
  url: "https://www.nasvel.com",
  email: "info@nasvel.com",
  description:
    "Nasvel, metalik malzemeler için mekanik test, metalografi, hasar analizi, malzeme danışmanlığı ve tedarikçi kalitesi hizmetleri veren bir mühendislik firmasıdır.",
  quoteResponse: "iki iş günü içinde",
} as const;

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
