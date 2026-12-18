import Image from "next/image";
import Link from "next/link";
import { customerQuestions, inHouseTests, processSteps, sectors, services } from "@/lib/content";
import { isVisible } from "@/lib/verification";
import { Unverified } from "@/components/pending";
import CctExplorer from "@/components/cct-explorer";
import MotionToggle from "@/components/motion-toggle";
import HeroPearlite from "@/components/hero-pearlite";
import ProcessLoops from "@/components/process-loops";
import RotatingWord from "@/components/rotating-word";
import { ArrowIcon, ButtonLink, QuoteBand, SheetHead, TextLink } from "@/components/ui";

/* Kurucu bölümü düzenlenene kadar gizli. Göstermek için true yapın. */
const SHOW_FOUNDER = false;

export default function HomePage() {
  return (
    <>
      <Hero />
      {SHOW_FOUNDER && <Founder />}
      <Services />
      <TwoWays />
      <CoolingDemo />
      <Questions />
      <Process />
      <Laboratory />
      <Assurance />
      <Sectors />
      <QuoteBand
        animated
        title="Kaliteyi, ölçüyü ve hedef sertliği yazın."
        text={
          <p>
            Hesap ve doğrulama planıyla dönelim. Ne istediğinizden emin değilseniz durumu anlatmanız
            yeterli.
          </p>
        }
      />
    </>
  );
}

const heroWords = ["hesap", "ölçüm", "analiz"];

const heroSteps = [
  { title: "Hesap", text: "Thermo-Calc, ANSYS ve Python ile seçenekleri daraltırız." },
  { title: "Ölçüm", text: "Laboratuvarımızda standarda göre doğrularız." },
  { title: "Analiz", text: "Hesabı ve ölçümü karşılaştırıp sonucu raporlarız." },
];

function Hero() {
  return (
    <section aria-labelledby="giris-baslik" className="relative isolate overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="hero-gradient absolute inset-0 -z-10" />
      <HeroPearlite className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-veil absolute inset-0 -z-10" />
      <MotionToggle className="absolute right-4 bottom-4 z-10 md:right-6 md:bottom-6" />

      <div className="shell flex flex-col items-center justify-center pt-20 pb-16 text-center lg:min-h-[calc(100svh-4.5rem)] lg:py-20">
        <p aria-hidden="true" className="kicker text-accent-light">
          01
        </p>
        <h1 id="giris-baslik" className="mt-6 text-hero max-[22rem]:text-[2.625rem]">
          Önce <RotatingWord words={heroWords} className="text-accent" />,
          <br />
          sonra numune.
        </h1>
        <p className="lead mx-auto mt-8 max-w-2xl text-[clamp(1.1875rem,1rem+0.6vw,1.4375rem)] text-paper/85">
          Yeni malzemeleri ve üretim süreçlerini bilgisayarda tasarlıyoruz. En umut verici seçeneği
          kendi laboratuvarımızda ölçerek doğruluyoruz.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <ButtonLink href="/teklif-al" size="lg">
            Teklif iste
          </ButtonLink>
          <TextLink href="#iki-yol-baslik" tone="dark" size="lg">
            Nasıl çalışıyoruz?
          </TextLink>
        </div>

        <ol className="mt-16 grid w-full max-w-5xl text-left md:grid-cols-3 md:gap-x-8">
          {heroSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4 border-t-2 border-paper/80 pt-4 pb-5 transition-colors duration-200 hover:border-alert-light">
              <span aria-hidden="true" className="w-5 shrink-0 font-mono text-h3 font-medium text-accent-light">
                {index + 1}
              </span>
              <div>
                <p className="font-display text-h3 font-bold">{step.title}</p>
                <p className="mt-1 text-small text-paper/75">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Services() {
  const featured = services.filter((service) => service.featured);

  return (
    <section aria-labelledby="hizmet-baslik">
      <div className="shell py-section lg:py-section-lg">
        <SheetHead no="02" />
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="hizmet-baslik" className="text-display lg:col-span-7">
            Eriyikten önce <span className="marker">faz diyagramı</span>.
          </h2>
          <p className="text-steel lg:col-span-4 lg:col-start-9">
            Her hizmette aynı sıra: hesapla seçenekleri daralt, en olası olanı laboratuvarda ölç.
          </p>
        </div>

        <ul className="mt-12 border-t border-ink">
          {featured.map((service) => (
            <li key={service.slug} className="border-b border-line">
              <Link
                href={`/hizmetler#${service.slug}`}
                className="group relative grid gap-x-8 gap-y-2 py-6 transition-colors before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:origin-bottom before:scale-y-0 before:bg-accent before:transition-transform before:duration-200 hover:bg-white hover:before:scale-y-100 md:grid-cols-[1fr_1.15fr_2rem] md:items-baseline md:px-2 md:hover:pl-4"
              >
                <span className="font-display text-h3 font-semibold transition-colors group-hover:text-accent-ink">{service.title}</span>
                <span className="text-small text-steel">{service.summary}</span>
                <span aria-hidden="true" className="hidden text-accent-ink md:block">
                  <ArrowIcon className="size-5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-small text-steel">
          Ayrıca çok ölçekli modelleme ve simülasyon.{" "}
          <Link href="/hizmetler#cok-olcekli-modelleme" className="link-underline text-ink">
            Ayrıntılar
          </Link>
        </p>
      </div>
    </section>
  );
}

const oldWay = ["Dene", "Numune kes", "Test et", "Tutmadı"];
const ourWay = ["Hesapla", "En iyi ikisini seç", "Laboratuvarda doğrula", "Üretime geç"];

function TwoWays() {
  return (
    <section aria-labelledby="iki-yol-baslik" className="bg-paper-2">
      <div className="shell py-section lg:py-section-lg">
        <SheetHead no="03" />
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="iki-yol-baslik" className="text-display lg:col-span-7">
            Tutmayan her şarj hurdaya gider.
          </h2>
          <p className="text-steel lg:col-span-4 lg:col-start-9">
            Yeni bir alaşım ya da proses ayarı genelde deneme–yanılmayla bulunur. Turların çoğunu hesapla
            yapıyoruz, laboratuvara yalnızca en olası seçenekler giriyor.
          </p>
        </div>

        <ProcessLoops oldWay={oldWay} ourWay={ourWay} />
      </div>
    </section>
  );
}

function CoolingDemo() {
  return (
    <section aria-labelledby="sogutma-baslik">
      <div className="shell py-section lg:py-section-lg">
        <SheetHead no="04" />
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="sogutma-baslik" className="text-display lg:col-span-7">
            Isıl işlemi fırına girmeden deneyin.
          </h2>
          <p className="text-steel lg:col-span-4 lg:col-start-9">
            Aynı çelik, farklı soğuma hızında bambaşka bir malzemeye dönüşür. Soğuma hızını ve karbonu
            değiştirin, faz oranlarını ve sertliği anında görün. Eşik aşılınca model uyarır.
          </p>
        </div>
        <figure className="mt-12">
          <div className="bubble-dark bg-ink p-5 text-paper md:p-10">
            <CctExplorer />
          </div>
        </figure>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section aria-labelledby="sorular-baslik" className="bg-paper-2">
      <div className="shell py-section lg:py-section-lg">
        <SheetHead no="05" />
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="sorular-baslik" className="text-display">
              Tezgâh başında sorulan sorular.
            </h2>
            <p className="mt-5 max-w-xl text-steel">
              Hangi hesabın ya da ölçümün gerektiğini bilmeniz gerekmiyor. Hedefi anlatmanız yeterli.
            </p>
          </div>
          <div className="shrink-0">
            <ButtonLink href="/teklif-al" variant="outline">
              Sorunuzu yazın
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-12 grid border-t border-ink md:grid-cols-2 md:gap-x-10">
          {customerQuestions.map((item) => (
            <li key={item.question} className="border-b border-line">
              <Link
                href={item.href}
                className="group grid h-full grid-cols-[1.75rem_1fr] gap-x-2 py-5 transition-colors hover:bg-white md:px-2"
              >
                <span aria-hidden="true" className="pt-1 font-mono text-caption text-steel">
                  S
                </span>
                <span>
                  <span className="block font-display text-h3 font-semibold">{item.question}</span>
                  <span className="mt-1.5 flex items-center gap-2 font-mono text-caption text-[#c42a2d]">
                    {item.answer}
                    <ArrowIcon className="transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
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
    <section aria-labelledby="surec-baslik">
      <div className="shell py-section lg:py-section-lg">
        <SheetHead no="06" />
        <h2 id="surec-baslik" className="mt-10 text-display">
          İş emrinden rapora dört adım.
        </h2>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute top-5 right-[calc((100%-6rem)/4)] left-5 hidden h-px bg-ink md:block"
          />
          {processSteps.map((step, index) => (
            <li key={step.code} className="relative">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute top-5 -left-[9px] hidden -translate-y-1/2 border-y-[5px] border-l-[9px] border-y-transparent border-l-ink md:block"
                />
              )}
              <span
                aria-hidden="true"
                className={`relative flex size-10 items-center justify-center border font-mono font-semibold ${
                  index === processSteps.length - 1 ? "border-accent bg-accent text-ink" : "border-ink bg-paper"
                }`}
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-h3">{step.title}</h3>
              <p className="mt-2 text-small text-steel">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Laboratory() {
  const showTests = isVisible("inHouseTests");

  return (
    <section aria-labelledby="lab-baslik" className="bg-paper-2">
      <div className="shell py-section lg:py-section-lg">
        <SheetHead no="07" />
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            className={`relative isolate min-w-0 self-stretch border-l-4 border-alert py-1 pl-7 md:pl-10 ${
              showTests ? "lg:col-span-5" : "lg:col-span-8"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="absolute top-14 right-[4%] -z-10 w-[min(16rem,55%)] text-ink/[0.06]"
            >
              <path
                d="M100 8 192 100 100 192 8 100Z M100 8V192M8 100H192"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinejoin="round"
              />
            </svg>
            <h2 id="lab-baslik" className="text-[clamp(2.5rem,1.6rem+2.8vw,4rem)] leading-none text-ink-3">
              Mikroyapı yalan söylemez.
            </h2>
            <div className="mt-7 max-w-md space-y-4 text-steel">
              <p>
                Çoğu simülasyon firmasının elinde ölçüm yok, çoğu laboratuvarın elinde hesap yok. Biz ikisini
                aynı çatı altında yapıyoruz.
              </p>
              <p>
                Hesap ile ölçüm birbirini tutmazsa bunu saklamıyor, nedenini arıyoruz. Yapamadığımız ölçümler
                için anlaşmalı laboratuvarlarla çalışır, bunu teklifte açıkça belirtiriz.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/laboratuvar" variant="outline">
                Laboratuvar
              </ButtonLink>
              <TextLink href="/laboratuvar#gonderim-baslik">Numune gönderme rehberi</TextLink>
            </div>
          </div>

          {showTests && (
            <div className="min-w-0 overflow-x-auto lg:col-span-7">
              <Unverified item="inHouseTests">
                <table className="w-full text-left">
                  <caption className="kicker pb-3 text-left text-steel">Doğrulama ölçümleri ve standartları</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Ölçüm</th>
                      <th scope="col">Standart</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inHouseTests.slice(0, 4).map((test) => (
                      <tr key={test.name} className="border-t border-line last:border-b">
                        <th scope="row" className="py-5 pr-6 align-top font-display text-[1.15rem] font-semibold text-ink-3">
                          {test.name}
                          <span className="mt-1 block font-sans text-small font-normal text-steel">{test.detail}</span>
                        </th>
                        <td className="py-5 text-right align-top font-mono text-caption text-ink tabular-nums">
                          {test.standards}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-5">
                  <TextLink href="/laboratuvar#testler-baslik">Tüm ölçümler ve standartlar</TextLink>
                </p>
              </Unverified>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* Akreditasyon ve kalibrasyon bilgisi, belgeleri gelmeden eklenmez. */
const assuranceItems = [
  {
    title: "Varsayımlar yazılı",
    text: "Her hesabın hangi bileşimle, hangi veriyle ve hangi varsayımla yapıldığı raporda açıkça yazılır.",
  },
  {
    title: "Ölçümle doğrulama",
    text: "Hesabın sonucu laboratuvarda ölçülür. Hesap ile ölçüm arasındaki fark raporda gösterilir.",
  },
  {
    title: "Kayıt altında numune",
    text: "Numune geldiğinde fotoğraflanır, numaralandırılır ve talep formuyla eşleştirilir.",
  },
  {
    title: "Standarda göre ölçüm",
    text: "Doğrulama ölçümleri standardın tarif ettiği yöntemle yapılır. Uygulanan standart raporda yazılır.",
  },
];

function Assurance() {
  return (
    <section aria-labelledby="guven-baslik">
      <div className="shell py-section lg:py-section-lg">
        <SheetHead no="08" />
        <div className="mt-10 grid gap-10 xl:grid-cols-12 xl:gap-8">
          <div className="xl:col-span-5">
            <h2 id="guven-baslik" className="max-w-2xl text-h1">
              Fırından çıkmadan nasıl emin olursunuz?
            </h2>
            <p className="mt-5 text-steel">Hesap tahmin eder, sertlik cihazı karar verir.</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 xl:col-span-7">
            {assuranceItems.map((item) => (
              <li key={item.title} className="bubble p-7 md:p-8">
                <h3 className="text-h3">{item.title}</h3>
                <p className="mt-2 text-small text-steel">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Sectors() {
  return (
    <Unverified item="sectors">
      <section aria-labelledby="sektorler-baslik" className="bg-paper-2">
        <div className="shell py-section lg:py-section-lg">
          <SheetHead no="09" />
          <h2 id="sektorler-baslik" className="mt-10 text-display">
            Metalin zorlandığı her yerde.
          </h2>

          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {sectors.map((sector) => (
              <li key={sector.slug}>
                <Link href={`/sektorler#${sector.slug}`} className="group block">
                  <div className="photo-grade relative aspect-[16/9] overflow-hidden rounded-[0.875rem]">
                    <Image
                      src={sector.photo.src}
                      alt={sector.photo.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-snap group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-4 flex items-center justify-between gap-4 text-h3">
                    {sector.title}
                    <ArrowIcon className="size-5 shrink-0 text-accent-ink transition-transform duration-200 group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-1.5 text-small text-steel">{sector.lead}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Unverified>
  );
}

function Founder() {
  return (
    <section aria-labelledby="kurucu-baslik" className="border-b border-line">
      <div className="shell grid gap-10 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-7">
          <h2 id="kurucu-baslik" className="text-h2">
            NASVEL&apos;i neden kurdum
          </h2>
          <div className="mt-6 max-w-copy space-y-4 text-body text-ink/85">
            <p>
              Ben Ulaş Nasır. 2025&apos;te metalurji ve malzeme mühendisliğinden mezun oldum. Kaynak
              mühendisiyim ve tahribatsız muayenede Seviye 3 sertifikalarım var.
            </p>
            <p>
              NASVEL&apos;i sektörde gördüğüm bir eksiklik yüzünden kurdum. Bu metin yeni konuma göre yeniden
              yazılacak.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
