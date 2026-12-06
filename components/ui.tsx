import Link from "next/link";
import type { ReactNode } from "react";

type Tone = "light" | "dark";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "outline-light";
  className?: string;
};

const buttonVariants = {
  primary: "bg-accent text-ink hover:bg-ink hover:text-paper hover:ring-1 hover:ring-accent hover:ring-inset",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  "outline-light":
    "border border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 px-5 py-3 font-semibold transition-[background-color,color,border-color,transform] duration-150 active:translate-y-px ${buttonVariants[variant]} ${className}`}
    >
      {children}
      <ArrowIcon className="transition-transform duration-200 ease-snap group-hover:translate-x-1" />
    </Link>
  );
}

export function TextLink({ href, children, tone = "light" }: { href: string; children: ReactNode; tone?: Tone }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-semibold underline decoration-1 underline-offset-[0.3em] transition-colors duration-150 ${
        tone === "light"
          ? "decoration-ink/30 hover:decoration-ink"
          : "text-paper decoration-paper/35 hover:decoration-paper"
      }`}
    >
      {children}
      <ArrowIcon className="transition-transform duration-200 ease-snap group-hover:translate-x-1" />
    </Link>
  );
}

export function Marker({ children, tone = "light" }: { children: ReactNode; tone?: Tone }) {
  return (
    <p className={`label-caps flex items-center gap-3 ${tone === "light" ? "text-steel" : "text-steel-light"}`}>
      <span aria-hidden="true" className="block h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

type SectionHeaderProps = {
  id: string;
  marker?: string;
  title: ReactNode;
  tone?: Tone;
  children?: ReactNode;
};

export function SectionHeader({ id, marker, title, tone = "light", children }: SectionHeaderProps) {
  return (
    <header>
      {marker && (
        <div className="mb-6">
          <Marker tone={tone}>{marker}</Marker>
        </div>
      )}
      <h2 id={id} className="text-h2 font-semibold">
        {title}
      </h2>
      {children && (
        <div className={`mt-5 max-w-copy ${tone === "light" ? "text-steel" : "text-steel-light"}`}>{children}</div>
      )}
    </header>
  );
}

type PageIntroProps = {
  title: string;
  lead: ReactNode;
  aside?: ReactNode;
};

export function PageIntro({ title, lead, aside }: PageIntroProps) {
  return (
    <section className="border-b border-line">
      <div className="shell grid gap-10 pt-14 pb-14 md:grid-cols-12 md:pt-20 md:pb-20">
        <div className="md:col-span-7">
          <h1 className="text-display font-semibold">{title}</h1>
          <div className="lead mt-6 max-w-xl text-steel">{lead}</div>
        </div>
        {aside && <div className="md:col-span-4 md:col-start-9 md:self-end">{aside}</div>}
      </div>
    </section>
  );
}

export function QuoteBand({ title, text }: { title: string; text: ReactNode }) {
  return (
    <section className="bg-ink text-paper" aria-labelledby="teklif-cagri">
      <div className="shell grid gap-8 py-section md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <span aria-hidden="true" className="block h-1 w-14 bg-accent" />
          <h2 id="teklif-cagri" className="mt-6 text-h2 font-semibold">
            {title}
          </h2>
          <div className="mt-4 max-w-lg text-steel-light">{text}</div>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5 md:justify-end">
          <ButtonLink href="/teklif-al">Teklif iste</ButtonLink>
          <TextLink href="/iletisim" tone="dark">
            Önce konuşalım
          </TextLink>
        </div>
      </div>
    </section>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      className={`inline-block size-[0.95em] shrink-0 align-[-0.1em] ${className}`}
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}
