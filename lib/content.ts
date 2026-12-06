export type Service = {
  slug: string;
  code: string;
  title: string;
  summary: string;
  body: string[];
  scope: string[];
  output: string;
  photo: { src: string; alt: string };
};

export const services: Service[] = [
  {
    slug: "malzeme-testleri",
    code: "01",
    title: "Mekanik test, metalografi ve hasar analizi",
    summary:
      "Çekme, sertlik, darbe, mikroyapı ve kırık yüzey incelemesi. Numune kendi laboratuvarımızda test edilir. Sonuç standart referanslı, yorumlu raporla döner.",
    body: [
      "Bir malzemenin kâğıt üzerinde ne olduğu ile gerçekte ne olduğu her zaman örtüşmez. Sertifikadaki değerleri doğrulamak, partiler arasındaki farkı görmek ya da sahada kırılan bir parçanın nedenini bulmak için ölçmek gerekir.",
      "Testlerin büyük bölümünü kendi laboratuvarımızda yapıyoruz. Numune hazırlığından rapora kadar süreç tek elde kalıyor. Bir sonuç beklenmedik çıktığında aynı numuneye geri dönüp bakabiliyoruz.",
    ],
    scope: [
      "Çekme, sertlik ve darbe testleri",
      "Metalografik inceleme, mikroyapı ve tane boyutu",
      "Kırık yüzey ve hasar analizi",
      "Malzeme doğrulama (sertifika ile karşılaştırma)",
      "Kaplama ve ısıl işlem derinliği ölçümleri",
    ],
    output:
      "Numune kimliği, uygulanan standart ve yılı, ölçüm değerleri, fotoğraflar ve sonucun parçanız için ne anlama geldiğini açıklayan mühendislik yorumu.",
    photo: {
      src: "/images/photos/service-testing-lab.jpg",
      alt: "Üniversal çekme test cihazlarının bulunduğu malzeme test laboratuvarı",
    },
  },
  {
    slug: "malzeme-danismanligi",
    code: "02",
    title: "Malzeme seçimi ve danışmanlık",
    summary:
      "Yeni bir parça için malzeme ve ısıl işlem seçimi ya da mevcut malzemenin yeniden değerlendirilmesi. Maliyet, dayanım ve üretilebilirlik birlikte ele alınır.",
    body: [
      "Malzeme seçimi çoğu zaman alışkanlıkla yapılır: önceki projede ne kullanıldıysa o. Bu bazen gereğinden pahalı, bazen de sahada yetersiz bir çözüme yol açar.",
      "Parçanın çalışma koşullarını, üretim yöntemini ve bütçenizi birlikte ele alıyoruz. Gerekirse alternatif malzemeleri test ederek karşılaştırıyoruz. Öneriyi varsayıma değil ölçüme dayandırıyoruz.",
    ],
    scope: [
      "Uygulamaya göre malzeme ve ısıl işlem seçimi",
      "Mevcut malzemenin yeniden değerlendirilmesi",
      "Maliyet ve performans karşılaştırması",
      "Korozyon, aşınma ve yorulma açısından uygunluk",
    ],
    output:
      "Gerekçeli malzeme önerisi, alternatiflerin karşılaştırma tablosu ve gerekiyorsa doğrulama testi planı.",
    photo: {
      src: "/images/photos/service-steel-stock.jpg",
      alt: "Depo raflarında farklı kesitlerde çelik çubuk ve profiller",
    },
  },
  {
    slug: "ar-ge",
    code: "03",
    title: "Ar-Ge ve karakterizasyon",
    summary:
      "Yeni bir ürün, malzeme ya da üretim yöntemi geliştirirken deney tasarımı, karakterizasyon ve teknik problem çözme.",
    body: [
      "Geliştirme aşamasında en pahalı şey belirsizliktir. Hangi parametrenin sonucu ne kadar etkilediğini bilmeden yapılan her deneme, zaman ve malzeme kaybı demektir.",
      "Deney planını sizinle birlikte kuruyor, numuneleri laboratuvarımızda karakterize ediyor ve sonuçları bir sonraki adıma karar verebileceğiniz şekilde raporluyoruz. Üniversitelerle yürütülen ortak projelerde sanayi tarafının teknik ortağı olarak da yer alıyoruz.",
    ],
    scope: [
      "Deney tasarımı ve numune planlaması",
      "Prototip ve deneme üretimlerinin karakterizasyonu",
      "Proses parametrelerinin malzemeye etkisinin incelenmesi",
      "Üniversite–sanayi ortak projeleri",
    ],
    output:
      "Deney planı, ara ve nihai karakterizasyon raporları, bir sonraki iterasyon için somut öneriler.",
    photo: {
      src: "/images/photos/service-lathe-closeup.jpg",
      alt: "CNC torna tezgâhında işlenen metal milin yakın çekimi",
    },
  },
  {
    slug: "tedarikci-kalitesi",
    code: "04",
    title: "Tedarikçi kalitesi ve malzeme kabul",
    summary:
      "Gelen malzemenin kabul testi, sertifika (EN 10204 3.1) incelemesi ve uygunsuz partilerin teknik değerlendirmesi.",
    body: [
      "Hatalı bir parti çoğu zaman üretim hattında, hatta müşteride fark edilir. O noktada maliyet çoktan oluşmuştur.",
      "Malzeme kabul kriterlerinizi birlikte tanımlıyor, şüpheli partileri test ediyor ve tedarikçinizle yapacağınız görüşmede kullanabileceğiniz teknik veriyi hazırlıyoruz.",
    ],
    scope: [
      "Malzeme kabul prosedürlerinin hazırlanması",
      "Sertifika ve teknik doküman incelemesi",
      "Uygunsuz partilerin test edilmesi ve değerlendirilmesi",
      "Tedarikçi denetimlerine teknik destek",
    ],
    output:
      "Kabul kriterleri, parti bazlı test raporları ve uygunsuzluk durumunda tedarikçiye iletilecek teknik değerlendirme.",
    photo: {
      src: "/images/photos/service-caliper-inspection.jpg",
      alt: "Dijital kumpasla bir parçanın ölçülmesi",
    },
  },
];

export type LabTest = {
  name: string;
  standards: string;
  detail: string;
};

/** Kendi laboratuvarımızda yapılan testler. Cihaz parkuruna göre güncellenmelidir. */
export const inHouseTests: LabTest[] = [
  {
    name: "Çekme testi",
    standards: "TS EN ISO 6892-1 · ASTM E8/E8M",
    detail: "Akma, çekme dayanımı, uzama, kesit daralması",
  },
  {
    name: "Sertlik — Vickers",
    standards: "TS EN ISO 6507-1 · ASTM E384",
    detail: "Makro ve mikro sertlik, sertlik profili",
  },
  {
    name: "Sertlik — Brinell / Rockwell",
    standards: "TS EN ISO 6506-1 · TS EN ISO 6508-1",
    detail: "Yığın malzeme ve ısıl işlem kontrolü",
  },
  {
    name: "Charpy darbe testi",
    standards: "TS EN ISO 148-1 · ASTM E23",
    detail: "Oda ve düşük sıcaklıkta tokluk",
  },
  {
    name: "Metalografi",
    standards: "ASTM E3 · ASTM E407 · ASTM E112",
    detail: "Numune hazırlama, dağlama, mikroyapı, tane boyutu",
  },
  {
    name: "Kalıntı değerlendirmesi",
    standards: "ASTM E45 · ISO 4967",
    detail: "Metalik olmayan kalıntıların sınıflandırılması",
  },
  {
    name: "Sertleşme derinliği",
    standards: "TS EN ISO 2639 · ISO 18203",
    detail: "Sementasyon, indüksiyon ve nitrürleme derinliği",
  },
  {
    name: "Kırık yüzey incelemesi",
    standards: "Stereo mikroskop · optik mikroskop",
    detail: "Kırılma başlangıcı, ilerleme izi, kırılma tipi",
  },
];

/** Anlaşmalı laboratuvarlar üzerinden yürütülen testler. */
export const partnerTests = [
  "Spektral kimyasal analiz (OES)",
  "Taramalı elektron mikroskobu (SEM) ve EDS",
  "Yorulma testleri",
  "Tuz püskürtme ve diğer korozyon testleri",
  "Yüksek sıcaklıkta çekme ve sürünme",
];

export type Sector = {
  slug: string;
  title: string;
  lead: string;
  body: string;
  topics: string[];
  photo: { src: string; alt: string };
};

export const sectors: Sector[] = [
  {
    slug: "endustriyel-uretim",
    title: "Endüstriyel üretim",
    lead: "Gelen malzeme kontrolü, ısıl işlem sonrası sertlik, kaynaklı birleştirmeler ve üretimde çıkan çatlaklar.",
    body: "Otomotiv yan sanayi, makine imalatı, enerji ekipmanları ve döküm–dövme tesisleri hizmet verdiğimiz başlıca alanlar. Buradaki sorular genelde nettir: bu parti neden farklı davranıyor, bu parça neden erken kırıldı?",
    topics: [
      "Gelen malzeme kontrolü",
      "Isıl işlem ve yüzey sertleştirme doğrulaması",
      "Üretim hatası ve servis hasarı ayrımı",
    ],
    photo: {
      src: "/images/photos/steel-mill-ladle.jpg",
      alt: "Çelikhanede vinçle taşınan sıvı metal potası",
    },
  },
  {
    slug: "sivil-havacilik",
    title: "Sivil havacılık",
    lead: "Alüminyum, titanyum ve yüksek dayanımlı çelik parçalarda malzeme doğrulama ve hasar incelemesi.",
    body: "Havacılıkta izlenebilirlik ve tekrarlanabilirlik pazarlık konusu değildir. Alüminyum, titanyum ve yüksek dayanımlı çelik parçalarda malzeme doğrulama, mikroyapı kontrolü ve hasar incelemesi yapıyoruz.",
    topics: [
      "Al ve Ti alaşımlarında mikroyapı kontrolü",
      "Isıl işlem doğrulaması",
      "Bakım sırasında bulunan hasarların incelenmesi",
    ],
    photo: {
      src: "/images/photos/jet-engine-closeup.jpg",
      alt: "Jet motoru türbininin siyah beyaz yakın çekimi",
    },
  },
  {
    slug: "savunma-sanayi",
    title: "Savunma sanayi",
    lead: "Şartnamede istenen testler, kaynak değerlendirmesi ve her numune için izlenebilir kayıt.",
    body: "Zırh çeliklerinden kaynaklı gövde yapılarına kadar savunma projelerinde her malzemenin şartnameye uygunluğu belgelenmelidir. Kara araçları, silah sistemleri ve alt sistem tedarikçileri için malzeme kabul testleri, kaynak değerlendirmesi ve hasar analizi yapıyoruz.",
    topics: [
      "Zırh ve yüksek dayanımlı çeliklerde mekanik testler",
      "Kaynaklı gövde yapılarının değerlendirilmesi",
      "Prototip ve ilk numune parçaların karakterizasyonu",
    ],
    photo: {
      src: "/images/photos/defense-helicopter-rotor.jpg",
      alt: "Askerî helikopterin rotor göbeği ve motor hava girişlerinin önden görünümü",
    },
  },
  {
    slug: "denizcilik",
    title: "Denizcilik ve gemi inşa",
    lead: "Sac, profil ve kaynak bölgelerinde test, korozyon ve yorulma kaynaklı hasarların incelenmesi.",
    body: "Deniz ortamı malzemeyi korozyon ve yorulmayla aynı anda zorlar. Gemi inşa ve yan sanayide sac, profil, kaynak ve bağlantı elemanlarında test ve hasar analizi yapıyoruz.",
    topics: [
      "Gemi inşa çeliklerinde darbe ve çekme testleri",
      "Kaynak bölgesi metalografisi",
      "Korozyon kaynaklı hasarların incelenmesi",
    ],
    photo: {
      src: "/images/photos/shipbuilding-dry-dock.jpg",
      alt: "Kuru havuzda inşa hâlindeki geminin kırmızı gövdesi ve iskeleler",
    },
  },
];

export const processSteps = [
  {
    code: "A",
    title: "Talep",
    text: "Formu doldurursunuz ya da bize yazarsınız. Parçayı, malzemeyi ve sorunu anlatmanız yeterli.",
  },
  {
    code: "B",
    title: "Teklif ve test planı",
    text: "Hangi testlerin hangi standarda göre yapılacağını, numune sayısını, teslim tarihini ve fiyatı yazılı olarak iletiriz. Belirsiz bir nokta varsa önce telefonla konuşuruz.",
  },
  {
    code: "C",
    title: "Numune ve laboratuvar",
    text: "Numuneyi kargoyla gönderir ya da elden teslim edersiniz. Kayıt altına alınır, hazırlanır, test edilir.",
  },
  {
    code: "D",
    title: "Rapor ve değerlendirme",
    text: "Ölçüm sonuçları, uygulanan standartlar, fotoğraflar ve mühendislik yorumu. Raporu birlikte üzerinden geçmek isterseniz bir görüşme ayarlarız."
  },
];

export const customerQuestions = [
  {
    question: "Parça sahada çatladı. Malzemeden mi, tasarımdan mı, kullanımdan mı?",
    answer: "Hasar analizi",
    href: "/hizmetler#malzeme-testleri",
  },
  {
    question: "Tedarikçi sertifikası 42CrMo4 diyor. Gerçekten öyle mi?",
    answer: "Malzeme doğrulama",
    href: "/hizmetler#malzeme-testleri",
  },
  {
    question: "Yeni partiden gelen parçalar işlemede farklı davranıyor.",
    answer: "Tedarikçi kalitesi",
    href: "/hizmetler#tedarikci-kalitesi",
  },
  {
    question: "Daha hafif, daha ucuz bir malzemeye geçebilir miyiz?",
    answer: "Malzeme danışmanlığı",
    href: "/hizmetler#malzeme-danismanligi",
  },
  {
    question: "Isıl işlem sonrası sertlik tutmuyor.",
    answer: "Sertlik ve metalografi",
    href: "/laboratuvar",
  },
];

export const quoteServiceOptions = [
  { value: "test", label: "Malzeme testi" },
  { value: "hasar", label: "Hasar analizi" },
  { value: "danismanlik", label: "Malzeme danışmanlığı" },
  { value: "arge", label: "Ar-Ge / ürün geliştirme" },
  { value: "kalite", label: "Tedarikçi kalitesi" },
  { value: "belirsiz", label: "Emin değilim" },
] as const;

export const quoteTimelineOptions = [
  { value: "acil", label: "Acil (1 hafta içinde)" },
  { value: "normal", label: "2–3 hafta" },
  { value: "esnek", label: "Esnek" },
] as const;
