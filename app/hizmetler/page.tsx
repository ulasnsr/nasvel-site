import type { Metadata } from "next";
import { openGraphBase } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { services, software, type Service } from "@/lib/content";
import SheetToc from "@/components/sheet-toc";
import { IntroAside, PageIntro, QuoteBand, SheetHead } from "@/components/ui";

const description =
  "Yeni malzeme keşfi ve tasarımı, malzeme karakterizasyonu ve dijital ikizler, üretim süreci optimizasyonu, yazılım geliştirme ve danışmanlık. Her hizmetin kapsamı ve teslim edilen çıktı.";

export const metadata: Metadata = {
  title: "Hizmetler",
  description,
  alternates: { canonical: "/hizmetler" },
  openGraph: { ...openGraphBase, title: "Hizmetler · Nasvel", description, url: "/hizmetler" },
};

const sheetNo = (index: number) => String(index + 2).padStart(2, "0");

export default function ServicesPage() {
  const main = services.filter((service) => service.featured);
  const secondary = services.filter((service) => !service.featured);
  const ordered = [...main, ...secondary];

  return (
    <>
      <PageIntro
        title="Hesaplıyoruz, sonra ölçerek doğruluyoruz"
        lead={
          <p>
            Hizmetlerimizin hepsi aynı fikre dayanıyor: deneme–yanılmayı hesapla kısaltmak, hesabı
            laboratuvarda doğrulamak. Her başlığın altında kapsamı ve teslim ettiğimiz çıktıyı
            bulabilirsiniz.
          </p>
        }
        aside={
          <IntroAside label="Kullandığımız yazılımlar">
            <ul className="flex flex-wrap gap-2">
              {software.map((name) => (
                <li
                  key={name}
                  translate="no"
                  className="rounded-[0.375rem] border border-paper/25 bg-paper/5 px-3 py-1.5 font-mono text-small text-paper"
                >
                  {name}
                </li>
              ))}
            </ul>
          </IntroAside>
        }
      />

      <div className="shell grid gap-12 py-section lg:grid-cols-12 lg:gap-8 lg:py-section-lg">
        <nav aria-label="Hizmetler içindekiler" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-32 border-t-2 border-ink">
            <p className="sr-only">Pafta listesi</p>
            <SheetToc
              items={ordered.map((service, index) => ({ id: service.slug, no: sheetNo(index), title: service.title }))}
            />
          </div>
        </nav>

        <div className="space-y-24 lg:col-span-8 lg:col-start-5 md:space-y-32">
          {main.map((service, index) => (
            <ServiceArticle key={service.slug} service={service} no={sheetNo(index)} flip={index % 2 === 1} />
          ))}

          {secondary.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-baslik`}
              className="scroll-mt-32"
            >
              <SheetHead no={sheetNo(main.length + index)} />
              <h2 id={`${service.slug}-baslik`} className="mt-6 text-h2">
                {service.title}
              </h2>
              <div className="mt-4 max-w-copy space-y-3 text-steel">
                <p>{service.summary}</p>
                {service.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <QuoteBand
        animated
        title="Hangi hizmetin size uyduğundan emin değil misiniz?"
        text="Formda “Emin değilim” seçeneğini işaretleyip hedefinizi anlatın. Hesap ve doğrulama planını biz önerelim."
      />
    </>
  );
}

function ServiceArticle({ service, no, flip }: { service: Service; no: string; flip: boolean }) {
  return (
    <article id={service.slug} aria-labelledby={`${service.slug}-baslik`} className="scroll-mt-32">
      <SheetHead no={no} />
      <h2 id={`${service.slug}-baslik`} className="mt-6 text-display">
        {service.title}
      </h2>

      {service.photo ? (
        <div className="mt-8 grid gap-8 md:grid-cols-8 md:items-start">
          <figure className={`md:col-span-4 ${flip ? "md:order-2" : ""}`}>
            <div className="relative aspect-[4/3] photo-grade overflow-hidden rounded-[0.875rem] bg-paper-2">
              <Image
                src={service.photo.src}
                alt={service.photo.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
          <div className="space-y-4 leading-relaxed md:col-span-4">
            {service.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 max-w-copy space-y-4 leading-relaxed">
          {service.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      )}

      <dl className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="bubble bg-[#f1f3f5] p-7 md:p-8">
          <dt className="kicker text-steel">Kapsam</dt>
          <dd>
            <ul className="mt-4 space-y-2.5">
              {service.scope.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] block h-px w-3 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div className="bubble p-7 md:p-8">
          <dt className="kicker text-steel">Teslim ettiğimiz</dt>
          <dd className="mt-4">
            <p>{service.output}</p>
            {service.slug === "karakterizasyon-dijital-ikiz" && (
              <Link href="/laboratuvar" className="link-underline mt-4 inline-block font-medium text-accent-ink">
                Laboratuvardaki ölçüm listesine bakın
              </Link>
            )}
          </dd>
        </div>
      </dl>
    </article>
  );
}
