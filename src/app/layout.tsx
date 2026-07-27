import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import OrganizationSchema from "@/components/seo/OrganizationSchema";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://illantu.com"),
  title: {
    default: "ILLANTU — Artesanía en cuero y fibra de alpaca",
    template: "%s — ILLANTU",
  },
  description:
    "Piezas artesanales en cuero natural y fibra de alpaca, inspiradas en Cusco. Producción limitada, hecha a mano, para clientes de Perú y del mundo.",
  keywords: [
    "artesanía peruana",
    "cuero natural",
    "fibra de alpaca",
    "hecho a mano Cusco",
    "regalos artesanales Perú",
  ],
  authors: [{ name: "ILLANTU" }],
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "https://illantu.com",
    siteName: "ILLANTU",
    title: "ILLANTU — Artesanía en cuero y fibra de alpaca",
    description:
      "Piezas artesanales en cuero natural y fibra de alpaca, inspiradas en Cusco. Producción limitada, hecha a mano.",
    images: [{ url: "/images/hero/og-illantu.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ILLANTU — Artesanía en cuero y fibra de alpaca",
    description:
      "Piezas artesanales en cuero natural y fibra de alpaca, inspiradas en Cusco.",
    images: ["/images/hero/og-illantu.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
    languages: {
      "es-PE": "/",
      en: "/en",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="font-body antialiased">
        <OrganizationSchema />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
