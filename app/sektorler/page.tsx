import type { Metadata } from "next";
import Image from "next/image";
import { sectors } from "@/lib/content";
import { PageIntro, QuoteBand } from "@/components/ui";

const description =
  "Sivil havacılık, savunma, denizcilik ve endüstriyel üretim için malzeme testi, hasar analizi ve malzeme danışmanlığı.";

export const metadata: Metadata = {
  title: "Sektörler",
  description,
  alternates: { canonical: "/sektorler" },
  openGraph: { title: "Sektörler · Nasvel", description, url: "/sektorler" },
};

const layouts = [
  { photo: "lg:col-span-7", text: "lg:col-span-4 lg:col-start-9", aspect: "aspect-[3/2]" },
  { photo: "lg:col-span-5 lg:col-start-8 lg:row-start-1", text: "lg:col-span-5 lg:col-start-1 lg:row-start-1", aspect: "aspect-[4/5]" },
  { photo: "lg:col-span-8", text: "lg:col-span-3 lg:col-start-10", aspect: "aspect-[16/9]" },
  { photo: "lg:col-span-6 lg:col-start-7 lg:row-start-1", text: "lg:col-span-5 lg:row-start-1", aspect: "aspect-[4/3]" },
];

export default function SectorsPage() {
  return (
    <>
      <PageIntro
        marker="Sektörler"
        title="Farklı sektörler, benzer sorular"
        lead={
          <p>
            Bir uçak parçası ile bir makine mili aynı şartnameye tabi değil, ama
            karşılaşılan soru çoğu zaman aynı: bu malzeme bu işi kaldırır mı?
            Aşağıda en sık çalıştığımız alanları ve oradaki tipik işleri bulabilirsiniz.
          </p>
        }
      />

      <div className="shell space-y-24 py-16 md:space-y-32 md:py-24">
        {sectors.map((sector, index) => {
          const layout = layouts[index % layouts.length];
          return (
            <article
              key={sector.slug}
              id={sector.slug}
              aria-labelledby={`${sector.slug}-baslik`}
              className="grid scroll-mt-36 gap-8 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <div className={`relative overflow-hidden bg-paper-2 ${layout.aspect} ${layout.photo}`}>
                <Image
                  src={sector.photo.src}
                  alt={sector.photo.alt}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className={layout.text}>
                <p className="label-mono text-orange-ink">{String(index + 1).padStart(2, "0")} / {String(sectors.length).padStart(2, "0")}</p>
                <h2 id={`${sector.slug}-baslik`} className="mt-3 text-3xl font-semibold md:text-4xl">
                  {sector.title}
                </h2>
                <p className="mt-4 text-lg font-medium">{sector.lead}</p>
                <p className="mt-4 text-steel">{sector.body}</p>
                <h3 className="label-mono mt-8 text-steel">Tipik işler</h3>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {sector.topics.map((topic) => (
                    <li key={topic} className="py-2.5">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      <QuoteBand
        title="Sektörünüz listede yok mu?"
        text="Metalik bir parça ve bir soru varsa büyük ihtimalle yardımcı olabiliriz. Durumu anlatın, açıkça söyleyelim."
      />
    </>
  );
}
