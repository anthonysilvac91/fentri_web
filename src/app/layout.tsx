import type { Metadata, Viewport } from "next";
import { Figtree, Inter } from "next/font/google";
import "./globals.css";

/* Figtree for the site; Inter only inside the product views (the app's typeface). */
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fentri.io"),
  title: "Fentri · Gestión de servicios y activos",
  description:
    "Fentri es una plataforma de gestión de servicios y activos para empresas que prestan servicios sobre activos de sus clientes. Organiza clientes, activos, equipos y trabajos, y ofrece a tus clientes un historial claro. 3 meses gratis, sin tarjeta de crédito.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Fentri",
    title: "Fentri · Gestiona tus servicios sobre los activos de tus clientes",
    description:
      "Organiza tus trabajos, coordina a tu equipo y comparte los resultados desde una sola plataforma. 3 meses gratis, sin tarjeta de crédito.",
    locale: "es_ES",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary",
    title: "Fentri · Gestiona tus servicios sobre los activos de tus clientes",
    description:
      "Organiza tus trabajos, coordina a tu equipo y comparte los resultados desde una sola plataforma. 3 meses gratis, sin tarjeta de crédito.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D6EFD",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${figtree.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
