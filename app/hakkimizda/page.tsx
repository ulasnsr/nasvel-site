import type { Metadata } from "next";
import Image from "next/image";
import { IntroAside, PageIntro, QuoteBand, SheetHead } from "@/components/ui";
import { legal, site, openGraphBase } from "@/lib/site";

const description =
  "Nasvel, hesaplamalı malzeme bilimi ile laboratuvar doğrulamasını birleştiren bir mühendislik firmasıdır. Nasıl çalıştığımızı anlatıyoruz.";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description,
  alternates: { canonical: "/hakkimizda" },
  openGraph: { ...openGraphBase, title: "Hakkımızda · Nasvel", description, url: "/hakkimizda" },
};

const principles = [
  {
    title: "Önce soruyu netleştiriyoruz.",
    text: "“Şu simülasyonu yapın” talebinin arkasında çoğu zaman başka bir soru vardır: parça neden erken kırılıyor, süreç neden tutarsız? Doğru soruyu bulmadan yapılan hesap, doğru cevabı vermez.",
  },
  {
    title: "Hesabı doğrulamadan teslim etmiyoruz.",
    text: "Her raporda hesabın varsayımlarını ve ölçümle karşılaştırmasını yazıyoruz. Sonuç belirsizse bunu da açıkça belirtiyoruz.",
  },
  {
    title: "Yapamayacağımız işi üstlenmiyoruz.",
    text: "Cihazımız ya da uzmanlığımız yetmiyorsa bunu teklif aşamasında söylüyor, işi yapabilecek yeri öneriyoruz.",
  },
  {
    title: "Ulaşılabiliriz.",
    text: "Raporu gönderdikten sonra da konuşmaya devam ediyoruz. Sorularınızı hesabı yapan mühendise doğrudan sorabilirsiniz.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Hesaplamalı malzeme bilimini sanayinin sorularına uyguluyoruz"
        lead={
          <p>
            Nasvel, yeni malzemeleri ve üretim süreçlerini hesapla tasarlayan, sonucu
            kendi laboratuvarında doğrulayan bir mühendislik firması. Metal malzeme
            geliştiren, üreten ya da kullanan sanayi kuruluşlarına hizmet veriyoruz.
          </p>
        }
        aside={
          <IntroAside label="Merkez">
            <p className="text-paper">{legal.city}, Türkiye</p>
            <p lang="en" className="mt-2 font-mono text-caption tracking-[0.12em] text-steel-light uppercase">
              Precision in every piece
            </p>
          </IntroAside>
        }
      />

      <section className="shell py-section lg:py-section-lg" aria-labelledby="neden-baslik">
        <SheetHead no="02" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] photo-grade overflow-hidden rounded-[0.875rem] bg-paper-2">
              <Image
                src="/images/photos/factory-interior.jpg"
                alt="Ağır sanayi tesisinde çelik konstrüksiyon ve vinçler"
                fill
                sizes="(min-width: 1280px) 520px, (min-width: 1024px) 40vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="neden-baslik" className="text-display">
              Deneme–yanılma pahalı bir öğretmendir.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              <p>
                Sanayide yeni bir alaşım ya da proses parametresi çoğu zaman deneyerek
                bulunur. Numune üretilir, test edilir, tutmazsa baştan başlanır. Her tur
                haftalar ve para demektir.
              </p>
              <p className="text-steel">
                Biz bu turların çoğunu hesapla yapmak için kurulduk. Thermo-Calc, ANSYS ve
                Python ile seçenekleri daraltıyor, en umut verici olanı kendi
                laboratuvarımızda ölçüyoruz. Ölçümle doğrulanmayan bir hesaba güvenmek zor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-2" aria-labelledby="ilke-baslik">
        <div className="shell py-section lg:py-section-lg">
          <SheetHead no="03" />
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <h2 id="ilke-baslik" className="text-display lg:col-span-4">
              Dört şeye dikkat ediyoruz
            </h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {principles.map((principle) => (
                <li key={principle.title} className="bubble p-7 md:p-8">
                  <h3 className="text-h3">{principle.title}</h3>
                  <p className="mt-2 text-small text-steel">{principle.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell py-section lg:py-section-lg" aria-labelledby="marka-baslik">
        <SheetHead no="04" />
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-center">
          <p lang="en" className="slogan text-accent-ink md:col-span-3">
            {site.slogan}
          </p>
          <div className="md:col-span-8 md:col-start-5">
            <h2 id="marka-baslik" className="sr-only">
              Sloganımız
            </h2>
            <p className="font-display text-2xl leading-snug font-medium md:text-3xl">
              Her parçada hassasiyet. Bir parça ne kadar küçük olursa olsun, onu
              taşıyan sistemin güvenilirliği malzemesiyle başlar.
            </p>
          </div>
        </div>
      </section>

      <QuoteBand
        animated
        title="Bir projeyi konuşmak ister misiniz?"
        text="Teklif formu iş tanımı için en hızlı yol. Önce sohbet etmeyi tercih ederseniz iletişim sayfasından yazabilirsiniz."
      />
    </>
  );
}
