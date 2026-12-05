import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { Navigation } from "@/components/navigation/Navigation";
import {
  BrandIntro,
  VehicleCategories,
  FeaturedVehicles,
  ImportExportPanels,
  ProcessTimeline,
  WhyAether,
  FinalCTA,
  Footer,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Aether Auto Trade — Global Automotive Import & Export",
  description:
    "Premium international vehicle trading. Luxury, sports, SUVs, electric & commercial vehicles sourced worldwide. Door-to-door delivery. Full compliance management. White-glove service.",
  keywords: [
    "vehicle import",
    "vehicle export",
    "luxury car import",
    "global car trading",
    "automotive compliance",
    "international vehicle shipping",
    "car sourcing",
  ],
  authors: [{ name: "Aether Auto Trade" }],
  creator: "Aether Auto Trade",
  publisher: "Aether Auto Trade",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://aetherautotrade.com",
    siteName: "Aether Auto Trade",
    title: "Aether Auto Trade — Drive Beyond Borders",
    description:
      "Premium international vehicle trading. Luxury, sports, SUVs, electric & commercial vehicles sourced worldwide. Door-to-door delivery. Full compliance management.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aether Auto Trade — Global Automotive Import & Export",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aether Auto Trade — Drive Beyond Borders",
    description:
      "Premium international vehicle trading. Luxury, sports, SUVs, electric & commercial vehicles sourced worldwide.",
    images: ["/og-image.jpg"],
    creator: "@aetherautotrade",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-obsidian focus:text-champagne"
      >
        Skip to main content
      </a>

      <Navigation />

      <main id="main-content" className="min-h-screen">
        <Hero />

        <BrandIntro />
        <VehicleCategories />
        <FeaturedVehicles />
        <ImportExportPanels />
        <ProcessTimeline />
        <WhyAether />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}