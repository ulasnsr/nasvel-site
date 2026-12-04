import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "outline-light";
  className?: string;
};

const variants = {
  primary: "bg-orange text-ink hover:bg-ink hover:text-paper",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  "outline-light":
    "border border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 px-5 py-3 font-semibold transition-[background-color,color,border-color,transform] duration-150 active:translate-y-px ${variants[variant]} ${className}`}
    >
      {children}
      <span aria-hidden="true" className="transition-transform duration-200 ease-snap group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

export function Marker({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`label-mono flex items-center gap-3 ${tone === "dark" ? "text-steel" : "text-steel-light"}`}>
      <span aria-hidden="true" className="block h-px w-8 bg-orange" />
      {children}
    </p>
  );
}

type PageIntroProps = {
  marker: string;
  title: string;
  lead: ReactNode;
  aside?: ReactNode;
};

export function PageIntro({ marker, title, lead, aside }: PageIntroProps) {
  return (
    <section className="border-b border-line">
      <div className="shell grid gap-10 pt-14 pb-14 md:grid-cols-12 md:pt-20 md:pb-20">
        <div className="md:col-span-7">
          <Marker>{marker}</Marker>
          <h1 className="mt-6 text-display font-semibold">{title}</h1>
          <div className="mt-6 max-w-xl text-lg leading-relaxed text-steel">{lead}</div>
        </div>
        {aside && <div className="md:col-span-4 md:col-start-9 md:self-end">{aside}</div>}
      </div>
    </section>
  );
}

export function QuoteBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-ink text-paper" aria-labelledby="teklif-cagri">
      <div className="shell grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-20">
        <div className="md:col-span-7">
          <span aria-hidden="true" className="block h-1 w-14 bg-orange" />
          <h2 id="teklif-cagri" className="mt-6 text-3xl font-semibold md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-steel-light">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          <ButtonLink href="/teklif-al">Teklif formunu aç</ButtonLink>
          <ButtonLink href="/iletisim" variant="outline-light">
            Önce konuşalım
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
