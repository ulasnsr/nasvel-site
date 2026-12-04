# Nasvel — kurumsal web sitesi

Next.js 16 (App Router), React 19 ve Tailwind CSS 4. Formlar Server Action ile
çalışır ve [Resend](https://resend.com) üzerinden e-posta gönderir.

## Geliştirme

```bash
npm install
npm run dev
```

## Ortam değişkenleri

`.env.example` dosyasını `.env.local` olarak kopyalayın.

| Değişken | Açıklama |
|---|---|
| `RESEND_API_KEY` | Resend API anahtarı |
| `CONTACT_FROM_EMAIL` | Resend'de doğrulanmış gönderen, örn. `Nasvel Web <form@nasvel.com>` |
| `CONTACT_TO_EMAIL` | Form e-postalarının alıcısı (varsayılan `info@nasvel.com`) |
| `CONTACT_BCC_EMAIL` | Gizli kopya alıcıları, virgülle ayrılır. Kodda ve sitede yer almaz. |

Resend panelinden `nasvel.com` alan adının DNS doğrulaması yapılmadan e-posta gönderilemez.

## İçerik nerede

| Ne | Dosya |
|---|---|
| Ticari unvan, e-posta, menü, yasal bilgiler (MERSİS, vergi, adres, telefon) | `lib/site.ts` |
| Hizmetler, laboratuvar testleri, sektörler, süreç adımları | `lib/content.ts` |
| Form alanları ve doğrulama kuralları | `lib/forms.ts` |
| Fotoğraflar | `public/images/photos/` — kaynaklar `GORSEL-KAYNAKLARI.md` |

`lib/site.ts` içindeki `legal` alanları boş bırakıldığında sitede gösterilmez;
doldurulduğunda footer, iletişim sayfası, KVKK metni ve yapılandırılmış veriye
(JSON-LD) otomatik yansır.

## Sayfalar

`/` · `/hizmetler` · `/laboratuvar` · `/sektorler` · `/hakkimizda` · `/teklif-al` ·
`/iletisim` · `/kvkk` · `/cerez-politikasi`

## Form güvenliği

- İstemci ve sunucuda aynı zod şeması
- Honeypot alanı ve minimum doldurma süresi
- IP başına 10 dakikada 5 gönderim sınırı (sunucu örneği içinde bellekte)
- Ek dosyalar: en fazla 3 dosya, toplam 10 MB, uzantı kontrolü
