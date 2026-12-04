const VALUES = [
  {
    title: "Veriye Dayalı",
    description:
      "Kararlarımızı varsayımlar yerine ölçülebilir ve doğrulanabilir verilere dayandırıyoruz.",
  },
  {
    title: "Mühendislik Odaklı",
    description:
      "Test sonucunu tek başına bırakmıyor, sonuçların mühendislik açısından ne ifade ettiğini değerlendiriyoruz.",
  },
  {
    title: "Çözüm Odaklı",
    description:
      "Bir problemi yalnızca tespit etmekle yetinmiyor, mümkün olduğunda nedenini anlamaya ve çözüm geliştirmeye odaklanıyoruz.",
  },
  {
    title: "Şeffaf",
    description:
      "Süreçlerimizi ve sonuçlarımızı anlaşılır, açık ve izlenebilir şekilde sunuyoruz.",
  },
  {
    title: "İnsan Odaklı",
    description:
      "Her projenin arkasında bir mühendislik ekibi, bir üretim süreci ve sonuçlarından sorumlu insanlar olduğunu biliyoruz. Bu nedenle teknik doğruluk kadar iletişime, ulaşılabilirliğe ve güvene de önem veriyoruz.",
  },
];

export default function Values() {
  return (
    <section
      className="border-b border-line bg-paper-2 py-24"
      aria-labelledby="yaklasim-baslik"
    >
      <div className="mx-auto max-w-6xl px-6">
        <span className="mb-4 block h-1 w-10 bg-amber" aria-hidden="true" />
        <h2
          id="yaklasim-baslik"
          className="mb-12 text-2xl font-semibold tracking-tight md:text-3xl"
        >
          Nasvel yaklaşımı
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((value) => (
            <div key={value.title} className="border-t border-line pt-5">
              <h3 className="text-base font-medium tracking-tight">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
