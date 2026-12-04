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
    title: "Malzeme testleri ve hasar analizi",
    summary:
      "Mekanik test, sertlik, metalografi ve kırık yüzey incelemesi. Numune laboratuvarımıza gelir, sonuç yorumlu raporla döner.",
    body: [
      "Bir malzemenin kâğıt üzerinde ne olduğu ile gerçekte ne olduğu her zaman örtüşmez. Sertifikadaki değerleri doğrulamak, partiler arasındaki farkı görmek ya da sahada kırılan bir parçanın nedenini bulmak için ölçmek gerekir.",
      "Testlerin büyük bölümünü kendi laboratuvarımızda yapıyoruz. Numune hazırlığından rapora kadar süreç tek elde kalıyor; bir sonuç beklenmedik çıktığında aynı numuneye geri dönüp bakabiliyoruz.",
    ],
    scope: [
      "Çekme, sertlik ve darbe testleri",
      "Metalografik inceleme, mikroyapı ve tane boyutu",
      "Kırık yüzey ve hasar analizi",
      "Malzeme doğrulama (sertifika ile karşılaştırma)",
      "Kaplama ve ısıl işlem derinliği ölçümleri",
    ],
    output:
      "Ölçüm değerleri, kullanılan standart, fotoğraflar ve sonucun parçanız için ne anlama geldiğini açıklayan mühendislik yorumu.",
    photo: {
      src: "/images/photos/microscope-objectives.jpg",
      alt: "Metalografik mikroskobun objektifleri ve numune tablası",
    },
  },
  {
    slug: "malzeme-danismanligi",
    code: "02",
    title: "Malzeme danışmanlığı",
    summary:
      "Doğru malzemeyi seçmek ya da mevcut malzemeyi yeniden değerlendirmek. Maliyet, dayanım ve üretilebilirlik birlikte ele alınır.",
    body: [
      "Malzeme seçimi çoğu zaman alışkanlıkla yapılır: önceki projede ne kullanıldıysa o. Bu bazen gereğinden pahalı, bazen de sahada yetersiz bir çözüme yol açar.",
      "Parçanın çalışma koşullarını, üretim yöntemini ve bütçenizi birlikte ele alıyoruz. Gerekirse alternatif malzemeleri test ederek karşılaştırıyoruz; öneriyi varsayıma değil ölçüme dayandırıyoruz.",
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
      src: "/images/photos/parts-on-drawings.jpg",
      alt: "Teknik resimlerin üzerinde duran iki işlenmiş metal parça",
    },
  },
  {
    slug: "ar-ge",
    code: "03",
    title: "Ar-Ge ve ürün geliştirme",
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
      src: "/images/photos/lathe-machining.jpg",
      alt: "Torna tezgâhında işlenen metal mil",
    },
  },
  {
    slug: "tedarikci-kalitesi",
    code: "04",
    title: "Kalite ve tedarikçi kalitesi",
    summary:
      "Gelen malzemenin kabul kontrolü, sertifika incelemesi ve uygunsuzlukların teknik değerlendirmesi.",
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
      src: "/images/photos/factory-interior.jpg",
      alt: "Ağır sanayi tesisinin iç mekânı, vinçler ve çelik konstrüksiyon",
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
    slug: "sivil-havacilik",
    title: "Sivil havacılık",
    lead: "Küçük bir malzeme sapması, büyük bir güvenlik sorusuna dönüşebilir.",
    body: "Havacılıkta izlenebilirlik ve tekrarlanabilirlik pazarlık konusu değildir. Alüminyum, titanyum ve yüksek dayanımlı çelik parçalarda malzeme doğrulama, mikroyapı kontrolü ve hasar incelemesi yapıyoruz.",
    topics: [
      "Al ve Ti alaşımlarında mikroyapı kontrolü",
      "Isıl işlem doğrulaması",
      "Bakım sırasında bulunan hasarların incelenmesi",
    ],
    photo: {
      src: "/images/photos/aviation-turbine.jpg",
      alt: "Yolcu uçağı motorunun fan kanatları ve göbeği",
    },
  },
  {
    slug: "savunma",
    title: "Savunma ve askeri havacılık",
    lead: "Şartnameye uygunluk ve belgelenebilir sonuç.",
    body: "Savunma projelerinde her test sonucunun arkasında izlenebilir bir kayıt olması gerekir. Numune kabulünden rapora kadar her adımı belgeliyor, gizlilik gerektiren işlerde erişimi proje ekibiyle sınırlı tutuyoruz.",
    topics: [
      "Şartname bazlı malzeme kabul testleri",
      "Kaynaklı birleştirmelerin değerlendirilmesi",
      "Prototip parçaların karakterizasyonu",
    ],
    photo: {
      src: "/images/photos/jet-engine-closeup.jpg",
      alt: "Jet motoru türbininin siyah beyaz yakın çekimi",
    },
  },
  {
    slug: "denizcilik",
    title: "Denizcilik ve gemi inşa",
    lead: "Tuzlu su, titreşim ve yıllarca süren servis ömrü.",
    body: "Deniz ortamı malzemeyi korozyon ve yorulmayla aynı anda zorlar. Gemi inşa ve yan sanayide sac, profil, kaynak ve bağlantı elemanlarında test ve hasar analizi yapıyoruz.",
    topics: [
      "Gemi inşa çeliklerinde darbe ve çekme testleri",
      "Kaynak bölgesi metalografisi",
      "Korozyon kaynaklı hasarların incelenmesi",
    ],
    photo: {
      src: "/images/photos/shipyard-tug.jpg",
      alt: "Limanda konteyner gemisi, vinçler ve römorkörler",
    },
  },
  {
    slug: "endustriyel-uretim",
    title: "Endüstriyel üretim",
    lead: "Makine parçasından çelik konstrüksiyona.",
    body: "Otomotiv yan sanayi, makine imalatı, enerji ekipmanları ve döküm–dövme tesisleri en sık çalıştığımız alanlar. Buradaki sorular genelde nettir: bu parti neden farklı davranıyor, bu parça neden erken kırıldı?",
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
    text: "Hangi testlerin gerektiğini, kaç numune alınacağını, süreyi ve fiyatı yazılı olarak iletiriz. Emin olmadığımız bir nokta varsa önce telefonla konuşuruz.",
  },
  {
    code: "C",
    title: "Numune ve laboratuvar",
    text: "Numuneyi kargoyla gönderir ya da elden teslim edersiniz. Kayıt altına alınır, hazırlanır, test edilir.",
  },
  {
    code: "D",
    title: "Rapor",
    text: "Ölçüm sonuçları, fotoğraflar ve yorum. Raporu birlikte üzerinden geçmek isterseniz bir görüşme ayarlarız.",
  },
];

export const customerQuestions = [
  {
    question: "Parça sahada çatladı. Malzemeden mi, tasarımdan mı, kullanımdan mı?",
    answer: "Hasar analizi",
    href: "/hizmetler#malzeme-testleri",
  },
  {
    question: "Tedarikçi sertifikası 42 CrMo4 diyor. Gerçekten öyle mi?",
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
