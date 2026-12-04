import Image from "next/image";
import Link from "next/link";
import {
  customerQuestions,
  inHouseTests,
  processSteps,
  sectors,
  services,
} from "@/lib/content";
import { site } from "@/lib/site";
import { ButtonLink, Marker, QuoteBand } from "@/components/ui";

const sampleReport = [
  ["Sertlik HV10", "312 ± 4"],
  ["Rm (MPa)", "1 040"],
  ["Rp0,2 (MPa)", "905"],
  ["A (%)", "14,5"],
];

export default function HomePage() {
  return (
    <>
      <Intro />
      <Questions />
      <Laboratory />
      <ServiceIndex />
      <Process />
      <Sectors />
      <QuoteBand
        title="Elinizde bir parça, bir soru ya da bir şartname varsa başlayabiliriz."
        text={`Formu doldurun, ${site.quoteResponse} test planı ve fiyatla dönelim. Neye ihtiyacınız olduğundan emin değilseniz, bunu da yazmanız yeterli.`}
      />
    </>
  );
}

function Intro() {
  return (
    <section className="overflow-hidden border-b border-line">
      <div className="shell grid gap-12 pt-12 pb-16 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="lg:col-span-6 lg:pt-10">
          <Marker>Malzeme laboratuvarı ve mühendislik danışmanlığı</Marker>
          <h1 className="mt-7 text-display font-semibold">
            Malzemeyi ölçüyoruz. Sonucun ne anlama geldiğini de yazıyoruz.
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-steel">
            Nasvel, sanayi kuruluşları için metalik malzeme testi, hasar analizi ve
            malzeme danışmanlığı yapan bir mühendislik firması. Testlerin büyük
            bölümü kendi laboratuvarımızda yapılıyor. Rapor ise yalnızca bir değer
            tablosu değil; kararınızı verebilmeniz için gereken yorumu da içeriyor.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/teklif-al">Teklif al</ButtonLink>
            <ButtonLink href="/laboratuvar" variant="outline">
              Laboratuvarı inceleyin
            </ButtonLink>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="label-mono text-steel">Teklif</dt>
              <dd className="mt-1 font-medium">{site.quoteResponse}</dd>
            </div>
            <div>
              <dt className="label-mono text-steel">Test</dt>
              <dd className="mt-1 font-medium">Kendi laboratuvarımızda</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="label-mono text-steel">Rapor</dt>
              <dd className="mt-1 font-medium">Ölçüm ve yorum birlikte</dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper-2 sm:aspect-[5/4] lg:aspect-[4/5] lg:-mr-24 lg:w-[calc(100%+6rem)]">
            <Image
              src="/images/photos/lab-microscope-focus.jpg"
              alt="Laboratuvarda mikroskobun odağını ayarlayan bir teknisyenin eli"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <figure className="relative -mt-20 ml-4 w-[17rem] border border-line bg-white p-5 shadow-[0_1px_0_rgba(38,41,56,0.08),0_18px_40px_-24px_rgba(38,41,56,0.45)] sm:ml-8 lg:absolute lg:bottom-10 lg:-left-14 lg:mt-0 lg:ml-0">
            <figcaption className="flex items-baseline justify-between border-b border-line pb-3">
              <span className="label-mono text-steel">Numune N-0418</span>
              <span className="label-mono text-orange-ink">42CrMo4 · Q+T</span>
            </figcaption>
            <table className="mt-3 w-full font-mono text-[0.8rem]">
              <caption className="sr-only">Örnek rapor satırları</caption>
              <tbody>
                {sampleReport.map(([label, value]) => (
                  <tr key={label} className="border-b border-dashed border-line last:border-0">
                    <th scope="row" className="py-1.5 text-left font-normal text-steel">
                      {label}
                    </th>
                    <td className="py-1.5 text-right tabular-nums">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-[0.8rem] leading-snug text-steel">
              Rm, şartname alt sınırına yakın. Isıl işlem kayıtları istendi.
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="bg-paper-2" aria-labelledby="sorular-baslik">
      <div className="shell grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Marker>Nereden başlanır</Marker>
            <h2 id="sorular-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
              Çoğu iş bir soruyla başlar.
            </h2>
            <p className="mt-5 max-w-xs text-steel">
              Hangi testin gerektiğini bilmeniz gerekmiyor. Sorunu anlatın, gerisini
              birlikte planlarız.
            </p>
          </div>
        </div>

        <ol className="border-t border-ink/15 md:col-span-7 md:col-start-6">
          {customerQuestions.map((item, index) => (
            <li key={item.question} className="border-b border-ink/15">
              <Link
                href={item.href}
                className="group grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 py-6 transition-colors hover:bg-white/60 sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline sm:px-3"
              >
                <span className="label-mono text-steel">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug md:text-xl">“{item.question}”</span>
                <span className="col-start-2 label-mono text-orange-ink sm:col-start-3 sm:text-right">
                  {item.answer}
                  <span aria-hidden="true" className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Laboratory() {
  return (
    <section className="bg-ink text-paper" aria-labelledby="lab-baslik">
      <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[3/4]">
            <Image
              src="/images/photos/lab-workbench.jpg"
              alt="Mikroskop ve ölçüm cihazlarının bulunduğu laboratuvar tezgâhı"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="label-mono mt-3 text-steel-light">Temsilî görsel</p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <Marker tone="light">Laboratuvar</Marker>
          <h2 id="lab-baslik" className="mt-6 text-3xl font-semibold md:text-[2.6rem]">
            Numuneniz başka bir yere gönderilmiyor.
          </h2>
          <div className="mt-6 max-w-lg space-y-4 text-steel-light">
            <p>
              Mekanik testleri, sertlik ölçümlerini ve metalografiyi kendi
              laboratuvarımızda yapıyoruz. Numune kabulünden rapora kadar her adımı
              aynı ekip yürütüyor.
            </p>
            <p>
              Beklenmedik bir sonuç çıktığında aynı numuneye dönüp yeniden bakabiliyoruz.
              Dışarıya iş gönderen bir aracıda bu çoğu zaman mümkün olmaz.
            </p>
          </div>

          <ul className="mt-10 border-t border-line-dark">
            {inHouseTests.slice(0, 5).map((test) => (
              <li
                key={test.name}
                className="grid gap-1 border-b border-line-dark py-3.5 sm:grid-cols-[1fr_auto] sm:gap-6"
              >
                <span className="font-medium text-paper">{test.name}</span>
                <span className="font-mono text-[0.8rem] text-steel-light">{test.standards}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="/laboratuvar" variant="outline-light">
              Tüm test listesi
            </ButtonLink>
            <p className="max-w-xs text-sm text-steel-light">
              SEM, kimyasal analiz gibi özel testler için anlaşmalı laboratuvarlarla
              çalışıyoruz.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceIndex() {
  return (
    <section aria-labelledby="hizmetler-baslik">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <Marker>Hizmetler</Marker>
            <h2 id="hizmetler-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
              Dört alanda çalışıyoruz.
            </h2>
          </div>
          <p className="text-steel md:col-span-4 md:col-start-9">
            Birçok iş bunlardan birden fazlasını kapsar. Örneğin bir hasar analizi
            çoğu zaman malzeme önerisiyle sonuçlanır.
          </p>
        </div>

        <ul className="mt-12 border-t border-ink">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-line">
              <Link
                href={`/hizmetler#${service.slug}`}
                className="group relative grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-0.5 w-0 bg-orange transition-[width] duration-300 ease-snap group-hover:w-full"
                />
                <span className="label-mono text-steel md:col-span-1 md:pt-2">{service.code}</span>
                <h3 className="text-2xl font-semibold transition-transform duration-300 ease-snap group-hover:translate-x-1 md:col-span-5 md:text-[1.7rem]">
                  {service.title}
                </h3>
                <p className="text-steel md:col-span-5">{service.summary}</p>
                <span
                  aria-hidden="true"
                  className="hidden text-xl text-steel transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-orange-ink md:col-span-1 md:block md:text-right"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="border-y border-line bg-paper-2" aria-labelledby="surec-baslik">
      <div className="shell py-20 md:py-24">
        <div className="max-w-xl">
          <Marker>Süreç</Marker>
          <h2 id="surec-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
            Talepten rapora
          </h2>
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          {processSteps.map((step) => (
            <li key={step.code} className="relative border-l border-ink/20 pl-5 md:border-t md:border-l-0 md:pt-6 md:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-0 -left-[5px] block size-2.5 bg-orange md:-top-[5px] md:left-0"
              />
              <p className="label-mono text-steel">Adım {step.code}</p>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-[0.98rem] text-steel">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Sectors() {
  const [lead, ...rest] = sectors;
  return (
    <section aria-labelledby="sektorler-baslik">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <Marker>Sektörler</Marker>
            <h2 id="sektorler-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
              Malzemenin hata kaldırmadığı yerler
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Link href={`/sektorler#${lead.slug}`} className="group lg:col-span-7">
            <div className="relative aspect-[16/11] overflow-hidden bg-paper-2">
              <Image
                src={lead.photo.src}
                alt={lead.photo.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-700 ease-snap group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="mt-5 text-2xl font-semibold">{lead.title}</h3>
            <p className="mt-2 max-w-md text-steel">{lead.lead}</p>
          </Link>

          <ul className="divide-y divide-line border-y border-line lg:col-span-5 lg:self-end">
            {rest.map((sector) => (
              <li key={sector.slug}>
                <Link
                  href={`/sektorler#${sector.slug}`}
                  className="group grid grid-cols-[6.5rem_1fr] items-center gap-5 py-5"
                >
                  <div className="relative aspect-square overflow-hidden bg-paper-2">
                    <Image
                      src={sector.photo.src}
                      alt=""
                      fill
                      sizes="104px"
                      className="object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold transition-colors group-hover:text-orange-ink">
                      {sector.title}
                    </h3>
                    <p className="mt-1 text-[0.95rem] leading-snug text-steel">{sector.lead}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
