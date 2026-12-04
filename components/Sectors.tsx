const SECTORS = [
  {
    title: "Sivil Havacılık",
    description:
      "Havacılıkta küçük bir malzeme farklılığı bile büyük sonuçlar doğurabilir. Sivil havacılık uygulamalarında kullanılan malzemelerin özelliklerinin, uygunluğunun ve performansının değerlendirilmesine yönelik mühendislik ve test hizmetleri sunuyoruz.",
  },
  {
    title: "Askeri Havacılık ve Savunma",
    description:
      "Savunma uygulamalarında güvenilirlik, tekrarlanabilirlik ve izlenebilirlik kritik önemde. Malzeme karakterizasyonu, kalite kontrol, malzeme doğrulama ve Ar-Ge süreçlerinde savunma ve askeri havacılık projelerine mühendislik desteği sağlıyoruz.",
  },
  {
    title: "Denizcilik ve Gemi İnşa",
    description:
      "Deniz ortamı; korozyon, yorulma, mekanik yükler ve zorlu çalışma koşulları nedeniyle malzemeler açısından özel gereksinimler oluşturur. Gemi inşa ve denizcilik uygulamalarında malzeme seçimi, test, karakterizasyon ve teknik değerlendirme süreçlerinde çözüm ortağınız oluyoruz.",
  },
  {
    title: "Endüstriyel Üretim",
    description:
      "Çelik konstrüksiyonlardan makine parçalarına, enerji ekipmanlarından endüstriyel sistemlere kadar birçok uygulamada malzeme performansı üretimin temel unsurlarından biri. Üreticilerin karşılaştığı malzeme ve kalite problemlerine mühendislik perspektifiyle yaklaşıyoruz.",
  },
];

export default function Sectors() {
  return (
    <section className="bg-paper py-16 md:py-20" aria-labelledby="sektorler-baslik">
      <div className="mx-auto max-w-6xl px-6">
        <span className="mb-4 block h-1 w-10 bg-amber" aria-hidden="true" />
        <h2
          id="sektorler-baslik"
          className="mb-12 text-2xl font-semibold tracking-tight md:text-3xl"
        >
          Sektörler
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {SECTORS.map((sector) => (
            <div key={sector.title} className="border-t border-line pt-5">
              <h3 className="text-lg font-medium tracking-tight">
                {sector.title}
              </h3>
              <p className="mt-3 leading-relaxed text-navy/70">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
