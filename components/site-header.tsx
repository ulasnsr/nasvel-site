"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, site } from "@/lib/site";
import { ArrowIcon } from "@/components/ui";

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
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink-2 text-paper">
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Link href="/" className="shrink-0" aria-label="Nasvel ana sayfa">
          <Image
            src="/images/logo-white.png"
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
                    className={`nav-caps relative px-3.5 py-3 transition-colors after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-200 ${
                      active
                        ? "text-paper after:scale-x-100"
                        : "text-paper after:scale-x-0 hover:text-accent hover:after:scale-x-100"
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
          <a
            href={`mailto:${site.email}`}
            className="mr-3 hidden font-display text-[0.875rem] font-medium text-paper transition-colors hover:text-accent xl:inline"
          >
            {site.email}
          </a>
          <Link
            href="/teklif-al"
            className="hidden items-center nav-caps gap-2 bg-accent px-5 py-3.5 text-ink transition-[background-color,color,transform] duration-150 hover:bg-paper active:translate-y-px sm:inline-flex"
          >
            Teklif iste
            <ArrowIcon />
          </Link>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 nav-caps border border-paper/40 px-3 lg:hidden"
            aria-expanded={open}
            aria-controls="mobil-menu"
            onClick={() => setOpenFor(open ? null : pathname)}
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span
                className={`absolute left-0 h-0.5 w-4 bg-paper transition-transform duration-200 ${open ? "top-[5px] rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-4 bg-paper transition-transform duration-200 ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`}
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
        className="border-t border-line-dark bg-ink-2 lg:hidden"
      >
        <ul className="shell divide-y divide-line-dark">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className="flex items-center justify-between py-4 font-display text-lg font-semibold aria-[current=page]:text-accent"
              >
                {item.label}
                <ArrowIcon className="text-steel-light" />
              </Link>
            </li>
          ))}
          <li className="py-5">
            <Link
              href="/teklif-al"
              className="flex items-center nav-caps justify-center gap-2 bg-accent px-4 py-4 text-ink"
            >
              Teklif iste <ArrowIcon />
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
