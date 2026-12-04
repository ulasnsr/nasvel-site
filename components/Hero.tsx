import Link from "next/link";
import HeroLattice from "./HeroLattice";
import AtomOrbitGraphic from "./AtomOrbitGraphic";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-2 via-navy to-[#141f26] pt-32 pb-20 text-paper md:pt-40 md:pb-28">
      {/* köşelerde derinlik veren yumuşak parıltılar */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-amber/10 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-signal/10 blur-[110px]"
      />
      <HeroLattice />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <p className="mb-6 text-sm text-paper/60">
            Malzemenin ardındaki mühendislik
          </p>
          <h1 className="max-w-xl text-[2.5rem] leading-[1.1] font-semibold tracking-tight md:text-5xl">
            Bir parçanın güvenilirliği, malzemede başlar.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/70">
            Otomotivden savunma sanayiine, sivil ve askeri havacılıktan
            denizcilik sektörüne kadar farklı endüstrilerde kullanılan
            malzemelerin performansını anlamaya, doğrulamaya ve geliştirmeye
            yardımcı oluyoruz.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/iletisim"
              className="rounded-sm bg-amber px-6 py-3 text-sm font-medium text-navy transition-colors hover:bg-paper"
            >
              İletişime Geç
            </Link>
            <Link
              href="/hizmetler"
              className="text-sm text-paper/70 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-paper"
            >
              Hizmetleri incele
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <AtomOrbitGraphic />
        </div>
      </div>
    </section>
  );
}
