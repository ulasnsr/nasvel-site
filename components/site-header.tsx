"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/lib/site";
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
    <header className="sticky top-0 z-50 border-b border-line-dark bg-ink-2 text-steel-light">
      <div className="shell flex min-h-16 items-center justify-between gap-3 md:min-h-[4.5rem] md:gap-6">
        <Link href="/" className="min-w-0 shrink" aria-label="Nasvel ana sayfa">
          <Image
            src="/images/logo-white.png"
            alt="Nasvel"
            width={640}
            height={200}
            priority
            sizes="140px"
            className="h-8 w-auto max-w-full object-contain object-left md:h-9"
          />
        </Link>

        <nav aria-label="Ana menü" className="ml-auto hidden lg:block">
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
                        : "after:scale-x-0 hover:text-paper hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 nav-caps border border-line-dark px-4 text-paper"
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
                className="flex items-center justify-between py-4 font-display text-lg font-semibold text-paper transition-colors hover:text-accent aria-[current=page]:text-accent"
              >
                {item.label}
                <ArrowIcon className="text-steel-light" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
