import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PreviewBadge from "@/components/PreviewBadge";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Explorekey Holidays | Curated Holiday Experiences",
  description: "Discover memorable holidays across Munnar, Kodaikanal, and Kerala with Explorekey Holidays. Direct WhatsApp planning & custom quotes."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-cream text-charcoal font-sans antialiased selection:bg-gold selection:text-forest">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <PreviewBadge />
      </body>
    </html>
  );
}