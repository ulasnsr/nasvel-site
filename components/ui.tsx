import Link from "next/link";
import type { ReactNode } from "react";
import IsothermBackground from "@/components/isotherm-background";
import MotionToggle from "@/components/motion-toggle";

type Tone = "light" | "dark";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "outline-light" | "dark";
  size?: "md" | "lg";
  className?: string;
};

const buttonSizes = {
  md: "px-5 py-3 text-[0.95rem]",
  lg: "px-6 py-4 text-[1.0625rem]",
};

const buttonVariants = {
  // Ana eylem (teklif, gönder): akkor turuncusu, üstüne gelince camgöbeği
  primary: "border border-ink/15 bg-accent text-ink hover:border-cyan hover:bg-cyan",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  "outline-light": "border border-paper/50 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  dark: "border border-ink bg-ink text-paper hover:border-accent hover:bg-accent hover:text-ink",
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-[0.375rem] font-display font-semibold ${buttonSizes[size]} transition-[background-color,color,border-color,transform] duration-150 active:translate-y-px ${buttonVariants[variant]} ${className}`}
    >
      {children}
      <ArrowIcon className="transition-transform duration-200 ease-snap group-hover:translate-x-1" />
    </Link>
  );
}

type TextLinkProps = { href: string; children: ReactNode; tone?: Tone; size?: "md" | "lg" };

export function TextLink({ href, children, tone = "light", size = "md" }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-semibold ${size === "lg" ? "text-[1.0625rem]" : ""} underline decoration-1 underline-offset-[0.3em] transition-colors duration-150 ${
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

export function Marker({ tone = "light", no }: { tone?: Tone; no?: string }) {
  if (!no) return null;
  return (
    <p aria-hidden="true" className={`kicker ${tone === "light" ? "text-accent-ink" : "text-accent-light"}`}>
      {no}
    </p>
  );
}

export function SheetHead({ no, tone = "light" }: { no: string; tone?: Tone }) {
  return (
    <div className={`border-t-2 pt-3 ${tone === "light" ? "border-ink" : "border-paper/40"}`}>
      <Marker no={no} tone={tone} />
    </div>
  );
}

type PageIntroProps = {
  title: string;
  lead: ReactNode;
  aside?: ReactNode;
};

export function PageIntro({ title, lead, aside }: PageIntroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="hero-gradient absolute inset-0 -z-10" />
      <IsothermBackground still className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="band-veil absolute inset-0 -z-10" />
      <div className="shell grid gap-10 pt-14 pb-16 md:grid-cols-12 md:pt-20 md:pb-24">
        <div className="md:col-span-7">
          <Marker no="01" tone="dark" />
          <h1 className="mt-4 text-display">{title}</h1>
          <div className="lead mt-6 max-w-xl text-paper/80">{lead}</div>
        </div>
        {aside && <div className="md:col-span-4 md:col-start-9 md:self-end">{aside}</div>}
      </div>
    </section>
  );
}

/** Koyu sayfa girişinin sağındaki küçük bilgi bloğu */
export function IntroAside({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-l-2 border-accent pl-5">
      <p className="kicker text-steel-light">{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

type QuoteBandProps = {
  title: string;
  text: ReactNode;
  /** Arka planda yavaşça kayan eş-sıcaklık çizgileri */
  animated?: boolean;
};

export function QuoteBand({ title, text, animated = false }: QuoteBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper" aria-labelledby="teklif-cagri">
      {animated && (
        <>
          <div aria-hidden="true" className="hero-gradient absolute inset-0 -z-10" />
          <IsothermBackground className="absolute inset-0 -z-10" />
          <div aria-hidden="true" className="band-veil absolute inset-0 -z-10" />
          <MotionToggle className="absolute right-4 bottom-4 z-10 md:right-6 md:bottom-6" />
        </>
      )}
      <div className={`shell grid gap-8 py-section md:grid-cols-12 md:items-end ${animated ? "lg:py-section-lg" : ""}`}>
        <div className="md:col-span-8">
          <h2 id="teklif-cagri" className="text-display">
            {title}
          </h2>
          <div className="mt-5 max-w-lg text-steel-light">{text}</div>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-4 md:justify-end">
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
