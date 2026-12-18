import type { Metadata } from "next";
import { openGraphBase } from "@/lib/site";
import Image from "next/image";
import { sectors } from "@/lib/content";
import { IntroAside, Marker, PageIntro, QuoteBand } from "@/components/ui";

const description =
  "Endüstriyel üretim, sivil havacılık, savunma sanayi ve denizcilik için malzeme tasarımı, süreç hesabı ve laboratuvar doğrulaması.";

export const metadata: Metadata = {
  title: "Sektörler",
  description,
  alternates: { canonical: "/sektorler" },
  openGraph: { ...openGraphBase, title: "Sektörler · Nasvel", description, url: "/sektorler" },
};

const layouts = [
  { photo: "lg:col-span-7", text: "lg:col-span-4 lg:col-start-9", aspect: "aspect-[3/2]" },
  { photo: "lg:col-span-5 lg:col-start-8 lg:row-start-1", text: "lg:col-span-5 lg:col-start-1 lg:row-start-1", aspect: "aspect-[4/5]" },
  { photo: "lg:col-span-5", text: "lg:col-span-5 lg:col-start-7", aspect: "aspect-[4/5]" },
  { photo: "lg:col-span-6 lg:col-start-7 lg:row-start-1", text: "lg:col-span-5 lg:row-start-1", aspect: "aspect-[4/3]" },
];

const no = (index: number) => String(index + 2).padStart(2, "0");

export default function SectorsPage() {
  return (
    <>
      <PageIntro
        title="Farklı sektörler, benzer sorular"
        lead={
          <p>
            Bir uçak parçası ile bir makine mili aynı şartnameye tabi değil, ama
            karşılaşılan soru çoğu zaman aynı: bu malzeme bu işi kaldırır mı?
            Aşağıda hizmet verdiğimiz alanları ve oradaki tipik işleri bulabilirsiniz.
          </p>
        }
        aside={
          <IntroAside label="Alanlar">
            <ul className="space-y-1.5">
              {sectors.map((sector) => (
                <li key={sector.slug}>
                  <a href={`#${sector.slug}`} className="text-paper/85 transition-colors hover:text-accent">
                    {sector.title}
                  </a>
                </li>
              ))}
            </ul>
          </IntroAside>
        }
      />

      <div className="shell space-y-20 py-section md:space-y-28 lg:py-section-lg">
        {sectors.map((sector, index) => {
          const layout = layouts[index % layouts.length];
          return (
            <article
              key={sector.slug}
              id={sector.slug}
              aria-labelledby={`${sector.slug}-baslik`}
              className="grid scroll-mt-32 gap-8 border-t border-ink pt-3 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              <figure className={`${layout.photo} lg:mt-6`}>
                <div className={`relative photo-grade overflow-hidden rounded-[0.875rem] bg-paper-2 ${layout.aspect}`}>
                  <Image
                    src={sector.photo.src}
                    alt={sector.photo.alt}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </figure>
              <div className={`${layout.text} lg:mt-6`}>
                <Marker no={no(index)} />
                <h2 id={`${sector.slug}-baslik`} className="mt-5 text-h1">
                  {sector.title}
                </h2>
                <p className="mt-4 text-lg font-medium">{sector.lead}</p>
                <p className="mt-4 text-steel">{sector.body}</p>
                <h3 className="kicker mt-8 text-steel">Tipik işler</h3>
                <ul className="mt-3 border-y border-alert">
                  {sector.topics.map((topic) => (
                    <li key={topic} className="flex gap-3 border-b border-line py-2.5 last:border-b-0">
                      <span aria-hidden="true" className="mt-[0.75em] block h-px w-3 shrink-0 bg-accent" />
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
