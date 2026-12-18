# NASVEL tasarım sistemi

Site iki zemin arasında gidip gelir: açık, soğuk gri **kâğıt** bölümler (okuma, liste, tablo) ve
koyu **karbon** bölümler (giriş, çağrı bantları, etkileşimli araçlar, footer). Hareketli öğeler
konudan gelir: perlit oluşumu, eş-sıcaklık çizgileri, CCT diyagramı. Süs için eklenen öğe yoktur.

Tüm token'lar [app/globals.css](../app/globals.css) içindeki `@theme` bloğunda tanımlıdır ve
Tailwind sınıfı olarak kullanılır (`bg-ink`, `text-h2`, `py-section` gibi). Koda yeni HEX değeri yazılmaz.

## Renk

| Token | HEX | Kullanım |
|---|---|---|
| `paper` / `paper-2` | `#EEF1F3` / `#E2E7EB` | Açık zemin, bölümler sırayla değişir |
| `white` | `#F9FBFC` | Kartlar (`bubble`), form alanları |
| `ink` / `ink-2` / `ink-3` | `#0F141A` / `#0A0E12` / `#1D2530` | Metin, koyu bölümler, header ve footer |
| `steel` / `steel-light` | `#56606B` / `#A7AEB8` | İkincil metin (açık / koyu zemin) |
| `line` / `line-dark` | `#CDD5DB` / `#2C3540` | Ayırıcı çizgiler (açık / koyu zemin) |
| `accent` | `#FF8A3D` | **Akkor.** Ana eylem düğmesi, numaralar, vurgu, `marker` fosforlu kalem |
| `accent-ink` | `#A14710` | Açık zeminde turuncu yazı (5,4:1) |
| `cyan` | `#00E5FF` | **Elektrik camgöbeği.** Yalnız koyu zeminde: hesap katmanı (CCT soğuma eğrisi, eş-sıcaklık soğuk ucu), düğme hover |
| `alert` / `alert-light` | `#B42318` / `#FF7A6B` | Risk ve hata: form hataları, çatlama riski, çöpe giden döngü, kırmızı vurgu çizgileri |
| `good` | `#1F7A4A` | Doğru yol (NASVEL döngüsü) |
| `grade` | `#2B4A63` | Yalnız `photo-grade`: fotoğrafları birbirine yaklaştıran hafif çelik mavisi |

Kurallar:
- Her rengin tek işi vardır: akkor = eylem ve numara, camgöbeği = hesap/dijital, kırmızı = risk, yeşil = doğru yol.
- Ana eylem düğmesi akkor, üstüne gelince camgöbeği. Düğme yazısı her zaman `ink`.
- Camgöbeği açık zeminde kullanılmaz (1,4:1).
- Logo değiştirilmez, yeniden renklendirilmez. Koyu zeminde `logo-white.png`.

## Tipografi

| Aile | Token | Kullanım |
|---|---|---|
| Archivo | `font-display` | Başlıklar, menü (`nav-caps`), footer başlıkları |
| Source Sans 3 | `font-sans` | Gövde metni, form |
| IBM Plex Mono | `font-mono` | Veri: standart kodu, ölçüm değeri, bölüm numarası (`kicker`) |

Logo ve slogan yazı tipi (Nasalization) sitede font olarak kullanılmaz. Masaüstü lisansı yalnızca
durağan görsele izin verir, slogan `logo-lockup-white.png` içine işlenmiştir. Font dosyası depoya konmaz.

Kurallar:
- Sayfada tek `h1`. Bölüm başlıkları `h2`, sıra atlanmaz.
- İngilizce metinde `lang="en"` zorunludur (büyük harfte Türkçe "İ" dönüşümü).

## Boşluk, ızgara, köşe

- Bölüm dikey boşluğu `py-section`, geniş ekranda `lg:py-section-lg`. Kap: `shell` (en fazla 80 rem).
- Izgara 12 kolon. Ardışık iki bölüm aynı yerleşimi kullanmaz.
- Köşe: kartlar 2 rem (`bubble`, `bubble-dark`), fotoğraflar 0,875 rem, düğmeler 0,375 rem.
  Tablolar ve çizgili listeler köşesizdir.

## Hareket

| Bileşen | Nerede | Davranış |
|---|---|---|
| [HeroPearlite](../components/hero-pearlite.tsx) | Ana sayfa girişi | Perlit kolonileri sırayla büyür, desen çok yavaş döner |
| [RotatingWord](../components/rotating-word.tsx) | Giriş başlığı | "hesap / ölçüm / analiz" harf harf döner. Sunucu HTML'inde yalnız ilk kelime vardır |
| [ProcessLoops](../components/process-loops.tsx) | 3. bölüm | İki döngü aynı zaman çizelgesinde ilerler |
| [IsothermBackground](../components/isotherm-background.tsx) | Çağrı bantları (`QuoteBand animated`), iç sayfa girişleri (`still`) | Kayan eş-sıcaklık çizgileri, iç sayfalarda hareketsiz |

Kurallar:
- Sürekli hareket eden her yerde [MotionToggle](../components/motion-toggle.tsx) duraklat düğmesi bulunur.
  Tercih [lib/motion.ts](../lib/motion.ts) üzerinden bütün animasyonlara gider ve tarayıcıda saklanır.
- `prefers-reduced-motion` açıksa hareketler tek kare olarak durur.
- Ekran dışındayken ve sekme gizliyken animasyonlar çalışmaz.

## Görseller

- Kaynaklar ve lisans: [GORSEL-KAYNAKLARI.md](../GORSEL-KAYNAKLARI.md). İnsan bulunan fotoğraf kullanılmaz.
- Fotoğraflar canlı, birbirine yakın tonlarda seçilir ve `photo-grade` ile sunulur.
- `next/image` WebP ve kalite 90 ile çalışır (`next.config.ts`). AVIF grenli fotoğraflarda dokuyu sildiği için kapalıdır.
- `sizes` gerçek görüntü genişliğine göre verilir. Kutunun oranı fotoğraftan farklıysa fotoğraf o orana kesilir.

## Bileşenler

| Bileşen | Dosya | Görevi |
|---|---|---|
| `ButtonLink` | [components/ui.tsx](../components/ui.tsx) | `primary` (akkor), `outline`, `outline-light`, `dark` |
| `TextLink` | components/ui.tsx | İkincil eylem, altı çizili + ok |
| `SheetHead`, `Marker` | components/ui.tsx | Bölüm üst çizgisi ve numarası |
| `PageIntro`, `IntroAside` | components/ui.tsx | Koyu iç sayfa girişi ve sağdaki bilgi bloğu |
| `QuoteBand` | components/ui.tsx | Sayfa sonundaki teklif çağrısı |
| `CctExplorer` | [components/cct-explorer.tsx](../components/cct-explorer.tsx) | Şematik CCT aracı. "Şematik model" notu kaldırılmaz |
| Form alanları | [components/form-fields.tsx](../components/form-fields.tsx) | Etiket, ipucu, hata ve ARIA bağlantıları |
| `SiteFooter` | [components/site-footer.tsx](../components/site-footer.tsx) | Ortada logo, iki yanda menü, sosyal ikonlar, iletişim, şirket |
| `Unverified` | [components/pending.tsx](../components/pending.tsx) | Doğrulanmamış içeriği canlı sitede gizler |

## Doğrulanmamış içerik

NASVEL'e ait bilgiler (testler, standartlar, süreler, sektörler, akreditasyon) uydurulmaz.
Doğrulama durumu [lib/verification.ts](../lib/verification.ts) içinde tutulur. `<Unverified>` içindeki
içerik geliştirmede önizleme olarak görünür, canlı sitede doğrulanana kadar işlenmez.

## Metin dili

- Noktalı virgül kullanılmaz, iki cümle yazılır.
- Var olmayan müşteri, proje, akreditasyon ya da süre yazılmaz.
- Slogan "Precision in every piece" değişmez.
