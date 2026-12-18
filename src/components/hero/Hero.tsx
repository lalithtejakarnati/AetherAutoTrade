"use client";

import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { fadeUpVariants, staggerFadeUpVariants, scaleInVariants, buttonVariants, lineDrawVariants } from "@/lib/motion";

/**
 * Cinematic photographic hero (Porsche 911 GT3 RS demonstration photograph
 * — see public/images/vehicles/CREDITS.json). No 3D vehicle layer: the
 * photograph is the LCP candidate on every device.
 *
 * Motion: only editorial fade-up for copy. Background image is static.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-svh bg-[#0b0c0e]"
      aria-labelledby="hero-title"
    >
      {/* Real automotive photograph — static, no parallax or pointer drift */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="hero-photo-enter absolute inset-0">
          <Image
            src={publicAsset("/images/hero/hero-new.png")}
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-[1.12] object-cover object-center lg:object-right"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Legibility gradients + cinematic vignette: stronger at the base
          (where the editorial copy sits) and on the left edge behind the
          headline; softened top for the fixed header. */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,12,14,0.96)_0%,rgba(11,12,14,0.55)_38%,rgba(11,12,14,0.18)_68%,rgba(11,12,14,0.42)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(11,12,14,0.9)_0%,rgba(11,12,14,0.45)_42%,rgba(11,12,14,0)_68%)]"
        aria-hidden="true"
      />

      {/* Editorial side label — desktop only, purely decorative */}
      <p
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 rotate-180 font-body text-[11px] uppercase tracking-[0.45em] text-[#F7F2E9]/50 [writing-mode:vertical-rl] lg:block motion-fade-up"
        style={{ animationDelay: "500ms" }}
        aria-hidden="true"
      >
        Import · Export · Sourcing
      </p>

      {/* Content — bottom-anchored editorial block on every viewport.
          On mobile the copy stacks full-width with full-width CTAs; on desktop
          it sits left-of-centre with a constrained measure. */}
      <div className="absolute inset-0 z-10 flex items-end container-aether">
        <div className="w-full max-w-4xl pb-24 pt-40 sm:pb-28 lg:pb-32">
          <div className="motion-fade-up" style={{ animationDelay: "100ms" }}>
            <span className="block h-px w-16 bg-[#C6A15B] sm:w-24" aria-hidden="true" />
            <p className="mt-5 font-body text-[11px] font-medium uppercase tracking-[0.35em] text-[#C6A15B] sm:text-xs">
              Flying Wheels — International Vehicle Trade
            </p>
          </div>

          <p
            className="motion-fade-up mt-7 max-w-xl font-body text-base leading-relaxed text-[#F7F2E9]/80 sm:text-lg lg:text-xl"
            style={{ animationDelay: "300ms" }}
          >
            From everyday essentials to extraordinary automobiles, we connect
            buyers and sellers with vehicles across international markets.
          </p>

          <div
            className="motion-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "400ms" }}
          >
            <Link
              href="#vehicles"
              className="btn btn-primary btn-lg group inline-flex items-center justify-center gap-2"
            >
              Discover vehicles
              <ArrowRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              href="#services"
              className="btn btn-secondary btn-lg group inline-flex items-center justify-center gap-2"
            >
              Explore our services
              <ArrowRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <p
            className="motion-fade-up mt-5 font-body text-sm text-[#F7F2E9]/60"
            style={{ animationDelay: "450ms" }}
          >
            Buying or selling across borders?{" "}
            <Link href="#contact" className="text-[#C6A15B] underline-offset-4 hover:underline">
              Start an enquiry
            </Link>
          </p>
        </div>
      </div>

      {/* Bottom strip: scroll cue + market note. Static (no bounce) and
          removed from the accessibility tree. */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 motion-fade-up"
        style={{ animationDelay: "600ms" }}
        aria-hidden="true"
      >
        <div className="container-aether flex items-center justify-between py-4 font-body text-[11px] uppercase tracking-[0.3em] text-[#F7F2E9]/55">
          <span className="flex items-center gap-3">
            <span className="block h-px w-10 bg-[#C6A15B]/70" />
            Scroll to explore
          </span>
          <span className="hidden sm:block">Buy abroad — sell worldwide</span>
        </div>
      </div>
    </section>
  );
}
