import Link from "next/link";
import { SERVICES } from "./Services";

export default function ServicesTeaser() {
  return (
    <section className="border-b border-line bg-paper-2 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-4 block h-1 w-10 bg-amber" />
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Hizmetler
            </h2>
          </div>
          <Link
            href="/hizmetler"
            className="text-sm text-navy/70 underline decoration-navy/20 underline-offset-4 transition-colors hover:text-navy"
          >
            Tüm hizmetleri incele →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <div key={service.tag} className="border-t border-line pt-5">
              <span className="font-mono text-xs text-amber">
                {service.tag}
              </span>
              <h3 className="mt-3 text-base font-medium tracking-tight">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
