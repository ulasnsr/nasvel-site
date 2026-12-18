# Araştırma: laboratuvar standart tablosu ve şematik CCT modeli

Tarih: 17 Aralık 2026
Kapsam: `lib/content.ts` içindeki `inHouseTests` ve `partnerTests`, `lib/steel-model.ts` ve `components/cct-explorer.tsx` içindeki şematik model.

Yöntem notu: iso.org ve sciencedirect.com sayfaları bu ortamdan doğrudan açılamadı (HTTP 403). ISO bilgileri arama motorunun iso.org katalog kayıtlarından verdiği özetlere, ISO ön izleme sayfalarına ve ulusal standart kuruluşlarının (BSI, AFNOR, DIN, SIS) kayıtlarına dayanıyor. ASTM bilgileri doğrudan store.astm.org sayfalarından okundu. TSE kataloğu (standard.tse.org.tr) erişilemedi, bu yüzden TS EN ISO baskı yılları doğrulanamadı. Orijinal makalelerin (Andrews 1965, Hodge ve Orehoski 1946) tam metnine ulaşılamadı. Bu makalelere dair her bilgi ikincil kaynaktan geliyor ve öyle işaretlendi.

## 1. Özet tablo

| İddia | Durum | Kaynak |
|---|---|---|
| Çekme: TS EN ISO 6892-1 · ASTM E8/E8M | doğru | [ISO 6892-1:2019](https://www.iso.org/standard/78322.html), [ASTM E8/E8M-25](https://store.astm.org/standards/e8) |
| Vickers: TS EN ISO 6507-1 · ASTM E384 | düzeltilmeli (makro Vickers için ASTM E92 eklenmeli) | [ISO 6507-1:2023](https://www.iso.org/standard/83898.html), [ASTM E384-26](https://store.astm.org/standards/e384), [ASTM E92-26](https://store.astm.org/e0092-26.html) |
| Brinell / Rockwell: TS EN ISO 6506-1 · TS EN ISO 6508-1 | doğru | [ISO 6506-1:2014](https://www.iso.org/standard/59671.html), [ISO 6508-1:2023](https://www.iso.org/standard/83894.html) |
| Charpy: TS EN ISO 148-1 · ASTM E23 | doğru (ISO 148-1 yeni baskısı onay aşamasında) | [ISO 148-1:2016](https://www.iso.org/standard/63802.html), [ISO/FDIS 148-1](https://www.iso.org/standard/87893.html), [ASTM E23-25](https://store.astm.org/standards/e23) |
| Metalografi: ASTM E3 · E407 · E112 | doğru | [ASTM E3-26](https://store.astm.org/standards/e3), [ASTM E407-23](https://store.astm.org/standards/e407), [ASTM E112-25e1](https://store.astm.org/standards/e112) |
| Kalıntı: ASTM E45 · ISO 4967 | doğru (ISO 4967 2026'da yenilendi) | [ASTM E45-25](https://store.astm.org/standards/e45), [ISO 4967:2026](https://www.iso.org/standard/86687.html) |
| Sertleşme derinliği: TS EN ISO 2639 · ISO 18203 | düzeltilmeli (ISO 2639 geri çekildi, yerini ISO 18203 aldı) | [ISO 18203:2016 kaydı](https://committee.iso.org/standard/61748.html), [ISO 18203:2026](https://www.iso.org/standard/89021.html), [EN ISO 2639:2002 geri çekilme kaydı](https://genorma.com/en/standards/en-iso-2639-2002) |
| Kırık yüzey: standart yerine cihaz adı | doğru (bu iş için tek bir test standardı yok) | genel bilgi |
| HRC ≈ 20 + 60·√C, üst sınır 66 | belirsiz (sayısal olarak makul, kökeni yalnızca ikincil kaynakta) | [ikincil kaynak](https://blorp.space/materials/heat-treatment), [Grange, Hribal, Porter 1977](https://link.springer.com/doi/10.1007/BF02646882) |
| Ms ≈ 539 − 423·C (Andrews, yalnızca karbon terimi) | doğru (geçerlilik aralığı en çok 0,6 %C) | [Andrews 1965 künyesi ve formülü, Cambridge MAP](https://www.phase-trans.msm.cam.ac.uk/map/steel/programs/ms-empirical2014.html), [Ms denklemleri derlemesi](https://www.eah-jena.de/fileadmin/user_upload/eah-jena.de/fachbereich/scitec/SciTec-Personen/Kunert_Maik/Overview_of_Ms_Equations.pdf) |
| 0,40 %C için Ms ≈ 370 °C | doğru (369,8 °C) | aynı formül |
| t8/5 = 800 → 500 °C soğuma süresi, ortalama hız = 300 / t8/5 | doğru | [Dillinger, EN 1011-2 Ek C ve D özeti](https://service.dillinger.de/d/en/e-service/tools/welding/help/embed_index.shtml), [SSAB](https://www.ssab.com/en/support/how-to-process/how-to-weld/welding-thermal-cycle/3-the-value) |
| Su verme çatlağı eşiği yaklaşık 0,35 %C ve üzeri | belirsiz (yalnızca ikincil kaynakta doğrulandı) | [ikincil kaynak](https://biopdi.com/quenching-heat-treatment/), [US 4853049](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4853049) |
| Beynit sertliği 0,55·HM + 5, ferrit-perlit 6 + 20·C | belirsiz (kaba ama aşırı gerçek dışı değil, birincil doğrulama yok) | [Maynier ve ark. 1978, Cambridge MAP kaydı](https://www.phase-trans.msm.cam.ac.uk/map/steel/programs/hardp-b.html) |
| Beynit ve ferrit-perlit burun konumları | doğru olarak "şematik" diye işaretlenmiş, bu haliyle kabul edilebilir | dosya içi açıklama |

## 2. Konu 1: laboratuvar standart tablosu

### 2.1 Çekme testi: TS EN ISO 6892-1 · ASTM E8/E8M

- ISO 6892-1 "Metallic materials — Tensile testing — Part 1: Method of test at room temperature". Güncel baskı ISO 6892-1:2019 (3. baskı, Kasım 2019). ISO kaydına göre 2025'te gözden geçirilip onaylandı ve güncel. Kaynak: [iso.org 78322](https://www.iso.org/standard/78322.html), [AFNOR kaydı](https://www.boutique.afnor.org/en-gb/standard/iso-689212019/metallic-materials-tensile-testing-part-1-method-of-test-at-room-temperatur/xs135796/132460).
- ASTM E8/E8M-25 "Standard Test Methods for Tension Testing of Metallic Materials", aktif. Kaynak: [store.astm.org E8](https://store.astm.org/standards/e8).
- Detay satırındaki "akma, çekme dayanımı, uzama, kesit daralması" iki standardın kapsamıyla uyumlu.
- TS EN ISO 6892-1 baskı yılı: doğrulanamadı.

### 2.2 Vickers: TS EN ISO 6507-1 · ASTM E384

- ISO 6507-1:2023 (5. baskı, Ekim 2023) güncel. 2018 baskısının yerini aldı. Kaynak: [iso.org 83898](https://www.iso.org/standard/83898.html).
- ASTM E384-26 "Standard Test Method for Microindentation Hardness of Materials". Kapsam 1.2: Knoop ve Vickers, 1 ile 1000 gf arası (9,8 × 10⁻³ ile 9,8 N). Yani yalnızca mikro sertlik. Kaynak: [store.astm.org E384](https://store.astm.org/standards/e384).
- ASTM E92-26 "Standard Test Methods for Vickers Hardness and Knoop Hardness of Metallic Materials", aktif. Kapsam 1.4: Vickers 1 gf ile 120 kgf arası. Kapsam 1.5: 1 kgf ve altı için ayrıntılı yönlendirme E384'te. Kaynak: [store.astm.org E92-26](https://store.astm.org/e0092-26.html).
- Değerlendirme: satırın detayı "makro ve mikro sertlik" diyor. E384 yalnızca mikroyu kapsıyor. ASTM tarafında makro Vickers için E92 gerekir. Satır düzeltilmeli.
- Not: 2010'da ASTM'nin E92'yi geri çekip E384'e katma planı duyurulmuştu ([ASTM basın bülteni](https://www.astm.org/news/press-releases/revision-astm-knoop-and-vickers-hardness-standard-expands-range-coverage)). Bu plan sonradan tersine döndü. E92 bugün aktif ve makroyu kapsıyor, E384 ise mikroya daraltılmış durumda.

### 2.3 Brinell / Rockwell: TS EN ISO 6506-1 · TS EN ISO 6508-1

- ISO 6506-1:2014 (3. baskı) güncel. ISO kaydına göre 2025'te onaylandı. Bir 2023 taslağı (ISO/DIS 6506-1) yayımlanmadı. Kaynak: [iso.org 59671](https://www.iso.org/standard/59671.html).
- ISO 6508-1:2023 güncel. BS EN ISO 6508-1:2016'nın yerini aldı. Kaynak: [iso.org 83894](https://www.iso.org/standard/83894.html), [BSI kaydı](https://knowledge.bsigroup.com/products/metallic-materials-rockwell-hardness-test-test-method-2). Bu bilgi iso.org sayfası açılamadığı için ulusal kuruluş kayıtlarından alındı.
- Öneri (isteğe bağlı): ASTM tarafında karşılıkları ASTM E10 (Brinell) ve ASTM E18 (Rockwell). Güncel baskı yılları bu çalışmada kontrol edilmedi.

### 2.4 Charpy: TS EN ISO 148-1 · ASTM E23

- ISO 148-1:2016 (3. baskı) bugün yürürlükte. 2023'te onaylandı. Kaynak: [iso.org 63802](https://www.iso.org/standard/63802.html).
- Yerine geçecek 4. baskı ISO/FDIS 148-1 olarak son onay aşamasında görünüyor. Yayımlandığı doğrulanamadı. Kaynak: [iso.org 87893](https://www.iso.org/standard/87893.html), [Genorma kaydı](https://genorma.com/en/standards/iso-fdis-148-1).
- ASTM E23-25 "Standard Test Methods for Notched Bar Impact Testing of Metallic Materials", aktif. Kaynak: [store.astm.org E23](https://store.astm.org/standards/e23).
- Standart numarası yazılırken yıl verilmediği için sitede değişiklik gerekmez.

### 2.5 Metalografi: ASTM E3 · ASTM E407 · ASTM E112

- ASTM E3-26 "Standard Guide for Preparation of Metallographic Specimens". Kaynak: [store.astm.org E3](https://store.astm.org/standards/e3).
- ASTM E407-23 "Standard Practice for Microetching Metals and Alloys". Kaynak: [store.astm.org E407](https://store.astm.org/standards/e407).
- ASTM E112-25e1 "Standard Test Methods for Determining Average Grain Size". Kaynak: [store.astm.org E112](https://store.astm.org/standards/e112).
- Üçü de detay satırındaki işlerle (hazırlama, dağlama, tane boyutu) birebir eşleşiyor.
- Öneri (isteğe bağlı): Avrupa tarafında tane boyutu için ISO 643 karşılığı eklenebilir. Güncel baskısı doğrulanamadı.

### 2.6 Kalıntı değerlendirmesi: ASTM E45 · ISO 4967

- ASTM E45-25 "Standard Test Methods for Determining the Inclusion Content of Steel", aktif (Haziran 2025). Görüntü analiziyle JK tipi derecelendirme Yöntem A ve D'de. Hacim oranı ve sayım gibi stereolojik ölçümler E1245'in konusu. Kaynak: [store.astm.org E45](https://store.astm.org/standards/e45).
- ISO 4967:2026 (4. baskı, Mayıs 2026) güncel. ISO 4967:2013 geri çekildi. Yeni başlık "Steel — Determination of the non-metallic inclusion content — Micrographic method". Kapsam: dövme oranı en az 3 olan haddelenmiş veya dövülmüş çelik. Otomatlı çelikler gibi bazı çeliklerde referans şema tam uygulanamıyor. Kaynak: [iso.org 86687](https://www.iso.org/standard/86687.html), [SIS kaydı](https://www.sis.se/en/produkter/metallurgy/testing-of-metals/other/iso-49672026/).
- Numaralar doğru. Yıl yazılmadığı için değişiklik gerekmez.
- Öneri (isteğe bağlı): Avrupa'da benzer iş EN 10247 ile yapılıyor. Güncel durumu doğrulanamadı.

### 2.7 Sertleşme derinliği: TS EN ISO 2639 · ISO 18203

- ISO 18203:2016'nın önsözü bu baskının ISO 2639:2002, ISO 3754:1976 ve ISO 4970:1979'u iptal edip yerlerini aldığını söylüyor. ISO 2639 sementasyon ve karbonitrürleme derinliği, ISO 3754 alevle ve indüksiyonla sertleştirmede etkin derinlik, ISO 4970 ince yüzey tabakalarıydı. Kaynak: [ISO 18203:2016 ön izleme](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+18203-2016.pdf), [iso.org 61748](https://committee.iso.org/standard/61748.html).
- Avrupa tarafında EN ISO 2639:2002 30 Mart 2022'de geri çekildi, yerini EN ISO 18203:2022 aldı. Kaynak: [Genorma kaydı](https://genorma.com/en/standards/en-iso-2639-2002).
- ISO 18203:2026 (2. baskı, Ocak 2026) 2016 baskısının yerini aldı. Başlıca değişiklikler: bilye püskürtmeye atfın ve bileşik tabaka kalınlığının (CLT) çıkarılması, çekirdek sertliğinin nasıl ölçüleceğinin kesinleştirilmesi. CEN, EN ISO 18203:2026'yı 12 Ocak 2026'da onayladı. Bu son bilgi Slovak standart kuruluşunun kaydına dayanıyor. Kaynak: [iso.org 89021](https://www.iso.org/standard/89021.html), [Slovak kaydı](https://normy.normoff.gov.sk/norma/142325/nahlad/).
- Kapsam: sementasyon sertlik derinliği (CHD), yüzey sertleşme derinliği (SHD), nitrürleme sertlik derinliği (NHD) ve toplam sertleşme derinliği. Alev, indüksiyon, elektron ışını, lazer ile karbürleme ve nitrürleme dahil. Detay satırındaki "sementasyon, indüksiyon ve nitrürleme" ile tam örtüşüyor.
- Değerlendirme: "TS EN ISO 2639" geri çekilmiş bir standarda atıf. Satırda yalnızca ISO 18203 kalmalı. TS EN ISO 18203'ün TSE'deki baskı yılı doğrulanamadı.

### 2.8 Kırık yüzey incelemesi

- Standart sütununda cihaz adı yazıyor. Fraktografi için tek bir test standardı yok. Bu dürüst bir yaklaşım.
- Öneri (isteğe bağlı): kaynak gösterilecekse ASM Handbook Vol. 12 (Fractography) referans kitaptır, standart değildir. Sütunda kalması gerekmez.

### 2.9 partnerTests

- Liste yalnızca test adları içeriyor, standart numarası yok. Kontrol edilecek bir iddia bulunmuyor.

## 3. Konu 2: şematik CCT ve sertleşebilirlik modeli

### 3.1 Tam martenzit sertliği: HRC ≈ 20 + 60·√C, üst sınır 66

- Bir ısıl işlem başvuru sayfası formülü "%100 martenzit ≈ 20 + 60√C HRC, %50 martenzit ≈ 14 + 44√C HRC (Hodge ve Orehoski uydurmaları)" diye veriyor. Bu ikincil bir kaynak. Kaynak: [blorp.space](https://blorp.space/materials/heat-treatment).
- Orijinal makale: J. M. Hodge ve M. A. Orehoski, "Relationship between hardenability and percentage of martensite in some low alloy steels", Trans. AIME 167 (1946) 627–642. Metals Technology'de Eylül 1945'te T.P. 1800 olarak ön baskısı var. Künye doğrulandı, tam metin okunamadı. Bu yüzden 20 ve 60 katsayılarının makalede kapalı formül olarak verilip verilmediği doğrulanamadı. Makale verileri eğri olarak verir, √C uydurması büyük olasılıkla sonradan yapılmıştır. Kaynak: [OneMine kaydı](https://onemine.org/documents/relationship-between-hardenability-and-percentage-of-martensite-in-some-low-alloy-steels), [AIME cilt 167](https://aimehq.org/themes/custom/aime/doclibrary/transactions/vol167.html).
- Sertliğin yalnızca karbona bağlı olduğu bilgisi birincil kaynakla destekleniyor: Grange, Hribal ve Porter, Metall. Trans. A 8 (1977) 1775–1785, "su verilmiş haldeki sertlik yalnızca karbon içeriğine bağlıdır". Kaynak: [doi 10.1007/BF02646882](https://link.springer.com/doi/10.1007/BF02646882).
- Sayısal kontrol (formülden hesap): 0,20 %C → 46,8 HRC, 0,40 %C → 57,9 HRC, 0,60 %C → 66,5 HRC (66'ya kırpılır), 0,80 %C → 73,7 HRC (66'ya kırpılır). Formül 0,67 %C'de 66'ya ulaşıyor. 0,2 ile 0,6 %C aralığında değerler yaygın kabul gören eğrilerle uyumlu görünüyor. Bunun için kesin tablo değeri doğrulanamadı.
- 0,6 %C üzeri davranış: kalıntı östenit 0,6 %C altında önemsizdir ve karbon arttıkça yükselir. Su verilmiş sertlik 0,6 ile 1 %C arasında bir tepe yapar, martenzit dayanımı ile artan kalıntı östenit arasındaki dengeden dolayı. Kaynak: [Southampton çalışması](https://eprints.soton.ac.uk/492427). Bu ikincil bir doğrulama. Yani 66 HRC'de düz bir tavan basitleştirmedir. Gerçekte yüksek karbonda sertlik düşebilir ve kalıntı östenit modele dahil değil.
- Sonuç: model için kabul edilebilir bir yaklaşım. Kod yorumunda kökenin ikincil olduğu ve 0,6 %C üzerinde kalıntı östenitin ihmal edildiği belirtilmeli.

### 3.2 Andrews (1965) Ms formülü

- Künye: K. W. Andrews, "Empirical formulae for the calculation of some transformation temperatures", J. Iron Steel Inst. 203 (1965) 721–727. Tam metin okunamadı. Formül iki bağımsız ikincil kaynaktan doğrulandı.
- Doğrusal form: Ms (°C) = 539 − 423·C − 30,4·Mn − 17,7·Ni − 12,1·Cr − 7,5·Mo. Cambridge MAP uygulaması katsayıları 30,39, 17,69, 12,14 ve 7,46 olarak veriyor. Kaynak: [Cambridge MAP ms-empirical2014](https://www.phase-trans.msm.cam.ac.uk/map/steel/programs/ms-empirical2014.html), [Ms denklemleri derlemesi, EAH Jena](https://www.eah-jena.de/fileadmin/user_upload/eah-jena.de/fachbereich/scitec/SciTec-Personen/Kunert_Maik/Overview_of_Ms_Equations.pdf).
- Andrews aynı çalışmada doğrusal olmayan bir form da verdi: Ms = 512 − 453·C − 16,9·Ni + 15·Cr − 9,5·Mo + 217·C² − ... Sitede bu form kullanılmıyor.
- Veri tabanı: 184 çelik. En yüksek içerikler 0,6 %C, 4,9 %Mn, 5 %Cr, 5 %Ni, 5,4 %Mo. Kung ve Rayment (1982) düşük alaşımlı çeliklerin %80'inden fazlasında ±25 °C içinde tahmin verdiğini buldu. Kaynak: [Kung ve Rayment, Metall. Trans. A, doi 10.1007/BF02814230](https://link.springer.com/doi/10.1007/BF02814230) (özet arama sonucundan, tam metin okunamadı).
- Karbon terimi 539 − 423·C doğru. 0,40 %C için 539 − 169,2 = 369,8 °C. Modeldeki "Ms ≈ 370 °C" doğru.
- Dikkat: modelin karbon aralığı 0,2 ile 0,8 %C (`CARBON_MIN`, `CARBON_MAX`). Andrews'un veri tabanı en çok 0,6 %C. 0,6 ile 0,8 %C arası dış değerlemedir.
- Karıştırılmaması gereken: Payson ve Savage (1944) formülü °F cinsinden ve farklı katsayılı. Andrews'a atfedilmemeli.

### 3.3 t8/5 ve ortalama soğuma hızı

- t8/5, kaynakta ısı tesiri altındaki bölgenin 800 °C'den 500 °C'ye soğuma süresidir. EN 1011-2 Ek C ve D'de ısı girdisi, ön tav sıcaklığı, kalınlık ve iki ya da üç boyutlu ısı akışına göre hesaplanır. EN 1011-2'nin kendi metni okunamadı. Bilgi Dillinger ve SSAB'ın standart özetlerinden. Kaynak: [Dillinger](https://service.dillinger.de/d/en/e-service/tools/welding/help/embed_index.shtml), [SSAB](https://www.ssab.com/en/support/how-to-process/how-to-weld/welding-thermal-cycle/3-the-value).
- Uyarı: SSAB sayfasında "800 °C'de martenzit dönüşümü başlar, 500 °C'de biter" gibi hatalı bir cümle var. Bu cümle alıntılanmamalı. 800 ile 500 °C aralığı, ferrit, perlit ve beynit dönüşümlerinin çoğunun gerçekleştiği aralık olduğu için seçilir.
- "Ortalama soğuma hızı = 300 / t8/5" tanım gereği doğrudur. Aralık 300 K, süre t8/5 saniye. Bu aralık içindeki zamana göre ortalama hızdır. Anlık hız eğri boyunca değişir, sitede "ortalama" kelimesi kullanıldığı sürece ifade dürüst.
- Not: t8/5 kaynak terimidir. Isıl işlem CCT diyagramlarında yatay eksen çoğunlukla zamandır ya da sabit soğuma hızlarıdır. Kaynak CCT diyagramları (SH-CCT) ise doğrudan t8/5 eksenini kullanır. Sitedeki araç t8/5 dilini kullandığı için bu ayrım bir cümleyle belirtilebilir.

### 3.4 Su verme çatlağı eşikleri

- Bulunan bilgiler yalnızca ikincil kaynaklardan:
  - Karbon çeliklerinde 0,35 %C altında şiddetli su vermede bile çatlak nadirdir. Bu ifade 1964 ASM Metals Handbook'a atfediliyor ama orijinal metin görülmedi. Kaynak: [biopdi.com](https://biopdi.com/quenching-heat-treatment/).
  - Bir alaşımlı nitrürleme çeliği patenti 0,34 %C üzerinde su vermenin karmaşık şekillerde çatlak ve çarpılmaya yol açabileceğini, yağ gibi daha yumuşak bir ortam gerekebileceğini söylüyor. Kaynak: [US 4853049](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4853049).
  - Su spreyi patentleri 0,42 %C ve üzeri ince parçalarda çatlağı önlemek için daha sıcak su verme suyu gerekebildiğini belirtiyor. Kaynak: [US 4079919](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4079919).
  - Bir hidrojen gevrekliği çalışması yaklaşık 0,3 %C üzeri çeliklerde su verme çatlağının suyun yüzeye temasını gerektirdiğini bildiriyor. Kaynak: [ResearchGate özeti](https://www.researchgate.net/publication/248473805_Quench_cracking_in_steel_as_a_case_of_hydrogen_embrittlement).
- ASM Handbook Vol. 4F (Quenchants and Quenching Technology) bu konunun birincil başvuru kitabı, ama ilgili sayfalarına erişilemedi. Kaynak: [ASM International](https://www.asminternational.org/asm-handbook-volume-4f-quenchants-and-quenching-technology/results/-/journal_content/56/06054G/PUBLICATION/).
- Su verme çatlağı için karbon eşdeğeri formülü (Kunitake ve Sugisawa vb.): doğrulanamadı. Siteye böyle bir formül yazılmamalı.
- Modeldeki eşikler: "risk" C ≥ 0,45 ve martenzit ≥ %50, "dikkat" C ≥ 0,35 ve martenzit ≥ %70. Bu eşikler ikincil kaynaklardaki 0,35 ile 0,45 %C bandıyla uyumlu. Ancak gerçek çatlak riski parça geometrisine, kesit kalınlığına, su verme ortamına ve alaşıma da bağlı. Model bunları içermiyor. Arayüzdeki uyarı metni bunu söylemeli.

### 3.5 Diğer model tercihleri

- Burun konumları (`hardenabilityShift`, ferrit-perlit merkezi 90·f s, beynit merkezi 7·f s): kod ve dosya başlığı bunları "şematik" ve "kaba ön tahmin" olarak tanımlıyor. Belirli bir çeliğin CCT diyagramı değil. Bu haliyle kabul edilebilir. Gerçek bir çelikle karşılaştırılmamalı.
- Sertliği faz oranlarıyla ağırlıklandırmak Maynier, Jungmann ve Dollet (1978) yaklaşımıyla aynı ilkedir: toplam sertlik, martenzit, beynit ve ferrit-perlit sertliklerinin oranlarla ağırlıklı toplamıdır. Maynier'de her faz sertliği bileşime ve soğuma hızına bağlıdır, beynit martenzit ile perlit arasında kalır. Kaynak: [Cambridge MAP hardp-b](https://www.phase-trans.msm.cam.ac.uk/map/steel/programs/hardp-b.html) (Maynier ve ark., Hardenability Concepts with Applications to Steels, AIME 1978, s. 518–545). Orijinal katsayılara ulaşılamadı. Not: Maynier Vickers verir, HRC'ye ayrıca dönüştürmek gerekir.
- Beynit 0,55·HM + 5: 0,40 %C'de 36,8 HRC, 0,20 %C'de 30,7 HRC, 0,60 %C'de 41,3 HRC. Martenzitin altında, ferrit-perlitin üstünde kalıyor. Maynier'in "beynit martenzit ile perlit arasında" ilkesiyle tutarlı. Kesin aralık için birincil kaynak doğrulanamadı, bu yüzden "belirsiz". Açıkça gerçek dışı değil.
- Ferrit-perlit 6 + 20·C: 0,20 %C'de 10 HRC, 0,40 %C'de 14 HRC, 0,80 %C'de 22 HRC. 20 HRC altı Rockwell C ölçeğinin dışında kalır ve kod yorumu bunu zaten söylüyor. Değerler normalize edilmiş karbon çelikleri için kaba olarak makul görünüyor ama hızlı soğumada oluşan ince perlit daha sert olur ve model bunu soğuma hızına bağlamıyor. Kesin aralık için birincil kaynak doğrulanamadı.
- Ekranda 20 HRC altı bir değer gösteriliyorsa "HRC ölçeği dışı" diye etiketlemek ya da HB/HV vermek daha doğru olur.

## 4. Önerilen değişiklikler (uygulanmadı)

### lib/content.ts

1. Vickers satırı:
   - Şu an: `standards: "TS EN ISO 6507-1 · ASTM E384"`
   - Öneri: `standards: "TS EN ISO 6507-1 · ASTM E92 · ASTM E384"`
   - Gerekçe: E384 yalnızca 1 kgf ve altını kapsıyor, detay satırı makro Vickers'ı da içeriyor.
2. Sertleşme derinliği satırı:
   - Şu an: `standards: "TS EN ISO 2639 · ISO 18203"`
   - Öneri: `standards: "TS EN ISO 18203"`
   - Gerekçe: ISO 2639 ve EN ISO 2639 geri çekildi, yerini ISO 18203 aldı (EN ISO 2639 geri çekilmesi 30 Mart 2022).
3. İsteğe bağlı öneriler (zorunlu değil):
   - Brinell / Rockwell satırına ASTM karşılıkları: `"TS EN ISO 6506-1 · TS EN ISO 6508-1 · ASTM E10 · ASTM E18"`. E10 ve E18'in güncel baskı yılı bu çalışmada kontrol edilmedi.
   - Metalografi satırına tane boyutu için Avrupa karşılığı ISO 643. Güncel baskısı doğrulanamadı.
4. Diğer satırlar (çekme, Charpy, metalografi, kalıntı) doğru, değişiklik gerekmez. Sitede yıl yazılmadığı için yeni baskılar (ISO 4967:2026, ISO 18203:2026) metni etkilemiyor.

### lib/steel-model.ts

1. Dosya başlığındaki yorum, 7. satır:
   - Şu an: `Tam martenzit sertliği: HRC ≈ 20 + 60·√C (C ağ.%), en çok 66 HRC.`
   - Öneri: `Tam martenzit sertliği: HRC ≈ 20 + 60·√C (C ağ.%), en çok 66 HRC. Hodge ve Orehoski (1946) verilerine yapılan yaygın uydurma. 0,6 %C üstünde kalıntı östenit ihmal edildi.`
2. 8. satır:
   - Şu an: `Martenzit başlangıç sıcaklığı: Ms ≈ 539 − 423·C (Andrews, yalnızca karbon terimi).`
   - Öneri: `Martenzit başlangıç sıcaklığı: Ms ≈ 539 − 423·C (Andrews 1965 doğrusal formülünün karbon terimi. Mn, Ni, Cr, Mo sıfır alındı. Formülün veri aralığı en çok 0,6 %C).`
3. `CARBON_MAX`:
   - Şu an: `export const CARBON_MAX = 0.8;`
   - Seçenek A: `export const CARBON_MAX = 0.6;` (Andrews'un ve sertlik formülünün güvenilir aralığı içinde kalır)
   - Seçenek B: 0.8'de bırakıp arayüzde 0,6 %C üstü için "dış değerleme, kalıntı östenit hesaba katılmadı" notu göstermek.
4. `martensiteHrc` üst sınırı: 66 kabul edilebilir. Daha temkinli bir seçenek `Math.min(65, ...)`. Bunun için birincil kaynak doğrulanamadığından zorunlu değil.
5. Çatlak eşikleri (55 ile 58. satırlar): sayılar değişmesin. Yorum satırına kaynak ve kısıt eklensin:
   - Öneri: `// Su verme çatlağı: kaba eşik. Literatürde karbon çeliklerinde su vermede risk ~0,35 %C üstünde artar (ikincil kaynak). Geometri, kesit ve su verme ortamı modele dahil değil.`
6. Sertlik karışımı (51 ve 52. satırlar): sayılar değişmesin. Yoruma şu eklensin:
   - Öneri: `// Faz sertliklerinin oranlarla ağırlıklı toplamı (Maynier ve ark. 1978 ilkesi). Beynit ve ferrit-perlit katsayıları şematiktir, Maynier katsayıları değildir.`
