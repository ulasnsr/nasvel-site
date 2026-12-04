import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { services } from "@/lib/content";
import { legalRows, mainNav, site } from "@/lib/site";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function SiteFooter() {
  const year = await currentYear();

  return (
    <footer className="bg-ink-2 text-steel-light">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Image
            src="/images/logo-white.png"
            alt="Nasvel"
            width={640}
            height={200}
            sizes="160px"
            className="h-9 w-auto"
          />
          <p lang="en" className="label-mono mt-3 text-orange">{site.slogan}</p>
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed">
            Metalik malzemeler için test, hasar analizi ve mühendislik danışmanlığı.
          </p>
        </div>

        <nav aria-label="Hizmetler" className="md:col-span-3 md:col-start-6">
          <h2 className="label-mono text-paper">Hizmetler</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/hizmetler#${service.slug}`} className="transition-colors hover:text-paper">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Kurumsal" className="md:col-span-2">
          <h2 className="label-mono text-paper">Kurumsal</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {mainNav
              .filter((item) => item.href !== "/hizmetler")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/teklif-al" className="text-orange transition-colors hover:text-paper">
                Teklif al
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="label-mono text-paper">İletişim</h2>
          <a
            href={`mailto:${site.email}`}
            className="link-underline mt-4 inline-block text-paper"
          >
            {site.email}
          </a>
          {legalRows.length > 0 && (
            <dl className="mt-6 space-y-2 text-sm">
              {legalRows.map((row) => (
                <div key={row.label}>
                  <dt className="label-mono text-[0.68rem] text-steel-light/70">{row.label}</dt>
                  <dd className="text-steel-light">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="shell flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/kvkk" className="transition-colors hover:text-paper">
                KVKK aydınlatma metni
              </Link>
            </li>
            <li>
              <Link href="/cerez-politikasi" className="transition-colors hover:text-paper">
                Çerez politikası
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
