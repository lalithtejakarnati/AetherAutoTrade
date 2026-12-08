import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aether Auto Trade's mission, values, and team. We are international automobile import and export specialists connecting buyers and sellers worldwide.",
  keywords: [
    "about Aether Auto Trade",
    "vehicle import export company",
    "automotive trading specialists",
    "global vehicle trade",
  ],
  authors: [{ name: "Aether Auto Trade" }],
  openGraph: {
    title: "About Aether Auto Trade — Drive Beyond Borders",
    description:
      "International automobile import and export specialists. Our mission, values, and team.",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}