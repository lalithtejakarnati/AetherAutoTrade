import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";
import Link from "next/link";

/**
 * Brand introduction — editorial split layout (server component).
 * Content is visible with or without JavaScript: no client reveal wrapper,
 * no initial-hidden states. Entrance motion is the GSAP scroll reveal
 * ([data-reveal] via ScrollAnimations), skipped under reduced motion.
 */
const INTRO_POINTS = [
  {
    number: "01",
    title: "International sourcing",
    text: "Buying a car in another market — or selling yours into one — means paperwork, standards and transport that differ at every border. We work through that with you.",
  },
  {
    number: "02",
    title: "Compliance, handled step by step",
    text: "Type approval, emissions and registration requirements vary by destination. We identify what your market needs before anything ships, not after it arrives.",
  },
  {
    number: "03",
    title: "One point of contact",
    text: "A named specialist from first enquiry to handover, so questions about a vehicle, its documents or its journey always reach the person handling it.",
  },
] as const;

export function BrandIntro() {
  return (
    <section className="section section-ivory" aria-labelledby="brand-intro-heading">
      <div className="container-aether">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: label, headline, supporting copy, link */}
          <div className="lg:col-span-6">
            <div data-reveal>
              <span className="block h-px w-16 bg-[#C6A15B]" aria-hidden="true" />
              <p className="mt-5 font-body text-xs font-medium uppercase tracking-[0.35em] text-[#7c5a28]">
                Global vehicle import &amp; export
              </p>
            </div>

            <h2
              id="brand-intro-heading"
              data-reveal
              className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight text-obsidian md:text-5xl lg:text-6xl"
              style={{ animationDelay: "100ms" }}
            >
              Where buying a car
              <br />
              <span className="text-[#7c5a28]">crosses borders</span>
              <br />
              without the guesswork
            </h2>

            <p
              data-reveal
              className="mt-7 max-w-xl font-body text-lg leading-relaxed text-on-light-muted"
              style={{ animationDelay: "200ms" }}
            >
              Aether Auto Trade connects buyers and sellers with vehicles across
              international markets — from everyday essentials to extraordinary
              automobiles — and manages the sourcing, paperwork and shipping
              in between.
            </p>

            <p className="mt-7" data-reveal>
              <Link
                href="#services"
                className="group inline-flex items-center gap-2 font-body text-sm font-medium uppercase tracking-[0.2em] text-obsidian"
              >
                How import &amp; export works
                <span
                  className="inline-block transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
                <span className="sr-only">— go to the import and export page</span>
              </Link>
            </p>
          </div>

          {/* Right: offset framed image with a numbered caption */}
          <div className="lg:col-span-6 lg:pt-16">
            <figure className="relative" data-reveal>
              <span
                className="absolute -right-3 -top-3 hidden h-full w-full border border-[#C6A15B]/50 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1e2023]">
                <Image
                  src={publicAsset("/images/vehicles/porsche-911-gt3-rs-2023.jpg")}
                  alt="Photograph of a Porsche 911 GT3 RS sports coupe"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="scale-[1.15] object-cover"
                  data-parallax
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 font-body text-xs uppercase tracking-[0.25em] text-on-light-muted">
                <span>01 — Sourced internationally</span>
                <span className="hidden sm:inline">Inspected before it travels</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Numbered points as ruled editorial rows — deliberately not cards */}
        <ol className="mt-20 border-t border-obsidian/10 lg:mt-24" data-reveal-group>
          {INTRO_POINTS.map((point) => (
            <li
              key={point.number}
              className="grid gap-3 border-b border-obsidian/10 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-display text-lg text-[#7c5a28] sm:col-span-1" aria-hidden="true">
                {point.number}
              </span>
              <h3 className="font-display text-xl font-medium text-obsidian sm:col-span-4 md:text-2xl">
                {point.title}
              </h3>
              <p className="max-w-2xl font-body leading-relaxed text-on-light-muted sm:col-span-7">
                {point.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
