export default function About() {
  return (
    <section className="border-b border-line bg-paper py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <span className="mb-4 block h-1 w-10 bg-amber" />
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Malzemeyi anlıyor, mühendisliği güçlendiriyoruz.
          </h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="max-w-xl text-lg leading-relaxed text-navy/80">
            Bir malzemenin yalnızca standartları karşılaması her zaman
            yeterli değildir. Doğru malzeme; doğru uygulama, doğru üretim
            yöntemi ve doğru çalışma koşullarıyla birlikte
            değerlendirilmelidir.
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-navy/60">
            Laboratuvar verilerini mühendislik bakış açısıyla ele alıyor,
            elde edilen sonuçları gerçek üretim ve tasarım ihtiyaçlarıyla
            birleştiriyoruz. Amacımız yalnızca bir test sonucu sunmak değil;
            doğru soruyu sormak, doğru veriyi üretmek ve o veriyi doğru
            karara dönüştürmek.
          </p>
        </div>
      </div>
    </section>
  );
}
