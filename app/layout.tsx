import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { GoogleTagManager } from "./components/GoogleTagManager";
import { ComportamentosGlobais } from "./components/Chegada";
import { PainelRevisao } from "./components/PainelRevisao";
import { NOME, SITE_URL } from "./lib/contact";
import { REVISAO } from "./lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Títulos: mesma família dos sites da Lagos.
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const titulo = `${NOME} | Máquina de vidro e mecânica no Rebouças, Curitiba`;
const descricao =
  "Conserto de máquina de vidro elétrico, revisão, freios, suspensão e troca de óleo no Rebouças, Curitiba. 27 anos no mesmo endereço. Chegue sem agendar ou peça o orçamento pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: titulo,
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: NOME,
    url: "/",
    title: `${NOME} · Vidro e mecânica no mesmo lugar`,
    description: "27 anos no Rebouças, Curitiba. Máquina de vidro, revisão, freios e suspensão. Chegue sem agendar.",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  // Versão de revisão (links de preview) fora do Google.
  robots: REVISAO ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${inter.variable} ${interTight.variable} antialiased`}>
      <body className="min-h-full overflow-x-hidden bg-background font-sans text-foreground selection:bg-amarelo/40">
        <GoogleTagManager />
        <ComportamentosGlobais />
        <PainelRevisao />
        {children}
      </body>
    </html>
  );
}
