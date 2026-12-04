import type { Metadata } from "next";
import Image from "next/image";
import { Marker, PageIntro, QuoteBand } from "@/components/ui";
import { site } from "@/lib/site";

const description =
  "Nasvel; metalurji ve malzeme mühendisliği alanında test, hasar analizi ve danışmanlık yapan bir mühendislik firmasıdır. Nasıl çalıştığımızı anlatıyoruz.";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description,
  alternates: { canonical: "/hakkimizda" },
  openGraph: { title: "Hakkımızda · Nasvel", description, url: "/hakkimizda" },
};

const principles = [
  {
    title: "Önce soruyu netleştiriyoruz.",
    text: "“Sertlik ölçün” talebinin arkasında çoğu zaman başka bir soru vardır: parça neden aşınıyor, tedarikçi değişince ne oldu? Doğru soruyu bulmadan yapılan test, doğru cevabı vermez.",
  },
  {
    title: "Veriyi yorumsuz bırakmıyoruz.",
    text: "Her raporda sonuçların parçanız ve süreciniz için ne anlama geldiğini yazıyoruz. Sonuç belirsizse bunu da açıkça belirtiyoruz.",
  },
  {
    title: "Yapamayacağımız işi üstlenmiyoruz.",
    text: "Cihazımız ya da uzmanlığımız yetmiyorsa bunu teklif aşamasında söylüyor, işi yapabilecek yeri öneriyoruz.",
  },
  {
    title: "Ulaşılabiliriz.",
    text: "Raporu gönderdikten sonra da konuşmaya devam ediyoruz. Sorularınızı testi yapan mühendise doğrudan sorabilirsiniz.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        marker="Hakkımızda"
        title="Malzeme mühendisliğini sanayinin günlük sorularına uyguluyoruz"
        lead={
          <p>
            Nasvel; metalurji ve malzeme mühendisliği alanında test, hasar analizi
            ve danışmanlık yapan bir mühendislik firması. Müşterilerimiz otomotiv
            yan sanayiinden savunmaya, gemi inşadan makine imalatına kadar metal
            parça üreten ya da kullanan sanayi kuruluşları.
          </p>
        }
      />

      <section className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-12" aria-labelledby="neden-baslik">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
            <Image
              src="/images/photos/factory-interior.jpg"
              alt="Ağır sanayi tesisinde çelik konstrüksiyon ve vinçler"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
          <Marker>Neden varız</Marker>
          <h2 id="neden-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
            Test sonucu tek başına bir karar değildir.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            <p>
              Sanayide malzeme kaynaklı sorunların çoğu aynı yoldan geçer: bir
              laboratuvardan değer tablosu gelir, tablo bir klasöre girer ve asıl
              soru cevapsız kalır.
            </p>
            <p className="text-steel">
              Biz bu boşluğu kapatmak için kurulduk. Laboratuvar ile mühendislik
              arasındaki mesafeyi kısaltmak; ölçülen değeri, üretimde ya da tasarımda
              atılacak somut bir adıma bağlamak istiyoruz. Kendi laboratuvarımızı da
              bu yüzden kurduk: ölçümü kendimiz yapmadan yorumuna güvenmek zor.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2" aria-labelledby="ilke-baslik">
        <div className="shell grid gap-12 py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Marker>Çalışma biçimi</Marker>
            <h2 id="ilke-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
              Dört şeye dikkat ediyoruz
            </h2>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {principles.map((principle, index) => (
              <li
                key={principle.title}
                className="grid gap-2 border-t border-ink/15 py-7 sm:grid-cols-[3rem_1fr] sm:gap-4"
              >
                <span className="label-mono pt-1.5 text-orange-ink">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-semibold">{principle.title}</h3>
                  <p className="mt-2 text-steel">{principle.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-20 md:py-24" aria-labelledby="marka-baslik">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <p lang="en" className="label-mono text-orange-ink md:col-span-3">{site.slogan}</p>
          <div className="md:col-span-8 md:col-start-5">
            <h2 id="marka-baslik" className="sr-only">Sloganımız</h2>
            <p className="font-display text-2xl leading-snug font-medium [font-stretch:92%] md:text-3xl">
              Her parçada hassasiyet. Bir parça ne kadar küçük olursa olsun, onu
              taşıyan sistemin güvenilirliği malzemesiyle başlar.
            </p>
          </div>
        </div>
      </section>

      <QuoteBand
        title="Bir projeyi konuşmak ister misiniz?"
        text="Teklif formu iş tanımı için en hızlı yol. Önce sohbet etmeyi tercih ederseniz iletişim sayfasından yazabilirsiniz."
      />
    </>
  );
}
