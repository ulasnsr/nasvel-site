# Nasvel — Kurumsal Web Sitesi

Next.js (App Router) + Tailwind CSS ile hazırlanmış 3 sayfalık kurumsal site.
İletişim formu, Next.js API route üzerinden çalışan basit bir backend ile
[Resend](https://resend.com) kullanarak e-posta gönderir.

## Yerel geliştirme

```bash
npm install
npm run dev
```

Tarayıcıda http://localhost:3000 adresini açın.

> Not: `next/font/google` build sırasında internete erişip Inter ve Space
> Grotesk fontlarını indirir. İnternet erişimi olmayan/kısıtlı bir ortamda
> `npm run build` bu adımda hata verir — bu bir kod hatası değildir. Kendi
> bilgisayarınızda veya Vercel'de normal internet erişimiyle sorunsuz çalışır.

## İletişim formu için ortam değişkenleri

`.env.example` dosyasını `.env.local` olarak kopyalayıp doldurun:

```bash
cp .env.example .env.local
```

| Değişken | Açıklama |
|---|---|
| `RESEND_API_KEY` | resend.com üzerinden alınan API anahtarı (ücretsiz plan yeterlidir) |
| `CONTACT_FROM_EMAIL` | Resend'de doğrulanmış bir domain/e-posta, örn. "Nasvel Web Sitesi <site@nasvel.com>" |
| `CONTACT_TO_EMAIL` | Mesajların iletileceği adres (varsayılan: info@nasvel.com) |

Resend'de e-posta gönderebilmek için nasvel.com domainini Resend panelinden
doğrulamanız (DNS kayıtları eklemeniz) gerekir. Bu adım tamamlanmadan form
e-posta gönderemez, ancak form arayüzü ve doğrulamalar yine de çalışır.

## Vercel'e deploy etme

1. Bu klasörü bir GitHub reposuna yükleyin.
2. vercel.com üzerinde "New Project" ile repoyu içe aktarın. **Root
   Directory** ve **Framework Preset** ayarlarının doğru algılandığından
   emin olun (Framework Preset: Next.js).
3. Proje ayarlarında Environment Variables kısmına yukarıdaki üç değişkeni
   ekleyin.
4. Deploy edin.
5. Vercel proje ayarlarından Domains kısmına nasvel.com ve www.nasvel.com
   ekleyin; Vercel'in verdiği DNS kayıtlarını domain sağlayıcınızda
   tanımlayın.

## Sayfa yapısı

- `/` — Ana Sayfa (Hero + Hakkımızda + hizmetler özeti + Nasvel yaklaşımı +
  Neden Nasvel + iletişim çağrısı)
- `/hizmetler` — Hizmetler (detaylı açıklamalar + sektörler)
- `/iletisim` — İletişim formu

## Proje yapısı

```
app/
  layout.tsx              Genel sayfa iskeleti (Header + Footer dahil), fontlar, metadata
  page.tsx                 Ana Sayfa
  hizmetler/page.tsx       Hizmetler sayfası
  iletisim/page.tsx        İletişim sayfası
  api/contact/route.ts     İletişim formu backend'i (Resend + doğrulama + rate limit)
components/
  Header.tsx               Üstte sabit menü (sayfa üstünde beyaz, kaydırınca lacivert logo)
  Hero.tsx                 Ana sayfa giriş bölümü
  HeroLattice.tsx           Hero arka planındaki atomik ağ deseni
  AtomOrbitGraphic.tsx      Logo temalı, dönen elektronlu ve kristal yüzeyli imza grafiği
  About.tsx, Contact.tsx, Footer.tsx
  Sectors.tsx               Hizmetler sayfasındaki sektör kartları
  Values.tsx                "Nasvel Yaklaşımı" değerler bölümü
  WhyNasvel.tsx             "Neden Nasvel" kapanış bölümü
  Services.tsx              Hizmetler sayfasındaki detaylı liste (SERVICES verisi burada)
  ServicesTeaser.tsx         Ana sayfadaki kısa hizmetler özeti (Services.tsx'teki veriyi kullanır)
public/images/             Logo dosyaları
```

## İçerik güncelleme

Metinler ilgili component dosyalarının içinde düz TSX/JSX olarak yer alıyor.
Hizmet başlık/açıklama/madde metinlerini değiştirmek için tek yer:
`components/Services.tsx` içindeki `SERVICES` dizisi — hem `/hizmetler`
sayfası hem de ana sayfadaki özet bu diziden besleniyor.
