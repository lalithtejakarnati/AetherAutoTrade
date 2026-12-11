import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import { NONCE_REQUEST_HEADER } from "@/lib/security/csp";
import { Navigation } from "@/components/navigation/Navigation";
import { Footer } from "@/components/sections/Footer";
import { RegionProvider } from "@/lib/region-context";
import { MotionConfig } from "motion/react";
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

// Per-request CSP nonce (read via headers() below) cannot be satisfied
// by a prerendered static shell; allow blocking/dynamic rendering.
export const instant = false;

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Per-request CSP nonce, set on request headers by proxy.
  // Passing it to <html> makes Next.js stamp matching nonces on its
  // inline scripts/styles for this request. Reading headers() opts
  // routes into dynamic rendering, which static prerendering cannot
  // satisfy for per-request nonces.
  // GitHub Pages static export has no per-request headers (and no proxy
  // stamping nonces) — skip headers() there so the page can prerender.
  const nonce =
    process.env.GITHUB_PAGES_DEPLOY === "true"
      ? undefined
      : ((await headers()).get(NONCE_REQUEST_HEADER) ?? undefined);
  return (
    <html
      lang="en"
      nonce={nonce}
      className={`${cormorant.variable} ${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Refresh always returns to Home (top): cancelling scroll
            restoration + stripping the hash must happen before the browser
            restores position, so this runs as a blocking head script.
            Nonce-stamped to satisfy the per-request CSP. Deep-link first
            loads (navigation type "navigate") are untouched. */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html:
              "try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'){if('scrollRestoration' in history)history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);window.scrollTo({top:0,left:0,behavior:'instant'});addEventListener('pageshow',function(){window.scrollTo({top:0,left:0,behavior:'instant'});});}}catch(e){}",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Skip link lives here (server-rendered, always present) rather than
            in Navigation, so it exists before hydration and on the SSR shell. */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <RegionProvider>
            <Navigation />
            <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
            <Footer />
          </RegionProvider>
        </MotionConfig>
      </body>
    </html>
  );
}