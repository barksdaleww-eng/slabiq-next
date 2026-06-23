import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "SlabIQ — AI-Powered Sports Card Intelligence",
    template: "%s | SlabIQ",
  },
  description:
    "SlabIQ combines real-time eBay data, breaking sports news, and Claude AI to give you the sharpest card intelligence in the hobby. Know what your cards are worth before the market does.",
  keywords: ["sports cards", "PSA", "graded cards", "card investing", "Prizm", "AI predictions"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://slabiq.vercel.app",
    siteName: "SlabIQ",
    title: "SlabIQ — AI-Powered Sports Card Intelligence",
    description: "Know what your cards are worth before the market does.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SlabIQ — AI-Powered Sports Card Intelligence",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-navy-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
