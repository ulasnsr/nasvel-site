import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Çerez politikası",
  description: "Nasvel web sitesinde kullanılan çerezler hakkında bilgi.",
  alternates: { canonical: "/cerez-politikasi" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage marker="Yasal" title="Çerez politikası" updated="Aralık 2026">
      <p>
        Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük
        metin dosyalarıdır. Bu sayfa, {site.legalName} tarafından işletilen bu web
        sitesinde çerezlerin nasıl kullanıldığını açıklar.
      </p>

      <h2>Kullandığımız çerezler</h2>
      <p>
        Sitemizde reklam, profilleme veya ziyaretçi takibi amacıyla çerez
        kullanılmaz. Üçüncü taraf analiz araçları (ör. Google Analytics) şu anda
        sitemizde bulunmamaktadır.
      </p>
      <p>
        Sitenin güvenli ve doğru çalışması için barındırma altyapısı tarafından
        oluşturulabilecek teknik çerezler, KVKK kapsamında açık rıza gerektirmeyen
        zorunlu çerezlerdir. Bu çerezler kişisel tercihlerinizi kaydetmez ve sizi
        diğer sitelerde takip etmez.
      </p>

      <h2>Değişiklikler</h2>
      <p>
        İleride analiz veya benzeri amaçlarla zorunlu olmayan çerezler kullanmaya
        başlarsak, bu sayfayı güncelleyecek ve çerezler yüklenmeden önce onayınızı
        isteyeceğiz.
      </p>

      <h2>Çerezleri yönetmek</h2>
      <p>
        Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz.
        Zorunlu çerezlerin engellenmesi sitenin bazı bölümlerinin çalışmamasına yol
        açabilir.
      </p>

      <h2>İletişim</h2>
      <p>
        Sorularınız için{" "}
        <a href={`mailto:${site.email}`} className="link-underline">{site.email}</a>{" "}
        adresine yazabilirsiniz.
      </p>
    </LegalPage>
  );
}
