import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/content";
import { PageIntro, QuoteBand } from "@/components/ui";

const description =
  "Mekanik test, metalografi, hasar analizi, malzeme seçimi, Ar-Ge karakterizasyonu ve tedarikçi kalitesi. Her hizmetin kapsamı ve teslim edilen çıktı.";

export const metadata: Metadata = {
  title: "Hizmetler",
  description,
  alternates: { canonical: "/hizmetler" },
  openGraph: { title: "Hizmetler · Nasvel", description, url: "/hizmetler" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Ne yapıyoruz, sonunda elinize ne geçiyor"
        lead={
          <p>
            Dört hizmet alanı, ama tek bir yaklaşım: önce sorunu anlamak, sonra
            ölçmek, en son yorumlamak. Her başlığın altında kapsamı ve teslim
            ettiğimiz çıktıyı bulabilirsiniz.
          </p>
        }
      />

      <div className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
        <nav aria-label="Hizmetler içindekiler" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-36 space-y-1 border-l border-line">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="-ml-px flex gap-3 border-l-2 border-transparent py-2 pl-4 text-[0.95rem] text-steel transition-colors hover:border-accent hover:text-ink"
                >
                  <span className="label-caps pt-0.5">{service.code}</span>
                  {service.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-24 lg:col-span-8 lg:col-start-5 md:space-y-32">
          {services.map((service, index) => (
            <article
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-baslik`}
              className="scroll-mt-36"
            >
              <p className="label-caps text-accent-ink">{service.code}</p>
              <h2 id={`${service.slug}-baslik`} className="mt-3 text-3xl font-semibold md:text-[2.4rem]">
                {service.title}
              </h2>

              <div className="mt-8 grid gap-8 md:grid-cols-8 md:items-start">
                <div
                  className={`relative aspect-[4/3] overflow-hidden bg-paper-2 md:col-span-4 ${index % 2 ? "md:order-2" : ""}`}
                >
                  <Image
                    src={service.photo.src}
                    alt={service.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4 leading-relaxed md:col-span-4">
                  {service.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-8">
                <div className="md:col-span-4">
                  <h3 className="label-caps text-steel">Kapsam</h3>
                  <ul className="mt-4 space-y-2.5">
                    {service.scope.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7em] block h-px w-3 shrink-0 bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-4">
                  <h3 className="label-caps text-steel">Teslim ettiğimiz</h3>
                  <p className="mt-4 border-l-2 border-accent bg-white px-5 py-4">{service.output}</p>
                  {service.slug === "malzeme-testleri" && (
                    <Link
                      href="/laboratuvar"
                      className="link-underline mt-4 inline-block font-medium text-accent-ink"
                    >
                      Laboratuvardaki test listesine bakın
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <QuoteBand
        title="Hangi hizmetin size uyduğundan emin değil misiniz?"
        text="Formda “Emin değilim” seçeneğini işaretleyip durumu anlatın. Test planını biz önerelim."
      />
    </>
  );
}
