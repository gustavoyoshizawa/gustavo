import type { Metadata } from "next";
import { Poppins, Crimson_Text, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gustavo Yoshizawa | AI & Data Engineer",
  description:
    "Portfólio profissional de Gustavo Yoshizawa — Engenheiro de Dados, Cloud AWS e Inteligência Artificial.",
  keywords: [
    "Gustavo Yoshizawa",
    "Data Engineer",
    "Engenharia de Dados",
    "AWS Certified AI Practitioner",
    "Cloud",
    "Python",
    "SQL",
    "ETL",
    "Medallion Architecture",
  ],
  authors: [{ name: "Gustavo Yoshizawa" }],
  icons: {
    icon: "/assets/img/logos/logo-rosa.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${crimsonText.variable} ${poppins.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('portfolio_theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans bg-[#0d0d0d] text-[#ffffff] dark:bg-[#0d0d0d] dark:text-[#ffffff] selection:bg-[#c94b70]/20 selection:text-[#8c223f] dark:selection:text-[#d65d82]">
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
