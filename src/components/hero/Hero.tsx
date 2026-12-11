"use client";

import { useRef, useSyncExternalStore } from "react";

const EMPTY_SUBSCRIBE = () => () => {};
import Image from "next/image";
import { publicAsset } from "@/lib/public-asset";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * Cinematic photographic hero (Porsche 911 GT3 RS demonstration photograph
 * — see public/images/vehicles/CREDITS.json). No 3D vehicle layer: the
 * photograph is the LCP candidate on every device.
 *
 * Motion is deliberately photographic: a slow settle-in scale, gentle
 * scroll parallax and a few pixels of pointer drift (fine pointers only),
 * all disabled under prefers-reduced-motion.
 */
export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  // Parallax styles are applied only after mount: SSR renders no style, so
  // reduced-motion clients hydrate identically (no style mismatch).
  const hasMounted = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll parallax: the photograph drifts slower than the page.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  // Pointer drift: a few pixels opposite the cursor (desktop-fine pointers).
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.6 });

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * -14);
    pointerY.set(ny * -8);
  };

  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden min-h-svh bg-[#0b0c0e]"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* Real automotive photograph with restrained parallax layers */}
      <motion.div
        className="absolute inset-0"
        aria-hidden="true"
        style={!hasMounted || prefersReducedMotion ? undefined : { y: scrollY }}
      >
        <motion.div
          className="absolute inset-0"
          style={!hasMounted || prefersReducedMotion ? undefined : { x: springX, y: springY }}
        >
          <div className="hero-photo-enter absolute inset-0">
            <Image
              src={publicAsset("/images/hero/hero-car.jpg")}
              alt=""
              fill
              priority
              sizes="100vw"
              className="scale-[1.12] object-cover object-center lg:object-right"
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </motion.div>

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
              Aether Auto Trade — International Vehicle Trade
            </p>
          </div>

          <h1
            id="hero-title"
            className="mt-6 font-display text-[clamp(3.4rem,13vw,9rem)] font-medium uppercase leading-[0.92] tracking-tight text-[#F7F2E9]"
          >
            <span className="hero-line">
              <span className="hero-line-inner" style={{ animationDelay: "150ms" }}>
                Drive
              </span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner" style={{ animationDelay: "260ms" }}>
                Beyond
              </span>
            </span>
            <span className="hero-line">
              <span
                className="hero-line-inner text-[#C6A15B]"
                style={{ animationDelay: "370ms" }}
              >
                Borders.
              </span>
            </span>
          </h1>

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
