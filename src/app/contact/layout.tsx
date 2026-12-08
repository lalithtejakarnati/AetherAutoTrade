import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Aether Auto Trade for vehicle import and export enquiries. Our specialists respond promptly with personalised plans and transparent pricing.",
  keywords: [
    "contact Aether Auto Trade",
    "vehicle import enquiry",
    "vehicle export enquiry",
    "automotive trading contact",
    "international car shipping quote",
  ],
  authors: [{ name: "Aether Auto Trade" }],
  openGraph: {
    title: "Contact Aether Auto Trade — Get a Quote",
    description:
      "International vehicle import and export enquiries. Personalised plans, transparent pricing.",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}