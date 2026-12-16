import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { InlineScript } from "@/components/inline-script";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "The Journey", template: "%s · The Journey" },
  description: "Plataforma de estudos do grupo para o concurso Banestes 2027 — TI Desenvolvimento.",
};

// Escolhas salvas nos botões, aplicadas antes da primeira pintura. Sem escolha: tema do sistema e módulos em cards.
const PREFS_SCRIPT = `(function(){var t,v;try{t=localStorage.getItem("theme");v=localStorage.getItem("view")}catch(e){}if(v==="list")document.documentElement.dataset.view=v;document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)})()`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#141414" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <InlineScript html={PREFS_SCRIPT} />
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
