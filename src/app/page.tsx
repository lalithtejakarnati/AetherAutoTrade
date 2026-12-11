import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import {
  BrandIntro,
  VehicleCatalogue,
  ImportExportPanels,
  ProcessTimeline,
  AboutSection,
  GlobalBand,
  EnquirySection,
  MarqueeBand,
  ScrollAnimations,
} from "@/components/sections";

/**
 * The single-page experience. Every user-facing destination lives on
 * this route, in navbar order: #home (Hero), #about (brand intro +
 * about), #vehicles (catalogue + overlay), #services (import/export
 * panels + process timeline), then #contact (enquiry). Old multi-page
 * URLs redirect here (next.config).
 */
export const metadata: Metadata = {
  title: "Aether Auto Trade — Global Automotive Import & Export",
  description:
    "From everyday essentials to extraordinary automobiles, we connect buyers and sellers with vehicles across international markets — sourcing, paperwork, shipping and compliance handled step by step.",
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
      "From everyday essentials to extraordinary automobiles, we connect buyers and sellers with vehicles across international markets.",
    images: [
      {
        url: "/og-image.svg",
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
    images: ["/og-image.svg"],
    creator: "@aetherautotrade",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  other: {
    "preload": "as=image href=/images/hero/hero-car.jpg type=image/jpeg",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBand />

      <BrandIntro />
      <AboutSection />

      <VehicleCatalogue />

      <div id="services">
        <ImportExportPanels />
      </div>

      <div id="process">
        <ProcessTimeline />
      </div>

      <GlobalBand />
      <EnquirySection />
      <ScrollAnimations />
    </>
  );
}
