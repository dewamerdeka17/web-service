import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { SmoothHashScroll } from "@/components/SmoothHashScroll";
import { siteConfig } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url
  },
  title: {
    default: `${siteConfig.name} | Jasa Pembuatan Website UMKM`,
    template: `%s | ${siteConfig.name}`
  },
  description:
    "Jasa pembuatan website untuk UMKM, personal brand, toko kecil, dan jasa lokal dengan harga terjangkau dan CTA WhatsApp.",
  openGraph: {
    title: `${siteConfig.name} | Website UMKM Cepat dan Responsif`,
    description:
      "Bantu usaha tampil profesional dengan website rapi, responsif, dan mudah dihubungi lewat WhatsApp.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "id_ID",
    type: "website",
    images: [{ url: "/images/dewa-web-service-logo.svg", alt: "Dewa Web Service" }]
  },
  robots: {
    index: true,
    follow: true
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: "/images/dewa-web-service-logo.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} dark`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased bg-surface text-slate-200">
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", name: siteConfig.name, url: siteConfig.url, logo: `${siteConfig.url}/images/dewa-web-service-logo.svg`, email: siteConfig.email, sameAs: [siteConfig.socials.instagram] }, { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url }] }} />
        <Analytics />
        <SmoothHashScroll />
        <Navbar />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
