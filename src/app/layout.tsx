import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display-alt",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Aether Auto Trade — Drive Beyond Borders",
    template: "%s | Aether Auto Trade",
  },
  description:
    "International automobile import and export specialists. From everyday essentials to extraordinary automobiles, we connect buyers and sellers with vehicles across international markets.",
  keywords: [
    "automobile import",
    "automobile export",
    "vehicle trading",
    "international car shipping",
    "car import export",
    "luxury car import",
    "classic car export",
    "electric vehicle trading",
  ],
  authors: [{ name: "Aether Auto Trade" }],
  creator: "Aether Auto Trade",
  publisher: "Aether Auto Trade",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://aetherautotrade.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aetherautotrade.com",
    siteName: "Aether Auto Trade",
    title: "Aether Auto Trade — Drive Beyond Borders",
    description:
      "International automobile import and export specialists. Connect with vehicles worldwide.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Aether Auto Trade — International Vehicle Trading",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aether Auto Trade — Drive Beyond Borders",
    description:
      "International automobile import and export specialists.",
    images: ["/og-image.jpg"],
    creator: "@aetherautotrade",
  },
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#101113",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}