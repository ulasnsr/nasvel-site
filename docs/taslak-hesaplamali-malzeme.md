# Taslak: NASVEL'i hesaplamalı malzeme bilimine çevirmek

Durum: kararlar verildi, metinler onay bekliyor. Sitede henüz hiçbir şey değişmedi.
Kural aynı: yapamadığımız bir hesabı, sahip olmadığımız bir yazılımı ya da olmayan bir projeyi yazmıyoruz.

## Verilen kararlar (2026-12-17)

| Konu | Karar |
|---|---|
| Laboratuvar | Kalıyor. Rolü: hesaplanan ve tasarlanan malzemeleri doğrulamak |
| Hizmetler | Yeni malzeme keşfi ve tasarımı · Malzeme karakterizasyonu ve dijital ikizler · Üretim süreci optimizasyonu · Yazılım geliştirme ve danışmanlık · Çok ölçekli modelleme ve simülasyon (geri planda) |
| Yazılımlar | Python, ANSYS, Thermo-Calc |
| Kurucunun hesaplamalı deneyimi | Sitede yazılmıyor |
| Hero başlığı | "Önce hesap. Sonra numune." |
| İlk oynanabilir bölüm | Claude seçti: soğuma hızı kaydırıcısı (aşağıda) |

---

## 1. Konum

**Tek cümle:** Malzemeyi ve üretim sürecini önce hesaplıyor, en umut verici seçeneği kendi laboratuvarımızda doğruluyoruz.

Müşteri bugün ne yapıyor: bir alaşımı, ısıl işlemi ya da proses parametresini dener, numune keser, test eder,
tutmazsa baştan başlar. Her tur haftalar ve para. NASVEL bu turların çoğunu bilgisayarda yapar,
fiziksel denemeyi yalnızca en olası seçeneklere bırakır ve sonucu ölçerek doğrular.

Bu, laboratuvarı ayırt edici kılar: çoğu simülasyon firmasının elinde ölçüm yok, çoğu laboratuvarın elinde hesap yok.

---

## 2. Ana sayfa

### Hero
- **Başlık:** Önce hesap. Sonra numune.
- **Alt metin:** Yeni malzemeleri ve üretim süreçlerini bilgisayarda tasarlıyoruz. En umut verici seçeneği kendi laboratuvarımızda ölçerek doğruluyoruz.
- **Butonlar:** Teklif iste · Nasıl çalışıyoruz?
- **Görsel:** HMK kafes ve dislokasyon animasyonu kalıyor.
- **Alt şerit:** 5 hizmetin adı.

### "Eski yol / NASVEL yolu" (yeni bölüm)
- Eski yol, üstü çizili: Dene → numune kes → test et → tutmadı → baştan
- NASVEL yolu: Hesapla → en iyi iki seçeneği seç → laboratuvarda doğrula → üretime geç
- Başlık adayı: "Her deneme bir numune. Her numune bir hafta."

### Oynanabilir bölüm: soğuma hızı kaydırıcısı
- Şematik bir CCT diyagramı. Ziyaretçi soğuma hızını kaydırınca eğri farklı faz bölgelerinden geçer.
  Yanında tahmini mikroyapı (ferrit + perlit, beynit, martenzit) ve kabaca sertlik aralığı değişir.
- Başlık adayı: "Isıl işlemi fırına girmeden deneyin."
- Altında açık not: "Şematik örnek. Gerçek bir çelik için hesap değildir. Gerçek hesap alaşımınızın bileşimiyle Thermo-Calc'ta yapılır, sonuç laboratuvarda sertlik ve mikroyapı ölçümüyle doğrulanır."
- Neden bu: hem "hesap" hem "doğrulama" hikâyesini tek bölümde anlatıyor, üretim süreci optimizasyonu hizmetine bağlanıyor.

### Sık gelen sorular (yeni sorular)
- "Bu alaşıma biraz molibden eklesek ne değişir?" → Malzeme tasarımı
- "Isıl işlem süresini kısaltabilir miyiz?" → Süreç optimizasyonu
- "Deneme üretim sayısını nasıl azaltırız?" → Süreç optimizasyonu
- "Elimizdeki test verisinden bir model çıkarabilir miyiz?" → Dijital ikiz
- "Hesaplarımızı Excel'den kurtarmak istiyoruz." → Yazılım geliştirme

### Süreç (4 adım)
1. **Soru:** Malzemeyi, süreci ve hedefi anlatırsınız.
2. **Hesap:** Thermo-Calc, ANSYS ve Python ile seçenekleri hesaplarız.
3. **Doğrulama:** En umut verici seçenekleri laboratuvarımızda ölçeriz.
4. **Rapor:** Hesap, ölçüm ve öneri tek raporda.

### Kalan bölümler
- Laboratuvar bölümü → "Hesabı ölçümle doğruluyoruz"
- Sektörler, güven bölümü ve teklif bandı kalır, metinler yeni dile çevrilir.

---

## 3. Hizmetler (metin taslakları)

### 01 · Yeni malzeme keşfi ve tasarımı
**Özet:** Hedef özelliklere uyan alaşım bileşimini deneme üretimine girmeden hesaplıyoruz.
**Gövde:** Yeni bir alaşım geliştirmek çoğu zaman onlarca deneme eriyiği demektir. Thermo-Calc ile faz dengelerini ve
dönüşüm sıcaklıklarını hesaplıyor, Python ile çok sayıda bileşimi tarayıp hedefe en yakın olanları seçiyoruz.
Seçilen bileşimleri laboratuvarımızda üretilen numunelerle doğruluyoruz.
**Kapsam:** Faz diyagramı ve faz oranı hesapları · Bileşim taraması ve sıralama · Isıl işlem penceresinin belirlenmesi · Mevcut alaşımda bileşim optimizasyonu
**Teslim:** Önerilen bileşimler, gerekçeli hesap raporu, doğrulama ölçümleri.

### 02 · Malzeme karakterizasyonu ve dijital ikizler
**Özet:** Malzemeyi laboratuvarda ölçüyor, ölçümden malzemenin ya da parçanın sayısal modelini kuruyoruz.
**Gövde:** Bir dijital ikiz, malzemenizin ölçülmüş davranışını taşıyan bir modeldir. Çekme, sertlik ve mikroyapı
ölçümleriyle malzeme modelini kalibre ediyor, bu modeli ANSYS'te parçanın davranışını tahmin etmek için kullanıyoruz.
Model ne kadar iyi olursa yeni bir senaryoyu test etmek o kadar ucuzlar.
**Kapsam:** Mekanik ve metalografik karakterizasyon · Malzeme modeli kalibrasyonu · Parça ölçeğinde simülasyon · Ölçüm ve model karşılaştırması
**Teslim:** Ölçüm raporu, kalibre edilmiş malzeme modeli, model doğrulama karşılaştırması.

### 03 · Üretim süreci optimizasyonu
**Özet:** Isıl işlem, kaynak ve diğer proses parametrelerini hesapla daraltıyor, deneme sayısını azaltıyoruz.
**Gövde:** Bir proses parametresini değiştirmek üretimde risktir. Soğuma hızını, sıcaklığı ya da süreyi önce
hesapta değiştiriyor, mikroyapı ve özellik üzerindeki etkisini görüyoruz. Sahaya yalnızca en iyi seçenek gider.
**Kapsam:** Isıl işlem parametre optimizasyonu · Kaynak süreci ve ısıdan etkilenen bölge · Proses kaynaklı hataların nedeni · Deneme planı tasarımı
**Teslim:** Önerilen parametre aralığı, hesap ve ölçüm karşılaştırması, deneme planı.

### 04 · Yazılım geliştirme ve danışmanlık
**Özet:** Malzeme ve proses hesaplarınızı Python ile otomatikleştiriyor, ekibinize yöntem desteği veriyoruz.
**Gövde:** Pek çok firmada malzeme hesapları dağınık Excel dosyalarında yaşar. Bu hesapları tekrar kullanılabilir,
test edilmiş Python araçlarına çeviriyoruz. Ölçüm verinizi düzenliyor, raporlamayı otomatikleştiriyoruz.
**Kapsam:** Hesap ve veri işleme araçları · Ölçüm verisi düzenleme ve analiz · Rapor otomasyonu · Yöntem danışmanlığı
**Teslim:** Kaynak kodu, kullanım belgesi, ekibinize kısa bir eğitim.

### 05 · Çok ölçekli modelleme ve simülasyon *(geri planda, kısa)*
**Özet:** Mikroyapıdan parçaya, farklı ölçeklerdeki modelleri birbirine bağlıyoruz.
**Gövde:** Tek bir ölçekte açıklanamayan sorunlar için mikroyapı ölçeğindeki hesapları parça ölçeğindeki
simülasyonlara bağlıyoruz.
(Hizmetler sayfasında en sonda ve kısa durur. Ana sayfa şeridinde yer almaz.)

---

## 4. Diğer sayfalar

| Sayfa | Değişiklik |
|---|---|
| Laboratuvar | Başlık: "Hesabı ölçümle doğruluyoruz." Test tablosu kalır ama "doğrulama ölçümleri" olarak sunulur. Hesap ve ölçüm ilişkisini anlatan kısa bir giriş eklenir |
| Sektörler | Aynı 4 sektör. "Tipik işler" hesaplama + doğrulama diline çevrilir |
| Hakkımızda | "Neden varız" metni: deneme–yanılmanın maliyeti, hesap ve ölçümü bir araya getirmek |
| Teklif formu | Hizmet seçenekleri 5 yeni hizmete göre. "Elinizde ne var?" alanı: bileşim, teknik resim, proses parametreleri, mevcut ölçüm verisi |
| SEO metinleri | Başlık ve açıklamalar yeni konuma göre |

## 5. Dürüstlük notları

- Şirket henüz aktif değil, proje ve müşteri yok. Vaka çalışması ve müşteri logosu yazılmaz.
- Örnek hesaplar "şematik örnek" etiketiyle gösterilir.
- Yazılımlar yalnızca Python, ANSYS ve Thermo-Calc. Başka yazılım adı geçmez.
- Kurucunun hesaplamalı deneyimi yazılmaz.
