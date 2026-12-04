"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled
          ? "bg-paper/95 backdrop-blur border-line"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={scrolled ? "/images/logo.png" : "/images/logo-white.png"}
            alt="Nasvel"
            width={132}
            height={44}
            priority
            className="h-8 w-auto transition-opacity"
          />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${
                scrolled
                  ? "text-navy/80 hover:text-navy"
                  : "text-paper/80 hover:text-paper"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/iletisim"
          className={`rounded-sm border px-4 py-2 text-sm font-medium transition-colors ${
            scrolled
              ? "border-navy text-navy hover:bg-navy hover:text-paper"
              : "border-paper/70 text-paper hover:bg-paper hover:text-navy"
          }`}
        >
          İletişime Geç
        </Link>
      </div>
    </header>
  );
}
