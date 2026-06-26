import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NeuralAI — The Intelligence Layer for Modern Teams",
  description:
    "NeuralAI unifies your workflows with cutting-edge AI. Automate the mundane, amplify the meaningful, and ship products your users love — at the speed of thought.",
  keywords: ["AI", "automation", "SaaS", "enterprise", "machine learning", "productivity"],
  authors: [{ name: "NeuralAI" }],
  openGraph: {
    title: "NeuralAI — AI-Powered Automation Platform",
    description: "Ship faster, think deeper, scale smarter with NeuralAI.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#172B36",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans antialiased"
        style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
