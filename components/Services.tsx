const SERVICES = [
  {
    tag: "01",
    title: "Malzeme Testleri ve Karakterizasyon",
    description:
      "Malzemelerin mekanik, fiziksel ve mikroyapısal özelliklerini belirleyerek performanslarının objektif şekilde değerlendirilmesini sağlıyoruz.",
    bullets: [
      "Mekanik testler ve sertlik ölçümleri",
      "Metalografik incelemeler ve mikroyapı karakterizasyonu",
      "Malzeme doğrulama",
      "Hasar ve kusur incelemeleri",
      "Standartlara uygunluk değerlendirmeleri",
    ],
  },
  {
    tag: "02",
    title: "Malzeme Danışmanlığı",
    description:
      "Bir malzemenin seçimi yalnızca teknik özelliklerine bakılarak yapılmaz. Kullanım koşulları, üretim yöntemi, maliyet, dayanım, korozyon direnci, ağırlık ve servis ömrü birlikte değerlendirilmelidir. Doğru malzeme, doğru uygulamayla anlam kazanır.",
    bullets: [
      "İhtiyaca uygun malzemenin belirlenmesi",
      "Mevcut malzemenin yeniden değerlendirilmesi",
      "Maliyet–performans dengesi analizi",
      "Kullanım koşullarına göre uygunluk değerlendirmesi",
    ],
  },
  {
    tag: "03",
    title: "Ar-Ge ve Ürün Geliştirme",
    description:
      "Yeni bir malzeme, ürün veya üretim yöntemi geliştirirken belirsizlikleri azaltmak için mühendislik verisine ihtiyaç var. Amacımız yalnızca mevcut olanı test etmek değil, daha iyisini geliştirmeye katkı sağlamak.",
    bullets: [
      "Malzeme seçimi ve deneysel çalışmalar",
      "Karakterizasyon ve performans değerlendirmesi",
      "Teknik problem çözme",
      "Üniversite–sanayi işbirliği ve proje ortaklıkları",
    ],
  },
  {
    tag: "04",
    title: "Kalite ve Tedarikçi Kalitesi",
    description:
      "Üretim kalitesinin başlangıç noktası çoğu zaman tedarik edilen malzemedir. Kaliteyi son kontrolde aramak yerine, sürecin başında güvence altına almayı hedefliyoruz.",
    bullets: [
      "Malzeme kabul süreçleri",
      "Teknik doküman ve sertifika incelemesi",
      "Uygunsuzlukların teknik değerlendirilmesi",
      "Tedarikçi kalite süreç desteği",
    ],
  },
];

export default function Services() {
  return (
    <div className="border-t border-line">
      {SERVICES.map((service, index) => (
        <article
          key={service.tag}
          className={`border-b border-line py-10 ${
            index % 2 === 1 ? "bg-paper" : ""
          }`}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-2">
              <span className="font-mono text-xs text-steel">
                {service.tag}
              </span>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-xl font-medium tracking-tight">
                {service.title}
              </h3>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10 md:items-start">
            <div className="md:col-span-2" />
            <div className="md:col-span-4">
              <p className="leading-relaxed text-navy/70">
                {service.description}
              </p>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <ul className="space-y-3">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-sm leading-relaxed text-navy/70"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export { SERVICES };
