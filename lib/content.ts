export type Service = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  scope: string[];
  output: string;
  /** Ana sayfadaki hizmet şeridinde gösterilir. Geri plandaki hizmetler false. */
  featured: boolean;
  photo?: { src: string; alt: string };
};

/** Kullanılan yazılımlar. Yalnızca gerçekten kullanılanlar yazılır. */
export const software = ["Thermo-Calc", "ANSYS", "Python"] as const;

export const services: Service[] = [
  {
    slug: "malzeme-tasarimi",
    title: "Yeni malzeme keşfi ve tasarımı",
    summary:
      "Hedef özelliklere uyan alaşım bileşimini deneme üretimine girmeden hesaplıyoruz. Seçilen bileşimleri laboratuvarımızda doğruluyoruz.",
    body: [
      "Yeni bir alaşım geliştirmek çoğu zaman onlarca deneme eriyiği demektir. Her eriyik malzeme, zaman ve fırın süresi harcar.",
      "Thermo-Calc ile faz dengelerini ve dönüşüm sıcaklıklarını hesaplıyor, Python ile çok sayıda bileşimi tarayıp hedefe en yakın olanları seçiyoruz. Seçilen bileşimleri laboratuvarımızda üretilen numunelerle doğruluyoruz.",
    ],
    scope: [
      "Faz diyagramı ve faz oranı hesapları",
      "Bileşim taraması ve sıralama",
      "Isıl işlem penceresinin belirlenmesi",
      "Mevcut alaşımda bileşim optimizasyonu",
    ],
    output: "Önerilen bileşimler, gerekçeli hesap raporu ve laboratuvardaki doğrulama ölçümleri.",
    featured: true,
    photo: {
      src: "/images/photos/alloy-melt-crucible.jpg",
      alt: "Fırında kızaran potada eriyen alaşım parçaları",
    },
  },
  {
    slug: "karakterizasyon-dijital-ikiz",
    title: "Malzeme karakterizasyonu ve dijital ikizler",
    summary:
      "Malzemeyi laboratuvarda ölçüyor, ölçümden malzemenin ya da parçanın sayısal modelini kuruyoruz.",
    body: [
      "Bir dijital ikiz, malzemenizin ölçülmüş davranışını taşıyan bir modeldir. Model ne kadar iyi olursa yeni bir senaryoyu denemek o kadar ucuzlar.",
      "Çekme, sertlik ve mikroyapı ölçümleriyle malzeme modelini kalibre ediyor, bu modeli ANSYS’te parçanın davranışını tahmin etmek için kullanıyoruz. Modelin tahminini yeniden ölçümle karşılaştırıyoruz.",
    ],
    scope: [
      "Mekanik ve metalografik karakterizasyon",
      "Malzeme modeli kalibrasyonu",
      "Parça ölçeğinde simülasyon",
      "Ölçüm ve model karşılaştırması",
    ],
    output: "Ölçüm raporu, kalibre edilmiş malzeme modeli ve modelin ölçümle karşılaştırması.",
    featured: true,
    photo: {
      src: "/images/photos/cnc-milling-coolant.jpg",
      alt: "Kesme sıvısı altında metal parçayı işleyen CNC freze takımı",
    },
  },
  {
    slug: "surec-optimizasyonu",
    title: "Üretim süreci optimizasyonu",
    summary:
      "Isıl işlem, kaynak ve diğer proses parametrelerini hesapla daraltıyor, deneme sayısını azaltıyoruz.",
    body: [
      "Bir proses parametresini değiştirmek üretimde risktir. Yanlış bir deneme hurda parça ve kaybolan hat süresi demektir.",
      "Soğuma hızını, sıcaklığı ya da süreyi önce hesapta değiştiriyor, mikroyapı ve özellik üzerindeki etkisini görüyoruz. Sahaya yalnızca en iyi seçenek gider ve sonucu laboratuvarda ölçerek doğrularız.",
    ],
    scope: [
      "Isıl işlem parametre optimizasyonu",
      "Kaynak süreci ve ısıdan etkilenen bölge",
      "Proses kaynaklı hataların nedeni",
      "Deneme planı tasarımı",
    ],
    output: "Önerilen parametre aralığı, hesap ve ölçüm karşılaştırması ve deneme planı.",
    featured: true,
    photo: {
      src: "/images/photos/heat-treatment-rods.jpg",
      alt: "Isıl işlem fırınında kızaran metal çubuklar",
    },
  },
  {
    slug: "yazilim-danismanlik",
    title: "Yazılım geliştirme ve danışmanlık",
    summary:
      "Malzeme ve proses hesaplarınızı Python ile otomatikleştiriyor, ekibinize yöntem desteği veriyoruz.",
    body: [
      "Pek çok firmada malzeme hesapları dağınık Excel dosyalarında yaşar. Dosyayı hazırlayan kişi ayrılınca hesabın nasıl yapıldığı da kaybolur.",
      "Bu hesapları tekrar kullanılabilir, test edilmiş Python araçlarına çeviriyoruz. Ölçüm verinizi düzenliyor, raporlamayı otomatikleştiriyor ve ekibinizin araçları kendi başına kullanabilmesini sağlıyoruz.",
    ],
    scope: [
      "Hesap ve veri işleme araçları",
      "Ölçüm verisi düzenleme ve analiz",
      "Rapor otomasyonu",
      "Yöntem danışmanlığı",
    ],
    output: "Kaynak kodu, kullanım belgesi ve ekibinize kısa bir eğitim.",
    featured: true,
  },
  {
    slug: "cok-olcekli-modelleme",
    title: "Çok ölçekli modelleme ve simülasyon",
    summary: "Mikroyapıdan parçaya, farklı ölçeklerdeki modelleri birbirine bağlıyoruz.",
    body: [
      "Bazı sorunlar tek bir ölçekte açıklanamaz. Bu durumlarda mikroyapı ölçeğindeki hesapları parça ölçeğindeki simülasyonlara bağlıyoruz.",
    ],
    scope: [],
    output: "",
    featured: false,
  },
];

export type LabTest = {
  name: string;
  standards: string;
  detail: string;
};

/** Doğrulama için kendi laboratuvarımızda yapılan ölçümler. Cihaz parkuruna göre güncellenmelidir. */
export const inHouseTests: LabTest[] = [
  {
    name: "Çekme testi",
    standards: "TS EN ISO 6892-1 · ASTM E8/E8M",
    detail: "Akma, çekme dayanımı, uzama, kesit daralması",
  },
  {
    name: "Sertlik — Vickers",
    standards: "TS EN ISO 6507-1 · ASTM E92 · ASTM E384",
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
    standards: "TS EN ISO 18203",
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
    lead: "Isıl işlem ve kaynak parametrelerinin hesapla belirlenmesi, deneme üretiminin azaltılması.",
    body: "Otomotiv yan sanayi, makine imalatı, enerji ekipmanları ve döküm–dövme tesisleri hizmet verdiğimiz başlıca alanlar. Buradaki sorular genelde nettir: bu süreci daha kısa, daha ucuz ya da daha güvenilir yapabilir miyiz?",
    topics: [
      "Isıl işlem parametrelerinin optimizasyonu",
      "Kaynak sürecinin ve ısıdan etkilenen bölgenin hesabı",
      "Proses hesaplarının yazılıma dökülmesi",
    ],
    photo: {
      src: "/images/photos/molten-steel-pour.jpg",
      alt: "Ergitme ocağından potaya dökülen sıvı metal",
    },
  },
  {
    slug: "sivil-havacilik",
    title: "Sivil havacılık",
    lead: "Alüminyum, titanyum ve yüksek dayanımlı çeliklerde mikroyapı hesabı ve ölçümle doğrulama.",
    body: "Havacılıkta izlenebilirlik ve tekrarlanabilirlik pazarlık konusu değildir. Her hesabın hangi varsayımla yapıldığı ve hangi ölçümle doğrulandığı raporda açıkça yazılır.",
    topics: [
      "Al ve Ti alaşımlarında faz ve mikroyapı hesapları",
      "Isıl işlem penceresinin belirlenmesi",
      "Malzeme modeli kalibrasyonu ve doğrulama",
    ],
    photo: {
      src: "/images/photos/jet-engine-sunset.jpg",
      alt: "Gün batımında bulutların üzerinde uçan yolcu uçağının motoru",
    },
  },
  {
    slug: "savunma-sanayi",
    title: "Savunma sanayi",
    lead: "Zırh ve yüksek dayanımlı çeliklerde malzeme tasarımı, kaynak hesabı ve izlenebilir doğrulama.",
    body: "Zırh çeliklerinden kaynaklı gövde yapılarına kadar savunma projelerinde her malzemenin şartnameye uygunluğu belgelenmelidir. Malzeme ve süreç seçeneklerini hesapla daraltıyor, sonucu ölçümle belgeliyoruz.",
    topics: [
      "Yüksek dayanımlı çeliklerde bileşim ve ısıl işlem hesabı",
      "Kaynaklı yapılarda ısıdan etkilenen bölge",
      "Prototip parçaların karakterizasyonu",
    ],
    photo: {
      src: "/images/photos/fighter-jet-hangar.jpg",
      alt: "Hangarda duran savaş uçağının önden görünümü",
    },
  },
  {
    slug: "denizcilik",
    title: "Denizcilik ve gemi inşa",
    lead: "Gemi inşa çeliklerinde kaynak hesabı, malzeme modeli ve ölçümle doğrulama.",
    body: "Deniz ortamı malzemeyi korozyon ve yorulmayla aynı anda zorlar. Gemi inşa ve yan sanayide sac, profil ve kaynaklı birleştirmeler için hesap ve doğrulama yapıyoruz.",
    topics: [
      "Kaynak sürecinin ve çarpılmanın hesabı",
      "Gemi inşa çeliklerinde darbe ve çekme doğrulaması",
      "Kaynak bölgesi mikroyapı tahmini",
    ],
    photo: {
      src: "/images/photos/ship-dry-dock.jpg",
      alt: "Yüzer havuzda bakımdaki tanker ve tersane vinçleri",
    },
  },
];

export const processSteps = [
  {
    code: "A",
    title: "Soru",
    text: "Malzemeyi, süreci ve hedefi anlatırsınız. Elinizdeki bileşim, teknik resim ya da ölçüm verisi işimizi hızlandırır.",
  },
  {
    code: "B",
    title: "Hesap",
    text: "Seçenekleri Thermo-Calc, ANSYS ve Python ile hesaplarız. Hangi varsayımla çalıştığımızı baştan yazarız.",
  },
  {
    code: "C",
    title: "Doğrulama",
    text: "En umut verici seçenekleri laboratuvarımızda ölçeriz. Hesap ile ölçüm birbirini tutmuyorsa nedenini buluruz.",
  },
  {
    code: "D",
    title: "Rapor",
    text: "Hesap, ölçüm ve öneri tek raporda. Raporu birlikte üzerinden geçmek isterseniz bir görüşme ayarlarız.",
  },
];

export const customerQuestions = [
  {
    question: "Bu alaşıma biraz molibden eklesek ne değişir?",
    answer: "Malzeme tasarımı",
    href: "/hizmetler#malzeme-tasarimi",
  },
  {
    question: "Isıl işlem süresini kısaltabilir miyiz?",
    answer: "Süreç optimizasyonu",
    href: "/hizmetler#surec-optimizasyonu",
  },
  {
    question: "Deneme üretim sayısını nasıl azaltırız?",
    answer: "Süreç optimizasyonu",
    href: "/hizmetler#surec-optimizasyonu",
  },
  {
    question: "Elimizdeki test verisinden bir model çıkarabilir miyiz?",
    answer: "Dijital ikiz",
    href: "/hizmetler#karakterizasyon-dijital-ikiz",
  },
  {
    question: "Hesaplarımızı Excel’den kurtarmak istiyoruz.",
    answer: "Yazılım geliştirme",
    href: "/hizmetler#yazilim-danismanlik",
  },
];

export const quoteServiceOptions = [
  { value: "tasarim", label: "Malzeme keşfi ve tasarımı" },
  { value: "karakterizasyon", label: "Karakterizasyon ve dijital ikiz" },
  { value: "surec", label: "Üretim süreci optimizasyonu" },
  { value: "yazilim", label: "Yazılım ve danışmanlık" },
  { value: "modelleme", label: "Çok ölçekli modelleme" },
  { value: "dogrulama", label: "Laboratuvar ölçümü" },
  { value: "belirsiz", label: "Emin değilim" },
] as const;

export const quoteTimelineOptions = [
  { value: "acil", label: "Acil (1 hafta içinde)" },
  { value: "normal", label: "2–3 hafta" },
  { value: "esnek", label: "Esnek" },
] as const;
