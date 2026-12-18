import type { Metadata } from "next";
import { openGraphBase } from "@/lib/site";
import Image from "next/image";
import { inHouseTests, partnerTests } from "@/lib/content";
import { IntroAside, PageIntro, QuoteBand, SheetHead } from "@/components/ui";

const description =
  "Hesapla tasarlanan malzemeleri ve süreçleri kendi laboratuvarımızda doğruluyoruz. Çekme, sertlik, Charpy darbe ve metalografi ölçümleri, uygulanan standartlar ve numune gönderimi.";

export const metadata: Metadata = {
  title: "Laboratuvar",
  description,
  alternates: { canonical: "/laboratuvar" },
  openGraph: { ...openGraphBase, title: "Laboratuvar · Nasvel", description, url: "/laboratuvar" },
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
    title: "Ölçüm ve karşılaştırma",
    text: "Ölçüm sonucu hesabın tahminiyle karşılaştırılır. Fark beklenenden büyükse ölçüm tekrarlanır ve nedeni aranır.",
  },
  {
    title: "Saklama",
    text: "Test edilmiş numuneler rapordan sonra bir süre saklanır. İsterseniz size geri gönderilir.",
  },
];

const shippingTips = [
  "Kırık yüzeylere dokunmayın, temizlemeyin, tel fırça kullanmayın. İz bilgisi orada.",
  "Kırık parçaları birbirine sürtmeden, ayrı ayrı sararak paketleyin.",
  "Mümkünse aynı partiden sağlam bir parça da gönderin. Karşılaştırma için çok işe yarar.",
  "Malzeme sertifikası, teknik resim ya da ısıl işlem kaydı varsa formdan ekleyin.",
  "Paketin üzerine teklif referans numaranızı yazın.",
];

export default function LaboratoryPage() {
  return (
    <>
      <PageIntro
        title="Hesabı ölçümle doğruluyoruz"
        lead={
          <p>
            Bir hesap ancak doğrulandığı kadar güvenilirdir. Hesapla tasarladığımız
            malzemeleri ve süreçleri kendi laboratuvarımızda ölçüyoruz. Ölçüm, hesabın
            tahminiyle aynı raporda yan yana durur.
          </p>
        }
        aside={
          <IntroAside label="Ölçüm kapsamı">
            <p className="text-paper/80">
              <span className="font-display text-h2 font-bold text-paper tabular-nums">{inHouseTests.length}</span>{" "}
              ölçüm türü, uygulanan standartlarıyla.
            </p>
            <a href="#testler-baslik" className="link-underline mt-2 inline-block text-small text-paper">
              Listeye git
            </a>
          </IntroAside>
        }
      />

      <figure className="shell pt-10 md:pt-14">
        <div className="relative aspect-[16/9] photo-grade overflow-hidden rounded-[0.875rem] bg-paper-2 md:aspect-[21/9]">
          <Image
            src="/images/photos/lab-workbench.jpg"
            alt="Mikroskop ve analiz cihazlarının bulunduğu laboratuvar tezgâhı"
            fill
            priority
            sizes="(min-width: 1248px) 1216px, 100vw"
            quality={90}
            className="object-cover"
          />
        </div>
      </figure>

      <section aria-labelledby="testler-baslik" className="shell py-section lg:py-section-lg">
        <SheetHead no="02" />
        <div className="mt-10 grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="testler-baslik" className="text-display md:col-span-7">
            Laboratuvarda ölçtüklerimiz
          </h2>
          <p className="text-steel md:col-span-4 md:col-start-9">
            Listede olmayan bir şartname ya da yöntem mi var? Formda belirtin.
            Yapabiliyorsak teklifte, yapamıyorsak nerede yaptırabileceğinizi yazarız.
          </p>
        </div>

        <div className="mt-12">
          <table className="w-full text-left">
            <caption className="sr-only">Ölçümler, uygulanan standartlar ve ölçülen büyüklükler</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Ölçüm ve ölçülen büyüklük</th>
                <th scope="col">Standart</th>
              </tr>
            </thead>
            <tbody>
              {inHouseTests.map((test) => (
                <tr key={test.name} className="border-t border-line first:border-ink last:border-b">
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
        </div>
      </section>

      <section aria-labelledby="numune-yolu-baslik" className="bg-ink text-paper">
        <div className="shell py-section lg:py-section-lg">
          <SheetHead no="03" tone="dark" />
          <h2 id="numune-yolu-baslik" className="mt-10 max-w-3xl text-display">
            Laboratuvara girdiği andan itibaren kayıt altında
          </h2>

          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-5 right-[calc((100%-6rem)/4)] left-5 hidden h-px bg-paper/50 md:block"
            />
            {sampleJourney.map((step, index) => (
              <li key={step.title} className="relative">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-5 -left-[9px] hidden -translate-y-1/2 border-y-[5px] border-l-[9px] border-y-transparent border-l-paper/50 md:block"
                  />
                )}
                <span className="relative flex size-10 items-center justify-center border border-paper/60 bg-ink font-mono font-semibold">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-h3">{step.title}</h3>
                <p className="mt-2 text-small text-steel-light">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="gonderim-baslik" className="shell py-section lg:py-section-lg">
        <SheetHead no="04" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h2 id="gonderim-baslik" className="text-display">
              Hasarlı bir parça gönderecekseniz
            </h2>
            <ol className="mt-8 border-t border-alert">
              {shippingTips.map((tip, index) => (
                <li key={tip} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-line py-4">
                  <span className="pt-0.5 font-mono text-caption text-accent-ink">{index + 1}</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside
            aria-labelledby="ortak-baslik"
            className="bubble self-start overflow-hidden lg:col-span-5 lg:col-start-8"
          >
            <h2 id="ortak-baslik" className="kicker bg-ink px-8 py-4 text-paper">
              Anlaşmalı laboratuvarlar
            </h2>
            <div className="p-7 md:p-9">
              <p className="text-steel">
                Aşağıdaki testler için cihaz parkurumuz yetmediğinde anlaşmalı
                laboratuvarlarla çalışıyoruz. Numuneyi biz hazırlayıp gönderiyoruz,
                sonucu biz yorumluyoruz. Siz tek bir rapor alıyorsunuz.
              </p>
              <ul className="mt-5 divide-y divide-line border-t border-ink">
                {partnerTests.map((test) => (
                  <li key={test} className="py-2.5 text-[0.95rem]">
                    {test}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <QuoteBand
        title="Numuneniz hazırsa teklif isteyin."
        text="Test türünü, malzemeyi ve numune adedini yazın. Elinizde sertifika ya da teknik resim varsa ekleyin."
      />
    </>
  );
}
