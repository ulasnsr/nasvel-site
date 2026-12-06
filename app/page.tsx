import Image from "next/image";
import Link from "next/link";
import { customerQuestions, inHouseTests, processSteps, sectors, services } from "@/lib/content";
import { isVisible } from "@/lib/verification";
import { Unverified } from "@/components/pending";
import HeroLattice from "@/components/hero-lattice";
import { ArrowIcon, ButtonLink, QuoteBand, SectionHeader, TextLink } from "@/components/ui";

/* Kurucu bölümü düzenlenene kadar gizli. Göstermek için true yapın. */
const SHOW_FOUNDER = false;

export default function HomePage() {
  return (
    <>
      <Hero />
      {SHOW_FOUNDER && <Founder />}
      <Questions />
      <Laboratory />
      <Process />
      <Sectors />
      <Assurance />
      <QuoteBand
        title="Teklif için parçayı ve ihtiyacınızı yazın."
        text={
          <p>
            Formu doldurun, test planı ve fiyatla dönelim. Ne istediğinizden emin değilseniz
            durumu anlatmanız yeterli.
          </p>
        }
      />
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="giris-baslik" className="relative isolate overflow-hidden hero-bg text-paper">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <HeroLattice className="absolute inset-0 -z-10" />

      <div className="shell flex flex-col pt-10 lg:min-h-[calc(100svh-4.5rem-6rem)] lg:pt-14">
        <div className="max-w-[46rem] pt-52 pb-16 pl-5 sm:pt-56 lg:my-auto lg:py-20 lg:pl-10">
          <h1 id="giris-baslik" className="text-hero">
            Malzemeyi ölçüyoruz. Sonucun ne anlama geldiğini de yazıyoruz.
          </h1>
          <p className="lead mt-7 max-w-xl text-paper/80">
            Metalik malzemeler için mekanik test, metalografi, hasar analizi ve malzeme
            danışmanlığı. Parçayı ve sorunu anlatın, test planı ve fiyatla dönelim.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="/teklif-al">Teklif iste</ButtonLink>
            <TextLink href="/laboratuvar#gonderim-baslik" tone="dark">
              Numune nasıl gönderilir?
            </TextLink>
          </div>
        </div>
      </div>

      <nav aria-label="Hizmet alanları" className="bg-stage-2">
        <ul className="shell grid sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.slug}
              className="border-b border-stage-2-line last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:first:border-l"
            >
              <Link
                href={`/hizmetler#${service.slug}`}
                className="group relative flex h-full items-start justify-between gap-4 px-5 py-5 transition-[background-color,box-shadow] duration-200 hover:bg-paper/[0.07] hover:shadow-[inset_0_0_0_1px_var(--color-accent)] lg:px-10 lg:py-7"
              >
                <span className="font-display text-lg leading-snug font-semibold [font-stretch:88%]">
                  {service.title}
                </span>
                <ArrowIcon className="mt-1.5 size-[1.15em] text-accent transition-transform duration-200 ease-snap group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

function Founder() {
  return (
    <section aria-labelledby="kurucu-baslik" className="border-b border-line">
      <div className="shell grid gap-10 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <h2 id="kurucu-baslik" className="text-h2 font-semibold">
            NASVEL&apos;i neden kurdum
          </h2>
          <div className="mt-6 max-w-copy space-y-4 text-body text-ink/85">
            <p>
              Ben Ulaş Nasır. 2025&apos;te metalurji ve malzeme mühendisliğinden mezun oldum.
              Kaynak mühendisiyim ve tahribatsız muayenede Seviye 3 sertifikalarım var.
            </p>
            <p>
              NASVEL&apos;i sektörde gördüğüm bir eksiklik yüzünden kurdum. Bir parça kırıldığında ya
              da bir malzemeden şüphelenildiğinde, testi yapan ile sonucu yorumlayan çoğu zaman
              aynı kişi olmuyor. Burada ikisini birlikte yapıyoruz. Numuneyi test ediyoruz ve
              sonucun parçanız için ne anlama geldiğini açıkça yazıyoruz.
            </p>
          </div>
        </div>

        <dl className="self-end text-small md:col-span-4 md:col-start-9">
          <div className="border-t border-ink py-3">
            <dt className="text-steel">Kurucu</dt>
            <dd className="font-semibold">Ulaş Nasır</dd>
          </div>
          <div className="border-t border-line py-3">
            <dt className="text-steel">Eğitim</dt>
            <dd className="font-semibold">Metalurji ve Malzeme Mühendisliği, 2025</dd>
          </div>
          <div className="border-t border-line py-3">
            <dt className="text-steel">Kaynak</dt>
            <dd className="font-semibold">Uluslararası Kaynak Mühendisi (IWE)</dd>
          </div>
          <div className="border-y border-line py-3">
            <dt className="text-steel">Tahribatsız muayene</dt>
            <dd className="font-semibold">NDT Seviye 3, EN ISO 9712</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="bg-paper-2" aria-labelledby="sorular-baslik">
      <div className="shell grid gap-10 py-section md:grid-cols-12 lg:py-section-lg">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <SectionHeader id="sorular-baslik" title="Bize en sık gelen sorular">
              <p>Hangi testi istediğinizi bilmeniz gerekmiyor. Sorunu anlatmanız yeterli.</p>
            </SectionHeader>
            <div className="mt-8">
              <TextLink href="/teklif-al">Sorunuzu yazın</TextLink>
            </div>
          </div>
        </div>

        <ul className="border-t border-ink/15 md:col-span-7 md:col-start-6">
          {customerQuestions.map((item) => (
            <li key={item.question} className="border-b border-ink/15">
              <Link
                href={item.href}
                className="group grid gap-y-2 border-l-2 border-transparent py-6 pl-4 transition-[background-color,border-color] duration-200 hover:border-accent hover:bg-white/70 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-x-6 sm:px-4"
              >
                <span className="text-lg leading-snug font-semibold md:text-xl">{item.question}</span>
                <span className="text-small font-semibold whitespace-nowrap text-accent-ink sm:text-right">
                  {item.answer}
                  <ArrowIcon className="ml-2 size-[1.15em] align-[-0.15em] text-accent transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Laboratory() {
  const showTests = isVisible("inHouseTests");
  const actions = (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <ButtonLink href="/laboratuvar" variant="outline-light">
        Laboratuvarı inceleyin
      </ButtonLink>
      <TextLink href="/laboratuvar#gonderim-baslik" tone="dark">
        Numune gönderme rehberi
      </TextLink>
    </div>
  );

  return (
    <section className="bg-ink text-paper" aria-labelledby="lab-baslik">
      <div
        className={`shell grid gap-12 py-section lg:grid-cols-12 lg:gap-8 ${showTests ? "lg:py-section-lg" : "lg:items-end"}`}
      >
        <div className={showTests ? "lg:col-span-5" : "lg:col-span-7"}>
          <SectionHeader id="lab-baslik" title="Testleri kendi laboratuvarımızda yapıyoruz" tone="dark">
            <p>
              Numune kabulünden rapora kadar süreç bizde kalır. Beklenmedik bir sonuç çıkarsa aynı
              numuneye dönüp yeniden bakabiliriz.
            </p>
            <p className="mt-4">
              Kendi laboratuvarımızda yapamadığımız testler için anlaşmalı laboratuvarlarla
              çalışırız. Bunu teklifte açıkça belirtiriz.
            </p>
          </SectionHeader>
          {showTests && <div className="mt-10">{actions}</div>}
        </div>

        {showTests ? (
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <LabTestTable />
          </div>
        ) : (
          <div className="lg:col-span-5 lg:col-start-8 lg:flex lg:justify-end">{actions}</div>
        )}
      </div>
    </section>
  );
}

function LabTestTable() {
  return (
    <Unverified item="inHouseTests">
      <table className="w-full text-left">
        <caption className="pb-4 text-left text-small text-steel-light">Laboratuvarda yapılan testler</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Test</th>
            <th scope="col">Standart</th>
          </tr>
        </thead>
        <tbody className="border-t border-steel-light/50">
          {inHouseTests.map((test) => (
            <tr key={test.name} className="border-b border-line-dark">
              <th scope="row" className="py-4 pr-6 align-top text-body font-semibold text-paper">
                {test.name}
              </th>
              <td className="py-4 text-right align-top font-mono text-small text-paper/85">{test.standards}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Unverified>
  );
}

function Process() {
  return (
    <section className="bg-paper-2" aria-labelledby="surec-baslik">
      <div className="shell py-section lg:py-section-lg">
        <SectionHeader id="surec-baslik" title="Teklif isteğinden rapora" />

        <ol className="mt-10 grid gap-x-16 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <li key={step.code} className="flex gap-5 border-t border-ink/15 py-6">
              <span className="font-display text-3xl leading-none font-semibold text-accent-ink">{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-small text-steel">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Sectors() {
  return (
    <Unverified item="sectors">
      <section aria-labelledby="sektorler-baslik">
        <div className="shell py-section lg:py-section-lg">
          <SectionHeader id="sektorler-baslik" title="Hizmet verdiğimiz sektörler" />

          <ul className="mt-10 border-t border-ink">
            {sectors.map((sector) => (
              <li key={sector.slug} className="border-b border-line">
                <Link
                  href={`/sektorler#${sector.slug}`}
                  className="group grid items-center gap-x-8 gap-y-4 py-6 sm:grid-cols-[1fr_9rem] md:grid-cols-[16rem_1fr_11rem]"
                >
                  <h3 className="text-h3 font-semibold transition-colors group-hover:text-accent-ink">
                    {sector.title}
                  </h3>
                  <p className="max-w-copy text-small text-steel sm:col-start-1 md:col-start-2">{sector.lead}</p>
                  <div className="photo-grade relative aspect-[16/9] overflow-hidden sm:aspect-[3/2] bg-paper-2 sm:col-start-2 sm:row-span-2 sm:row-start-1 md:col-start-3 md:row-span-1">
                    <Image
                      src={sector.photo.src}
                      alt={sector.photo.alt}
                      fill
                      sizes="(min-width: 768px) 176px, (min-width: 640px) 144px, 100vw"
                      className="object-cover transition-transform duration-500 ease-snap group-hover:scale-[1.04]"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Unverified>
  );
}

/* Yalnızca laboratuvar sayfasında zaten yazan uygulamalar. Akreditasyon ve kalibrasyon
   bilgisi, belgeleri gelmeden eklenmez. */
const assuranceItems = [
  {
    title: "Bağımsız kontrol",
    text: "Ölçümü yapan kişiden farklı bir mühendis sonuçları kontrol eder. Sapma varsa test tekrarlanır.",
  },
  {
    title: "Kayıt altında numune",
    text: "Numune geldiğinde fotoğraflanır, numaralandırılır ve talep formuyla eşleştirilir.",
  },
  {
    title: "Standarda göre hazırlık",
    text: "Test numunesi standardın tarif ettiği ölçülere göre işlenir. Uygulanan standart raporda yazılır.",
  },
  {
    title: "Numune saklama",
    text: "Test edilmiş numuneler rapordan sonra bir süre saklanır. İsterseniz size geri gönderilir.",
  },
];

function Assurance() {
  return (
    <section className="border-t border-line" aria-labelledby="guven-baslik">
      <div className="shell grid gap-10 py-section lg:grid-cols-12 lg:gap-8 lg:py-section-lg">
        <div className="lg:col-span-4">
          <SectionHeader id="guven-baslik" title="Sonuca nasıl güvenebilirsiniz?">
            <p>Her numunede aynı adımları izliyoruz. Hangi standardın uygulandığı raporda yazılı.</p>
          </SectionHeader>
        </div>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-8">
          {assuranceItems.map((item) => (
            <li key={item.title} className="bg-paper p-6 md:p-8">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-small text-steel">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
