import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import SocialIcon from "@/components/social-icon";
import { legal, legalRows, mainNav, site, socialLinks } from "@/lib/site";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const leftNav = mainNav.slice(0, 3);
const rightNav = [...mainNav.slice(3), { href: "/teklif-al", label: "Teklif al" }];

function FooterNav({ items, label, className = "" }: { items: { href: string; label: string }[]; label: string; className?: string }) {
  return (
    <nav aria-label={label}>
      <ul className={`flex flex-wrap gap-x-7 gap-y-2 nav-caps ${className}`}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="transition-colors hover:text-paper">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default async function SiteFooter() {
  const year = await currentYear();

  return (
    <footer className="border-t border-paper/15 bg-ink-2 text-steel-light">
      <div className="shell">
        <div className="grid gap-6 border-b border-line-dark pt-14 pb-6 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
          <FooterNav items={leftNav} label="Menü" />
          <Link href="/" aria-label="Nasvel ana sayfa" className="order-first lg:order-none">
            <Image
              src="/images/logo-lockup-white.png"
              alt=""
              width={640}
              height={257}
              sizes="240px"
              className="h-auto w-44"
            />
            <span lang="en" className="sr-only">
              {site.slogan}
            </span>
          </Link>
          <FooterNav items={rightNav} label="Kurumsal" className="lg:justify-end" />
        </div>

        <div className="grid gap-8 py-8 lg:grid-cols-[1fr_auto_1fr]">
          <div>
            <h2 className="nav-caps text-paper">Bizi takip edin</h2>
            <ul className="mt-3.5 flex gap-5">
              {socialLinks.map((social) => (
                <li key={social.id}>
                  {social.href ? (
                    <a href={social.href} className="inline-flex transition-colors hover:text-paper">
                      <SocialIcon id={social.id} className="size-[1.375rem]" />
                      <span className="sr-only">{social.label}</span>
                    </a>
                  ) : (
                    <span title={`${social.label} (yakında)`} className="inline-flex opacity-60">
                      <SocialIcon id={social.id} className="size-[1.375rem]" />
                      <span className="sr-only">{social.label}, yakında</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:text-center">
            <h2 className="nav-caps text-paper">İletişim</h2>
            <a
              href={`mailto:${site.email}`}
              translate="no"
              className="link-underline mt-3 inline-block text-paper"
            >
              {site.email}
            </a>
            {legalRows.length > 0 && (
              <dl className="mt-4 space-y-2 text-sm">
                {legalRows.map((row) => (
                  <div key={row.label}>
                    <dt className="kicker text-[0.68rem] text-paper/80">{row.label}</dt>
                    <dd className="text-paper/80">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="lg:text-right">
            <h2 className="nav-caps text-paper">Şirket</h2>
            <p className="mt-3 text-small">{site.legalName}</p>
            {legal.city && <p className="mt-1 text-small">{legal.city}, Türkiye</p>}
          </div>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="shell flex flex-wrap justify-center gap-x-6 gap-y-2 py-4 text-center text-sm">
          <p>
            © {year} {site.legalName}
          </p>
          <Link href="/kvkk" className="transition-colors hover:text-paper">
            KVKK aydınlatma metni
          </Link>
          <Link href="/cerez-politikasi" className="transition-colors hover:text-paper">
            Çerez politikası
          </Link>
        </div>
      </div>
    </footer>
  );
}
