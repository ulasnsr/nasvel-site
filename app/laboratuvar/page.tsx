import type { Metadata } from "next";
import Image from "next/image";
import { inHouseTests, partnerTests } from "@/lib/content";
import { Marker, PageIntro, QuoteBand } from "@/components/ui";

const description =
  "Çekme, sertlik, Charpy darbe, metalografi ve hasar incelemesi kendi laboratuvarımızda. Uygulanan standartlar, numune hazırlama ve gönderim bilgileri.";

export const metadata: Metadata = {
  title: "Laboratuvar",
  description,
  alternates: { canonical: "/laboratuvar" },
  openGraph: { title: "Laboratuvar · Nasvel", description, url: "/laboratuvar" },
};

const sampleJourney = [
  {
    title: "Kabul ve kayıt",
    text: "Numune geldiğinde fotoğraflanır, numaralandırılır ve talep formuyla eşleştirilir.",
  },
  {
    title: "Hazırlık",
    text: "Kesme, kalıplama, zımparalama, parlatma ve gerekiyorsa dağlama. Test numunesi standardın tarif ettiği ölçülere göre işlenir.",
  },
  {
    title: "Test ve kontrol",
    text: "Ölçümü yapan kişiden farklı bir mühendis sonuçları kontrol eder. Sapma varsa test tekrarlanır.",
  },
  {
    title: "Saklama",
    text: "Test edilmiş numuneler rapordan sonra bir süre saklanır. İsterseniz size geri gönderilir.",
  },
];

const shippingTips = [
  "Kırık yüzeylere dokunmayın, temizlemeyin, tel fırça kullanmayın. İz bilgisi orada.",
  "Kırık parçaları birbirine sürtmeden, ayrı ayrı sararak paketleyin.",
  "Mümkünse aynı partiden sağlam bir parça da gönderin; karşılaştırma için çok işe yarar.",
  "Malzeme sertifikası, teknik resim ya da ısıl işlem kaydı varsa formdan ekleyin.",
  "Paketin üzerine teklif referans numaranızı yazın.",
];

export default function LaboratoryPage() {
  return (
    <>
      <PageIntro
        marker="Laboratuvar"
        title="Ölçümü biz yapıyoruz, yorumu da"
        lead={
          <p>
            Metalik malzemelerde en sık ihtiyaç duyulan mekanik ve metalografik
            testler kendi laboratuvarımızda yapılıyor. Böylece numune kaybolmuyor,
            süre uzamıyor, sonuçla ilgili bir soru olduğunda muhatabınız belli.
          </p>
        }
        aside={
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
              <Image
                src="/images/photos/microscope-objectives.jpg"
                alt="Metalografik mikroskobun objektifleri"
                fill
                priority
                sizes="(min-width: 768px) 30vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="label-mono mt-2 text-steel">Temsilî görsel</figcaption>
          </figure>
        }
      />

      <section aria-labelledby="testler-baslik" className="shell py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <Marker>Kendi bünyemizde</Marker>
            <h2 id="testler-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
              Yaptığımız testler
            </h2>
          </div>
          <p className="text-steel md:col-span-5 md:col-start-8">
            Listede olmayan bir şartname ya da yöntem mi var? Formda belirtin;
            yapabiliyorsak teklifte, yapamıyorsak nerede yaptırabileceğinizi yazarız.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <caption className="sr-only">
              Nasvel laboratuvarında yapılan testler, uygulanan standartlar ve ölçülen büyüklükler
            </caption>
            <thead>
              <tr className="border-y border-ink">
                <th scope="col" className="label-mono py-3 pr-6 font-normal text-steel">Test</th>
                <th scope="col" className="label-mono py-3 pr-6 font-normal text-steel">Standart</th>
                <th scope="col" className="label-mono py-3 font-normal text-steel">Ne ölçülür</th>
              </tr>
            </thead>
            <tbody>
              {inHouseTests.map((test) => (
                <tr key={test.name} className="border-b border-line transition-colors hover:bg-white">
                  <th scope="row" className="py-4 pr-6 align-top font-semibold">{test.name}</th>
                  <td className="py-4 pr-6 align-top font-mono text-[0.85rem] text-steel">{test.standards}</td>
                  <td className="py-4 align-top">{test.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="numune-baslik" className="bg-ink text-paper">
        <div className="shell grid gap-12 py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Marker tone="light">Numunenin yolu</Marker>
            <h2 id="numune-baslik" className="mt-6 text-3xl font-semibold md:text-4xl">
              Laboratuvara girdiği andan itibaren kayıt altında
            </h2>
          </div>
          <ol className="grid gap-px bg-line-dark sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {sampleJourney.map((step, index) => (
              <li key={step.title} className="bg-ink p-6 md:p-8">
                <span className="label-mono text-orange">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-steel-light">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="gonderim-baslik" className="shell grid gap-12 py-20 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Marker>Numune gönderirken</Marker>
          <h2 id="gonderim-baslik" className="mt-6 text-3xl font-semibold">
            Hasarlı bir parça gönderecekseniz
          </h2>
          <ul className="mt-8 space-y-4">
            {shippingTips.map((tip, index) => (
              <li key={tip} className="grid grid-cols-[2rem_1fr] gap-2">
                <span className="label-mono pt-1 text-orange-ink">{index + 1}.</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside
          aria-labelledby="ortak-baslik"
          className="self-start border border-line bg-white p-7 md:p-9 lg:col-span-5 lg:col-start-8 lg:mt-24"
        >
          <h2 id="ortak-baslik" className="text-xl font-semibold">
            Anlaşmalı laboratuvarlar
          </h2>
          <p className="mt-3 text-steel">
            Aşağıdaki testler için cihaz parkurumuz yetmediğinde anlaşmalı
            laboratuvarlarla çalışıyoruz. Numuneyi biz hazırlayıp gönderiyoruz,
            sonucu biz yorumluyoruz. Siz tek bir rapor alıyorsunuz.
          </p>
          <ul className="mt-5 divide-y divide-line border-t border-line">
            {partnerTests.map((test) => (
              <li key={test} className="py-2.5 text-[0.95rem]">
                {test}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <QuoteBand
        title="Numuneniz hazırsa teklif isteyin."
        text="Test türünü, malzemeyi ve numune adedini yazın. Elinizde sertifika ya da teknik resim varsa ekleyin."
      />
    </>
  );
}
