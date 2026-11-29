import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionRuntime from "@/components/MotionRuntime";
import JsonLd from "@/components/JsonLd";
import { company, whatsappLink } from "@/data/demo";
import { businessLd, OG_IMAGE } from "@/lib/seo";
import "@/styles/globals.css";

// Performance: fontes auto-hospedadas pelo next/font com font-display: swap.
const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });
const grotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-grotesk", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: "Ar-condicionado e Refrigeração em Salvador | Aurora Frio", template: "%s" },
  description: "Instalação e manutenção de ar-condicionado, freezers e câmaras frias em Salvador. Técnicos certificados e garantia escrita.",
  applicationName: company.name,
  openGraph: { locale: "pt_BR", siteName: company.name, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg` },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0A1A24", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${grotesk.variable}`}>
      <head>
        {/* Acessibilidade: a classe "js" só existe com JavaScript; sem ele, nada fica escondido. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={businessLd()} />
      </head>
      <body>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <MotionRuntime />
        <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.1 19.7L3 29l6.5-1.8A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.2-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5l-.6-.3Z"/></svg>
        </a>
      </body>
    </html>
  );
}
