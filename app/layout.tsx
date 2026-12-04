import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nasvel.com"),
  title: {
    default: "Nasvel",
    template: "%s",
  },
  description:
    "Nasvel; metalurji ve malzeme mühendisliği alanında test, analiz, malzeme danışmanlığı, kalite ve Ar-Ge hizmetleri sunan mühendislik odaklı bir teknoloji ve danışmanlık markasıdır.",
  openGraph: {
    title: "Nasvel",
    description:
      "Nasvel; metalurji ve malzeme mühendisliği alanında test, analiz, malzeme danışmanlığı, kalite ve Ar-Ge hizmetleri sunan mühendislik odaklı bir teknoloji ve danışmanlık markasıdır.",
    url: "https://www.nasvel.com",
    siteName: "Nasvel",
    locale: "tr_TR",
    type: "website",
  },
  verification: {
    google: "mdk5gPoV2ZbQSfGyRs7720Gpp5qihM9REkZEMsNbwUE",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-navy">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
