import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bilhete-aereo.cristian-tunico80.chatgpt.site"),
  title: "Bilhete Aéreo | Passagens e oportunidades para viajar",
  description: "Cotação personalizada de passagens aéreas, oportunidades com milhas e atendimento humano para viagens nacionais e internacionais.",
  keywords: ["passagens aéreas promocionais", "agência de viagens", "cotação de passagem aérea", "passagem com milhas", "passagens internacionais", "agência de viagens São Paulo"],
  openGraph: { title: "Bilhete Aéreo", description: "Seu próximo destino começa com uma boa oportunidade.", type: "website", locale: "pt_BR" },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: "Bilhete Aéreo",
            url: "https://bilhete-aereo.cristian-tunico80.chatgpt.site",
            telephone: "+55 11 94275-2064",
            sameAs: ["https://www.instagram.com/bilheteaereo/"],
            areaServed: "Brasil",
            description: "Passagens aéreas, oportunidades com milhas e atendimento personalizado para viagens nacionais e internacionais."
          }) }}
        />
      </body>
    </html>
  );
}
