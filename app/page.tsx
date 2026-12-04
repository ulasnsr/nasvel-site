import Link from "next/link";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ServicesTeaser from "@/components/ServicesTeaser";
import Values from "@/components/Values";
import WhyNasvel from "@/components/WhyNasvel";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ServicesTeaser />
      <Values />
      <WhyNasvel />
      <section className="bg-paper-2 py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <h2 className="max-w-md text-2xl font-semibold tracking-tight md:text-3xl">
            Probleminizi anlatın, gerisini birlikte ele alalım.
          </h2>
          <Link
            href="/iletisim"
            className="shrink-0 rounded-sm bg-navy px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-navy-2"
          >
            İletişime Geç
          </Link>
        </div>
      </section>
    </>
  );
}
