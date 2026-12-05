"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { HeroVideo } from "./HeroVideo";
import { Automotive3D } from "./Automotive3D";

const Automotive3DDynamic = dynamic(() => import("./Automotive3D").then((mod) => mod.Automotive3D), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-obsidian" aria-hidden="true" />,
});

interface HeroProps {
  prefersReducedMotion?: boolean;
}

export function Hero({ prefersReducedMotion: initialPrefersReducedMotion = false }: HeroProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(initialPrefersReducedMotion);
  const [showVideo, setShowVideo] = useState(false);
  const [showStatic, setShowStatic] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(true);

  const handleWebGLError = useCallback(() => {
    if (!showVideo && !showStatic) {
      setShowVideo(true);
    }
  }, [showVideo, showStatic]);

  const handleVideoError = useCallback(() => {
    if (!showStatic) {
      setShowStatic(true);
      setShowVideo(false);
    }
  }, [showStatic]);

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      setIsDesktop(width >= 1024);
      setIsTablet(width >= 768 && width < 1024);
      setIsMobile(width < 768);
    };
    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    const heroSection = document.getElementById("hero-section");
    if (heroSection) observer.observe(heroSection);
    return () => observer.disconnect();
  }, []);

  const shouldShow3D = isDesktop && !prefersReducedMotion && !showVideo && !showStatic;
  const shouldShowVideo = (isTablet || isMobile || showVideo) && !prefersReducedMotion && !showStatic;
  const shouldShowStatic = prefersReducedMotion || showStatic;

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 bg-obsidian" aria-hidden="true" />

      {shouldShow3D && (
        <Automotive3DDynamic
          isDesktop={isDesktop}
          prefersReducedMotion={prefersReducedMotion}
          onWebGLError={handleWebGLError}
        />
      )}

      {shouldShowVideo && (
        <HeroVideo
          prefersReducedMotion={prefersReducedMotion}
          onVideoError={handleVideoError}
        />
      )}

      {shouldShowStatic && (
        <div className="absolute inset-0 bg-obsidian" aria-hidden="true">
          <img
            src="/hero-static.jpg"
            alt=""
            className="w-full h-full object-cover opacity-40"
            aria-hidden="true"
          />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/90 to-obsidian" aria-hidden="true" />

      <div className="relative z-10 container-aether px-6 py-32">
        <div className="max-w-5xl mx-auto text-center">
          <h1
            id="hero-title"
            className="font-display text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-champagne mb-6 motion-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            AETHER AUTO TRADE
          </h1>
          <p
            className="font-display text-xl md:text-2xl lg:text-3xl font-light text-warm-ivory mb-10 tracking-wide motion-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            DRIVE BEYOND BORDERS
          </p>
          <p
            className="font-body text-lg md:text-xl text-muted-grey max-w-2xl mx-auto mb-12 motion-fade-up"
            style={{ animationDelay: "300ms" }}
          >
            Global Automotive Import &amp; Export — Luxury, Sports, SUVs, Electric &amp; Commercial Vehicles
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center motion-fade-up"
            style={{ animationDelay: "400ms" }}
          >
            <Button size="lg" asChild>
              <a href="/vehicles">Explore Vehicles</a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href="/contact#enquiry">Request a Quote</a>
            </Button>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-grey text-sm font-body motion-fade-up"
        style={{ animationDelay: "600ms" }}
        aria-hidden="true"
      >
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          Scroll to explore
        </span>
      </div>
    </section>
  );
}