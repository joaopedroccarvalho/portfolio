import type { Metadata, Viewport } from "next";
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jpedrodev.vercel.app"),
  title: {
    default: "João Pedro Campos Carvalho | Analista de Dados & Desenvolvedor",
    template: "%s | João Pedro Campos Carvalho",
  },
  description:
    "Portfólio de João Pedro — Analista de Dados e Desenvolvedor Full Stack. Projetos com Python, SQL, Machine Learning, Power BI, React e .NET.",
  keywords: [
    "Analista de Dados",
    "Desenvolvedor Full Stack",
    "Python",
    "SQL",
    "Power BI",
    "Machine Learning",
    "React",
    ".NET",
    "Portfólio",
    "João Pedro Campos Carvalho",
  ],
  authors: [{ name: "João Pedro Campos Carvalho dos Santos" }],
  creator: "João Pedro Campos Carvalho dos Santos",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://jpedrodev.vercel.app",
    title: "João Pedro Campos Carvalho | Analista de Dados & Desenvolvedor",
    description:
      "Transformo dados em decisões e código em soluções. Projetos com Python, SQL, Machine Learning, Power BI, React e .NET.",
    siteName: "João Pedro — Portfólio",
  },
  twitter: {
    card: "summary_large_image",
    title: "João Pedro Campos Carvalho | Analista de Dados & Desenvolvedor",
    description:
      "Transformo dados em decisões e código em soluções. Projetos com Python, SQL, ML, Power BI, React e .NET.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
