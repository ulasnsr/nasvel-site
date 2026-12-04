"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenFor(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm supports-[backdrop-filter]:bg-paper/85">
      <div className="hidden bg-ink text-steel-light md:block">
        <div className="shell flex h-8 items-center justify-between">
          <p className="label-mono">Malzeme testi · Hasar analizi · Mühendislik danışmanlığı</p>
          <a href={`mailto:${site.email}`} className="label-mono normal-case transition-colors hover:text-paper">
            {site.email}
          </a>
        </div>
      </div>

      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link href="/" className="shrink-0" aria-label="Nasvel ana sayfa">
          <Image
            src="/images/logo.png"
            alt="Nasvel"
            width={640}
            height={200}
            priority
            sizes="140px"
            className="h-8 w-auto md:h-9"
          />
        </Link>

        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative px-3 py-2 text-[0.95rem] transition-colors after:absolute after:inset-x-3 after:-bottom-[1px] after:h-0.5 after:origin-left after:bg-orange after:transition-transform after:duration-200 ${
                      active
                        ? "text-ink after:scale-x-100"
                        : "text-steel after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/teklif-al"
            className="hidden items-center gap-2 bg-orange px-4 py-2.5 text-[0.95rem] font-semibold text-ink transition-[background-color,transform] duration-150 hover:bg-ink hover:text-paper active:translate-y-px sm:inline-flex"
          >
            Teklif al
            <span aria-hidden="true">→</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 border border-ink/20 px-3 text-sm font-medium lg:hidden"
            aria-expanded={open}
            aria-controls="mobil-menu"
            onClick={() => setOpenFor(open ? null : pathname)}
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-4 bg-ink transition-transform duration-200 ${open ? "top-[5px] rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-4 bg-ink transition-transform duration-200 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`}
              />
            </span>
            {open ? "Kapat" : "Menü"}
          </button>
        </div>
      </div>

      <nav
        id="mobil-menu"
        aria-label="Mobil menü"
        hidden={!open}
        className="border-t border-line bg-paper lg:hidden"
      >
        <ul className="shell divide-y divide-line">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="flex items-center justify-between py-4 text-lg aria-[current=page]:text-orange-ink"
              >
                {item.label}
                <span aria-hidden="true" className="text-steel">→</span>
              </Link>
            </li>
          ))}
          <li className="py-5">
            <Link
              href="/teklif-al"
              className="flex items-center justify-center gap-2 bg-orange px-4 py-3 font-semibold text-ink"
            >
              Teklif al <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
