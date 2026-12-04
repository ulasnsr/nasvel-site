import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "İletişim | Nasvel",
  description: "Nasvel ile proje ve test talepleriniz için iletişime geçin.",
  openGraph: {
    title: "İletişim | Nasvel",
    description: "Nasvel ile proje ve test talepleriniz için iletişime geçin.",
    url: "https://www.nasvel.com/iletisim",
    siteName: "Nasvel",
    locale: "tr_TR",
    type: "website",
  },
};

export default function IletisimPage() {
  return <Contact />;
}
