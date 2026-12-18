import type { Metadata } from "next";
import QuoteForm from "@/components/quote-form";
import { Marker } from "@/components/ui";
import { quoteResponsePhrase, site, openGraphBase } from "@/lib/site";

const description =
  "Malzeme tasarımı, süreç optimizasyonu, dijital ikiz veya yazılım için teklif isteyin. Hedefinizi anlatın, hesap ve doğrulama planıyla dönelim.";

export const metadata: Metadata = {
  title: "Teklif iste",
  description,
  alternates: { canonical: "/teklif-al" },
  openGraph: { ...openGraphBase, title: "Teklif iste · Nasvel", description, url: "/teklif-al" },
};

const helpful = [
  "Malzemenin bileşimi ya da sertifikası",
  "Teknik resim ya da parça fotoğrafı",
  "Proses parametreleri (ısıl işlem, kaynak, döküm)",
  "Elinizdeki ölçüm verisi ya da hesap dosyaları",
];

export default function QuotePage() {
  return (
    <div className="shell grid gap-14 pt-12 pb-24 md:pt-16 lg:grid-cols-12 lg:gap-8">
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-36">
          <Marker no="01" />
          <h1 className="mt-6 text-display">Hedefinizi anlatın.</h1>
          <p className="mt-5 text-lg text-steel">
            Formu doldurmanız yaklaşık üç dakika sürer. Talebinizi aldıktan sonra{" "}
            {quoteResponsePhrase}hangi hesapların ve ölçümlerin gerektiğini, süreyi ve fiyatı
            yazılı olarak iletiriz.
          </p>

          <div className="mt-10 border-t border-ink pt-4">
            <h2 className="kicker text-steel">Teklifi hızlandıran bilgiler</h2>
            <ul className="mt-4 space-y-2.5">
              {helpful.map((item) => (
                <li key={item} className="flex gap-3 text-[0.98rem]">
                  <span aria-hidden="true" className="mt-[0.7em] block h-px w-3 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-10 border-t border-ink pt-4 text-[0.95rem] text-steel">
            Formu kullanmak istemiyorsanız doğrudan{" "}
            <a href={`mailto:${site.email}`} className="link-underline font-medium text-ink">
              {site.email}
            </a>{" "}
            adresine yazabilirsiniz.
          </p>
        </div>
      </aside>

      <section aria-label="Teklif formu" className="lg:col-span-7 lg:col-start-6">
        <p className="mb-10 text-sm text-steel">
          <span className="text-accent-ink">*</span> ile işaretli alanlar zorunlu.
        </p>
        <QuoteForm />
      </section>
    </div>
  );
}
