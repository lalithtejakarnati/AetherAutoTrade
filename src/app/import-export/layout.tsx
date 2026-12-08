import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Import & Export Services",
  description:
    "Aether Auto Trade's comprehensive import and export services. Door-to-door delivery, full compliance management, and white-glove service for vehicles worldwide.",
  keywords: [
    "vehicle import services",
    "vehicle export services",
    "international car shipping",
    "automotive compliance",
    "door-to-door vehicle delivery",
    "customs clearance vehicles",
  ],
  authors: [{ name: "Aether Auto Trade" }],
  openGraph: {
    title: "Import & Export Services — Aether Auto Trade",
    description:
      "Comprehensive vehicle import and export services. Compliance, logistics, door-to-door delivery.",
    type: "website",
  },
};

export default function ImportExportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}