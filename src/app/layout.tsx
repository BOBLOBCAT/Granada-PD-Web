import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./emergency.css";
import "./cinematic.css";
import "./scroll-motion.css";
import "./text-fit.css";
import "./art-direction.css";
import { PortalMotion } from "@/components/ui/PortalMotion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/ui/SkipLink";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GRANADA PD — Web Oficial",
    template: "%s | GRANADA PD",
  },
  description:
    "Portal de GRANADA PD. Experiencia de roleplay de emergencias en Roblox ambientada en Granada.",
  keywords: ["granada pd", "roleplay de emergencias", "granada", "roleplay", "roblox"],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  openGraph: {
    title: "GRANADA PD",
    description: "Plataforma oficial del proyecto GRANADA PD.",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary",
    title: "GRANADA PD",
    description: "Plataforma oficial del proyecto GRANADA PD.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-[#0E0E0E] text-[#F5F5F5]">
        <SkipLink />
        <PortalMotion />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
