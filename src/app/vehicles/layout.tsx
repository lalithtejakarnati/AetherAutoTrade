import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vehicles",
  description:
    "Browse our curated inventory of luxury, sports, SUV, electric, and commercial vehicles available for international import and export.",
  keywords: [
    "vehicles for import",
    "luxury cars export",
    "sports cars import",
    "electric vehicles trading",
    "commercial vehicles export",
    "SUV import export",
  ],
  authors: [{ name: "Aether Auto Trade" }],
  openGraph: {
    title: "Vehicle Inventory — Aether Auto Trade",
    description:
      "Curated inventory of vehicles for international trade. Luxury, sports, SUV, electric & commercial.",
    type: "website",
  },
};

export default function VehiclesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}