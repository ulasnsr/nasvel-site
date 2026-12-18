import type { Metadata } from "next";
import { ButtonLink, Marker } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="graph-paper border-b border-ink">
      <div className="shell grid min-h-[60vh] content-center gap-6 py-24">
        <Marker no="404" />
        <h1 className="max-w-2xl text-display">Aradığınız sayfa burada değil.</h1>
        <p className="max-w-lg text-lg text-steel">
          Bağlantı eski olabilir ya da adres yanlış yazılmış olabilir. Ana sayfadan devam
          edebilir veya doğrudan teklif formuna geçebilirsiniz.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ButtonLink href="/">Ana sayfa</ButtonLink>
          <ButtonLink href="/teklif-al" variant="outline">
            Teklif iste
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
