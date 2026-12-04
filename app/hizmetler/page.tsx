import type { Metadata } from "next";
import Services from "@/components/Services";
import Sectors from "@/components/Sectors";

export const metadata: Metadata = {
  title: "Hizmetler | Nasvel",
  description:
    "Malzeme testleri ve karakterizasyon, malzeme danışmanlığı, Ar-Ge ve ürün geliştirme, kalite ve tedarikçi kalitesi hizmetleri.",
  openGraph: {
    title: "Hizmetler | Nasvel",
    description:
      "Malzeme testleri ve karakterizasyon, malzeme danışmanlığı, Ar-Ge ve ürün geliştirme, kalite ve tedarikçi kalitesi hizmetleri.",
    url: "https://www.nasvel.com/hizmetler",
    siteName: "Nasvel",
    locale: "tr_TR",
    type: "website",
  },
};

export default function HizmetlerPage() {
  return (
    <>
      <section className="bg-navy pt-32 pb-16 text-paper md:pt-40 md:pb-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-4 text-sm text-paper/60">Hizmetler</p>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Malzeme seçiminden üretime, mühendislik verisiyle desteklenen
            hizmetler.
          </h1>
        </div>
      </section>

      <section className="bg-paper-2 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Services />
        </div>
      </section>

      <Sectors />
    </>
  );
}
