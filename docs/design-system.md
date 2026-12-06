# NASVEL tasarım sistemi

Sitenin görsel dili bir **test raporu** gibi çalışır: ince çizgiler, tablolar, numaralı bölümler,
tek vurgu rengi (turuncu). Süs için eklenen öğe yoktur; her teknik detay (ölçek çubuğu, numune kodu,
standart numarası) bir bilgi taşır.

Tüm token'lar [app/globals.css](../app/globals.css) içindeki `@theme` bloğunda tanımlıdır ve
Tailwind sınıfı olarak kullanılır (`bg-ink`, `text-h2`, `py-section` gibi). Koda doğrudan HEX
değeri, rastgele piksel değeri ya da yeni renk yazılmaz.

## Renk

Palet: grafit, kum ve çelik mavisi; tek turuncu vurgu. Logo değiştirilmez; koyu zeminde `logo-white.png` kullanılır.

| Token | HEX | Kullanım |
|---|---|---|
| `paper` | `#F6F3EE` | Ana zemin (kum) |
| `paper-2` | `#EAE5DC` | Bölüm ayrımı (sorular, süreç) |
| `white` | `#FFFEFB` | Kartlar, form alanları |
| `ink` | `#16191D` | Metin; koyu bölümler (laboratuvar, teklif bandı) |
| `ink-2` | `#0F1215` | Başlık çubuğu ve footer |
| `stage` → `stage-mid` → `stage-end` | `#181A1F` → `#1C1F25` → `#1F232A` | Ana sayfa giriş sahnesi: antrasit gradyan (`hero-bg`), çizgisiz |
| `stage-2` / `stage-2-line` | `#121418` / `#3A3F47` | Girişin altındaki hizmet şeridi; sahneden bir ton koyu antrasit |
| `red` | `#FF3130` | Şu an kullanılmıyor (logodaki kırmızı nokta; eski kafes grafiğinin çekirdeği) |
| `steel` | `#5B6066` | Açık zeminde ikincil metin |
| `steel-light` | `#A9B4B6` | Koyu zeminde ikincil metin |
| `grade` | `#2B4A63` | Yalnızca `photo-grade`: sektör fotoğraflarındaki ortak soğuk ton katmanı |
| `line` / `line-dark` | `#DDD7CC` / `#424850` | Ayırıcı çizgiler (açık / koyu zemin) |
| `accent` | `#E8731C` | Birincil buton, ikon, aktif durum, işaret çizgileri; koyu zeminde vurgu |
| `accent-ink` | `#9A4510` | Açık zeminde turuncu metin |
| `alert` / `alert-light` | `#B42318` / `#FF7A6B` | Yalnızca form hataları |

Kurallar:
- Turuncu buton yazısı her zaman grafit (`ink`, 5,9:1).
- `#E8731C` açık zeminde metin olarak kullanılmaz; orada `accent-ink`.
- Odak halkası açık zeminde grafit, koyu zeminde turuncu.

## Tipografi

| Aile | Token | Kullanım |
|---|---|---|
| Archivo (dar genişlik ayarı) | `font-display` | Başlıklar, etiketler (`label-caps`), başlık çubuğu menüsü (`nav-caps`), slogan |
| Source Sans 3 | `font-sans` | Gövde metni, form, navigasyon |
| IBM Plex Mono | `font-mono` | Yalnızca veri: standart kodu, ölçüm değeri, numune kodu. Büyük harfe çevrilmez |

| Token | Boyut | Satır yüksekliği | Kullanım |
|---|---|---|---|
| `text-hero` | 42 → 84 px | 0,98 | Yalnızca ana sayfa giriş başlığı (dar, kalın Archivo) |
| `text-display` | 36 → 56 px | 1,05 | Geniş kolondaki sayfa başlığı (`PageIntro`) |
| `text-h1` | 32 → 46 px | 1,08 | Dar kolondaki ana başlık (ana sayfa girişi) |
| `text-h2` | 28 → 40 px | 1,1 | Bölüm başlığı |
| `text-h3` | 20 → 24 px | 1,2 | Liste ve kart başlığı |
| `lead` | 19 px, gövde fontu | 1,55 | Giriş paragrafı |
| `text-body` | 17 px | 1,6 | Gövde (varsayılan) |
| `text-small` | 15 px | 1,5 | Yardımcı metin, tablo hücresi |
| `text-caption` | 13 px | 1,45 | Görsel altyazısı, kaynak bilgisi |
| `label-caps` | 12 px, büyük harf, %12 harf aralığı | 1,4 | Bölüm etiketi, tablo başlığı |

Kurallar:
- Sayfada tek `h1`. Bölüm başlıkları `h2`, sıra atlanmaz.
- Büyük harf yalnızca `label-caps` ile verilir; İngilizce metinde `lang="en"` zorunludur (Türkçe "İ" dönüşümü).
- Alaşım ve birim gösterimleri (`42CrMo4`, `MPa`) büyük harfe çevrilmez: `normal-case`.

## Boşluk ve ızgara

- Taban birim 4 px (Tailwind ölçeği). Bileşen içi boşluklar 8 px'in katlarıdır.
- Bölüm dikey boşluğu: `py-section` (80 px), geniş ekranda `lg:py-section-lg` (120 px).
- Kap: `shell` sınıfı, en fazla 78 rem (1248 px), kenar boşluğu 20 px / 32 px (md+).
- Okuma genişliği: `max-w-copy` (40 rem).
- Izgara: 12 kolon, `gap-8`. Başlık 4–5 kolon, içerik 6–7 kolon. Ardışık iki bölüm aynı yerleşimi
  kullanmaz (başlık solda → görsel solda → tam genişlik liste gibi değişir).

## Kesme noktaları

Tailwind varsayılanları kullanılır: `sm` 640 px, `md` 768 px, `lg` 1024 px, `xl` 1280 px.
Çok kolonlu yerleşimler `lg`'de başlar; `md`'de en fazla iki kolon. 390 px genişlikte yatay kaydırma olmaz.

## Çizgi, köşe ve gölge

- Ayırıcılar 1 px: açık zeminde `border-line`, vurgulu üst çizgi `border-ink`, koyu zeminde `border-line-dark`.
- Köşe yuvarlatma yoktur (`--radius-*` sıfırlandı). Tek istisna yükleme göstergesi (`rounded-full`).
- Gölge, gradyan ve bulanıklık kullanılmaz (tek istisna ana sayfa giriş sahnesi: `hero-bg` ve `hero-glow`).

## Hareket

Tek istisna ana sayfa giriş sahnesidir: [components/hero-lattice.tsx](../components/hero-lattice.tsx)
yavaşça dönen 2×2×2 HMK (BCC) kafesini canvas üzerinde çizer. Kafesin içinde HMK'nın ana kayma sistemi
{110}<111> gösterilir: (110) kayma düzlemi soluk turuncu bir yüzey ve kesikli kenarla belirir, bu düzlemde bir
kenar dislokasyonu turuncu, parlayan bir çizgi olarak [-111] yönünde ilerler. Dislokasyon çekirdeğine yakın
atomlar geçici olarak kayar ve turuncuya döner; çizgi geçtikten sonra kafes yeniden kusursuz olur (döngü 9 sn).
Ekran dışında ve sekme gizliyken durur, hareket azaltma tercihinde dislokasyon düzlemin ortasındayken sabit
tek kare çizer. Arkasında `hero-glow` ile hafif turuncu bir ışık süzmesi vardır.

Alternatif giriş animasyonları da hazır durur ama kullanılmaz: [components/hero-ascan.tsx](../components/hero-ascan.tsx)
(açılı problu ultrasonik muayene ve A-tarama ekranı) ve
[components/hero-microstructure.tsx](../components/hero-microstructure.tsx) (tane yapısı, 50 µm ölçek çubuğu).
Değiştirmek için `app/page.tsx` içindeki içe aktarmayı değiştirmek ve `hero-glow` konumunu grafiğe göre ayarlamak yeter.

Bunun dışında yalnızca geri bildirim: renk değişimi 150 ms, ok kayması ve çizgi uzaması 200–300 ms,
`ease-snap` eğrisi. Kaydırmaya bağlı animasyon yoktur. `prefers-reduced-motion` tüm geçişleri kapatır.

## Görseller

1. Görseller şimdilik ücretsiz Unsplash stok fotoğraflarıdır; aynı görsel sitede iki kez kullanılmaz.
   Kaynak listesi: [GORSEL-KAYNAKLARI.md](../GORSEL-KAYNAKLARI.md).
2. Görsellerin altında altyazı ya da kaynak bilgisi yazmaz. NASVEL'in kendi fotoğrafları geldiğinde
   aynı dosya adıyla değiştirilir.
3. Malzeme yakın planları (ölçüm, yüzey, kesit) tercih edilir; dekoratif hover efekti (gri tonlama,
   renk geçişi) kullanılmaz.
4. Fotoğraflar `quality` 90 ile sunulur (`next.config.ts` → `images.qualities`).
5. `next/image` ile `sizes` her zaman doğru verilir; yalnızca ilk ekrandaki görsel `priority` alır.

## Bileşenler

Her bileşenin tek bir görevi vardır. Yeni varyant eklemeden önce mevcut olanın yetip yetmediğine bakın.

| Bileşen | Dosya | Görevi |
|---|---|---|
| `ButtonLink` | [components/ui.tsx](../components/ui.tsx) | Sayfadaki asıl eylem. `primary` (turuncu, ekranda bir tane), `outline` (açık zemin), `outline-light` (koyu zemin) |
| `TextLink` | components/ui.tsx | İkincil eylem; butonla yarışmaz. Altı çizili + ok |
| `Marker` | components/ui.tsx | Bölüm etiketi: turuncu kısa çizgi + `label-caps`. Ana sayfada kullanılmaz; her bölüme etiket koymak şablon hissi verir |
| `SectionHeader` | components/ui.tsx | Etiket + `h2` + isteğe bağlı açıklama. Tüm bölüm başlıkları bununla kurulur |
| `PageIntro` | components/ui.tsx | İç sayfaların açılış bloğu |
| `QuoteBand` | components/ui.tsx | Sayfa sonundaki teklif çağrısı (koyu bant) |
| `ArrowIcon` | components/ui.tsx | Tüm bağlantı oklarının tek kaynağı (metin oku `→` kullanılmaz; fontlarda yok) |
| `FieldShell`, `InputField`, `TextareaField`, `ConsentField`, `SubmitButton` | [components/form-fields.tsx](../components/form-fields.tsx) | Etiket, ipucu, hata ve ARIA bağlantılarıyla form alanları |
| `HeroLattice` | [components/hero-lattice.tsx](../components/hero-lattice.tsx) | Ana sayfa giriş sahnesi: dönen HMK kafes ve kayan kenar dislokasyonu (dekoratif, `aria-hidden`) |
| `HeroAscan`, `HeroMicrostructure` | components/hero-ascan.tsx, components/hero-microstructure.tsx | Yedek giriş animasyonları; şu an kullanılmıyor |
| `SiteHeader` | [components/site-header.tsx](../components/site-header.tsx) | Koyu çubuk, fildişi `nav-caps` menü (Archivo, büyük harf): beyaz logo, ana menü (aktif sayfa `aria-current`), "Teklif iste" butonu, mobil menü (Esc ile kapanır) |
| `SiteFooter` | [components/site-footer.tsx](../components/site-footer.tsx) | Hizmetler, kurumsal bağlantılar, iletişim ve yasal bilgiler |
| `Unverified` | [components/pending.tsx](../components/pending.tsx) | Doğrulanmamış içeriği canlı sitede gizler (aşağıya bakın) |

### Navigasyon

- Menü sırası: Hizmetler · Laboratuvar · Sektörler · Hakkımızda · İletişim. Sağda tek buton: **Teklif iste**.
- Birincil eylemin adı her yerde aynıdır: "Teklif iste".
- Aktif sayfa turuncu alt çizgi ve `aria-current="page"` ile gösterilir.

### Form öğeleri

- Etiket her zaman alanın üstünde; yer tutucu metin etiketin yerine geçmez.
- Zorunlu alan turuncu yıldız, isteğe bağlı alan "İsteğe bağlı" etiketi taşır.
- Hata metni alanın altında, `alert` renginde; alan `aria-invalid` ve `aria-describedby` ile bağlanır.
- Odak: koyu çerçeve + turuncu 3 px halka. Seçim kutuları ve radyo grupları çip görünümündedir.

## Doğrulanmamış içerik

NASVEL'e ait bilgiler (testler, standartlar, süreler, sektörler, akreditasyon) uydurulmaz.

- Doğrulama durumu tek yerde tutulur: [lib/verification.ts](../lib/verification.ts).
- `<Unverified item="...">` içindeki içerik geliştirme ortamında işaretsiz görünür (önizleme),
  canlı sitede doğrulanana kadar hiç işlenmez. Geliştirmede görünen her şey canlıda görünmeyebilir.
- Akreditasyon, kalibrasyon ve benzeri güven bilgileri gerçek belgeler gelmeden yazılmaz.
- Bir bilgi doğrulandığında `verified` içindeki alanı `true` yapmak yeterlidir.

## Metin dili

- Başlıklar bilgi verir, slogan atmaz ("Hizmet verdiğimiz sektörler", "Teklif isteğinden rapora").
- Noktalı virgül kullanılmaz; iki cümle yazılır.
- Kurucu bölümü (ana sayfada, şu an `SHOW_FOUNDER = false` ile gizli) birinci tekil şahısla yazılır. Yalnızca kurucunun onayladığı bilgiler kullanılır.
- Var olmayan müşteri, proje, akreditasyon ya da süre yazılmaz.
- Ardışık bölümler aynı iskeleti kullanmaz (başlık solda + liste sağda kalıbı bir kez).
