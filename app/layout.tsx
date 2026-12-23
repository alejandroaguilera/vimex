import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { INDEXAR, SITIO } from "@/lib/ajustes";
import "./globals.css";

const titulo = Red_Hat_Display({ subsets: ["latin"], variable: "--fuente-titulo" });
const texto = Red_Hat_Text({ subsets: ["latin"], variable: "--fuente-texto" });

export const dynamic = "force-dynamic";
export const viewport: Viewport = { themeColor: "#1e1a3c" };
export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: { default: "Floreros, cilindros y peceras de vidrio por caja | Vidriera Mexicana MG", template: "%s | Vidriera Mexicana MG" },
  description: "Floreros, cilindros, peceras, copas y vidrio artesanal por caja desde Guadalupe, Nuevo León. Arma tu pedido en línea y recibe tu cotización con flete.",
  robots: INDEXAR ? undefined : { index: false, follow: false },
  openGraph: { type: "website", locale: "es_MX", siteName: "Vidriera Mexicana MG", images: ["/marca/pasteles-flores.webp"] },
};

export default function Raiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${titulo.variable} ${texto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
