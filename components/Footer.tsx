import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-line-dark py-10 text-paper/60">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <Image
              src="/images/logo-white.png"
              alt="Nasvel"
              width={110}
              height={37}
              className="h-6 w-auto opacity-80"
            />
            <span className="text-[9px] font-medium tracking-[0.18em] text-paper/40">
              PRECISION IN EVERY PIECE
            </span>
          </div>
          <a
            href="mailto:info@nasvel.com"
            className="text-xs text-paper/60 underline decoration-paper/20 underline-offset-4 hover:text-paper"
          >
            info@nasvel.com
          </a>
        </div>
        <p className="mt-8 border-t border-line-dark pt-6 text-xs text-paper/40">
          © {new Date().getFullYear()} Nasvel Mühendislik ve Ar-Ge. Tüm
          hakları saklıdır. Bu sitede yer alan içerikler Nasvel&apos;e
          aittir ve izinsiz çoğaltılamaz.
        </p>
      </div>
    </footer>
  );
}
