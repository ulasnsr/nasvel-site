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
    <footer className="border-t border-paper/15 bg-ink-2 text-steel-light">
      <div className="shell grid gap-8 pt-10 pb-4 md:grid-cols-12 md:pt-12">
        {/* Logo, sloganla aynı genişlikte: w-0 + min-w-full genişliği slogan belirler */}
        <div className="flex w-max flex-col md:col-span-4 md:self-center">
          <Image
            src="/images/logo-white.png"
            alt="Nasvel"
            width={640}
            height={200}
            sizes="260px"
            className="h-auto w-0 min-w-full"
          />
          <p lang="en" className="slogan mt-3 text-paper">{site.slogan}</p>
        </div>

        <nav aria-label="Hizmetler" className="md:col-span-3 md:col-start-6">
          <h2 className="label-caps text-paper">Hizmetler</h2>
          <ul className="mt-3 space-y-1.5 text-small">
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
          <h2 className="label-caps text-paper">Kurumsal</h2>
          <ul className="mt-3 space-y-1.5 text-small">
            {mainNav
              .filter((item) => item.href !== "/hizmetler")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="label-caps text-paper">İletişim</h2>
          <a
            href={`mailto:${site.email}`}
            className="link-underline mt-3 inline-block text-paper"
          >
            {site.email}
          </a>
          {legalRows.length > 0 && (
            <dl className="mt-4 space-y-2 text-sm">
              {legalRows.map((row) => (
                <div key={row.label}>
                  <dt className="label-caps text-[0.68rem] text-paper/80">{row.label}</dt>
                  <dd className="text-paper/80">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="shell flex flex-col gap-2 py-4 text-sm md:flex-row md:items-center md:justify-between">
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
