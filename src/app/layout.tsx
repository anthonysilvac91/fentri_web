import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fentri — Cada activo. Cada servicio. Toda la historia.",
  description:
    "Centraliza activos, equipos, clientes y evidencias de servicio en una sola plataforma. El trabajo realizado hoy se convierte en el historial confiable de mañana.",
  icons: {
    icon: [{ url: "/brand/favicon.png", type: "image/png", sizes: "32x32" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1A3F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased bg-app-bg text-title`}>
        {children}
      </body>
    </html>
  );
}
