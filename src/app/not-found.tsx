import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found — Aether Auto Trade",
  description:
    "This page does not exist. Browse the demonstration vehicle collection or return to the Aether Auto Trade homepage.",
};

export default function NotFound() {
  return (
    <section className="section section-ivory flex min-h-[70vh] items-center justify-center pt-32">
      <div className="container-aether text-center">
        <p className="eyebrow">404 — Page not found</p>
        <h1 className="font-display mt-4 text-4xl font-medium text-obsidian md:text-5xl">
          This route does not exist
        </h1>
        <p className="mx-auto mt-4 max-w-md font-body text-graphite/80">
          The page you are looking for is not part of this demonstration
          website. Browse the demonstration vehicles or return to the
          homepage to continue exploring.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/#vehicles" className="btn btn-primary inline-flex">
            Browse demonstration vehicles
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <Link href="/" className="btn btn-secondary inline-flex">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            Return to homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
