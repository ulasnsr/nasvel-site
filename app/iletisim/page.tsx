import type { Metadata } from "next";
import MessageForm from "@/components/message-form";
import { ButtonLink, Marker } from "@/components/ui";
import { legal, site, openGraphBase } from "@/lib/site";

const description = "Nasvel ile iletişime geçin. Genel sorularınız için mesaj formu, iş talepleri için teklif formu.";

export const metadata: Metadata = {
  title: "İletişim",
  description,
  alternates: { canonical: "/iletisim" },
  openGraph: { ...openGraphBase, title: "İletişim · Nasvel", description, url: "/iletisim" },
};

export default function ContactPage() {
  const contactRows = [
    { label: "E-posta", value: site.email, href: `mailto:${site.email}` },
    legal.phone && { label: "Telefon", value: legal.phone, href: `tel:${legal.phone.replace(/[^\d+]/g, "")}` },
    legal.address && { label: "Adres", value: legal.address },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <div className="shell grid gap-14 pt-12 pb-24 md:pt-16 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <Marker no="01" />
        <h1 className="mt-6 text-display">Bize yazın.</h1>
        <p className="mt-5 max-w-md text-lg text-steel">
          Genel bir sorunuz, iş birliği öneriniz ya da raporla ilgili bir sorunuz varsa
          bu formu kullanın. E-postaları mesai saatleri içinde yanıtlıyoruz.
        </p>

        <dl className="mt-10 divide-y divide-line border-y border-ink">
          {contactRows.map((row) => (
            <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
              <dt className="kicker pt-1.5 text-steel">{row.label}</dt>
              <dd className="text-lg">
                {row.href ? (
                  <a href={row.href} className="link-underline">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="bubble-dark mt-10 bg-ink p-8 text-paper md:p-9">
          <p className="font-display text-xl font-semibold">Bir iş için mi yazıyorsunuz?</p>
          <p className="mt-2 text-steel-light">
            Teklif formu malzeme, numune ve ek dosya alanlarıyla daha hızlı fiyat
            vermemizi sağlar.
          </p>
          <ButtonLink href="/teklif-al" className="mt-6">
            Teklif formuna git
          </ButtonLink>
        </div>
      </div>

      <section aria-label="Mesaj formu" className="lg:col-span-6 lg:col-start-7 lg:pt-2">
        <MessageForm />
      </section>
    </div>
  );
}
