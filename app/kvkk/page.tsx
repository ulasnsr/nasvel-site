import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { legalRows, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "KVKK aydınlatma metni",
  description: "Nasvel web sitesi formları aracılığıyla işlenen kişisel verilere ilişkin aydınlatma metni.",
  alternates: { canonical: "/kvkk" },
};

export default function KvkkPage() {
  return (
    <LegalPage marker="Yasal" title="Kişisel verilerin işlenmesine ilişkin aydınlatma metni" updated="Aralık 2026">
      <p>
        Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (“KVKK”) 10.
        maddesi uyarınca, {site.url.replace("https://", "")} adresindeki teklif ve
        iletişim formları aracılığıyla paylaştığınız kişisel verilerin nasıl
        işlendiğini açıklamak için hazırlanmıştır.
      </p>

      <h2>Veri sorumlusu</h2>
      <p>
        Kişisel verileriniz, veri sorumlusu sıfatıyla <strong>{site.legalName}</strong>{" "}
        (“Nasvel”) tarafından işlenmektedir.
      </p>
      <ul>
        <li>
          E-posta: <a href={`mailto:${site.email}`} className="link-underline">{site.email}</a>
        </li>
        {legalRows.map((row) => (
          <li key={row.label}>
            {row.label}: {row.value}
          </li>
        ))}
      </ul>

      <h2>İşlenen kişisel veriler</h2>
      <ul>
        <li>Kimlik bilgisi: ad ve soyad</li>
        <li>İletişim bilgisi: e-posta adresi, telefon numarası</li>
        <li>Mesleki bilgi: çalıştığınız firma</li>
        <li>Talep bilgisi: formda yazdığınız açıklamalar ve eklediğiniz dosyalar</li>
        <li>İşlem güvenliği bilgisi: IP adresi ve form gönderim zamanı</li>
      </ul>

      <h2>İşleme amaçları ve hukuki sebepler</h2>
      <p>Kişisel verileriniz aşağıdaki amaçlarla işlenir:</p>
      <ul>
        <li>Teklif ve bilgi taleplerinize dönüş yapmak, teklif hazırlamak</li>
        <li>Talebiniz sözleşmeye dönüşürse sözleşmenin kurulması ve ifası</li>
        <li>Formların kötüye kullanımını önlemek ve bilgi güvenliğini sağlamak</li>
        <li>Yasal yükümlülüklerimizi yerine getirmek</li>
      </ul>
      <p>
        Bu işleme faaliyetleri KVKK’nın 5. maddesinin 2. fıkrasındaki (c) bir
        sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması, (ç) veri
        sorumlusunun hukuki yükümlülüğünü yerine getirmesi ve (f) ilgili kişinin
        temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru
        menfaati hukuki sebeplerine dayanır.
      </p>

      <h2>Toplama yöntemi</h2>
      <p>
        Verileriniz, web sitemizdeki formları doldurmanız ve göndermeniz suretiyle
        elektronik ortamda otomatik yollarla toplanır.
      </p>

      <h2>Aktarım</h2>
      <p>
        Form içerikleri, e-posta ile iletilebilmesi için e-posta gönderim hizmeti
        sağlayıcımıza ve sitemizin barındırıldığı altyapı sağlayıcısına aktarılır.
        Bu hizmet sağlayıcıların sunucuları yurt dışında bulunabilir; aktarım KVKK’nın
        9. maddesinde öngörülen usul ve güvencelere uygun olarak yapılır. Bunun
        dışında verileriniz, yalnızca yetkili kamu kurum ve kuruluşlarının hukuken
        yetkili oldukları talepler üzerine paylaşılır.
      </p>

      <h2>Saklama süresi</h2>
      <p>
        Teklif talebiniz sözleşmeye dönüşmezse verileriniz talebin
        sonuçlanmasından itibaren makul bir süre sonra silinir. Sözleşme kurulursa
        ilgili mevzuatta öngörülen saklama süreleri uygulanır.
      </p>

      <h2>Haklarınız</h2>
      <p>KVKK’nın 11. maddesi uyarınca Nasvel’e başvurarak:</p>
      <ul>
        <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
        <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
        <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
        <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
        <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
        <li>KVKK’nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
        <li>Düzeltme, silme ve yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
        <li>Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonuç çıkmasına itiraz etme,</li>
        <li>Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
      </ul>
      <p>
        haklarına sahipsiniz. Başvurularınızı{" "}
        <a href={`mailto:${site.email}`} className="link-underline">{site.email}</a>{" "}
        adresine kayıtlı e-posta adresinizden iletebilirsiniz. Başvurular en geç otuz
        gün içinde ücretsiz olarak sonuçlandırılır.
      </p>
    </LegalPage>
  );
}
