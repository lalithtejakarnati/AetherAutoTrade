/**
 * Aether Auto Trade — GSAP Utilities
 *
 * Provides ScrollTrigger-based animations and cinematic effects.
 * Only loaded on client-side where GSAP is available.
 * Respects prefers-reduced-motion.
 */

import type { Variants } from "motion/react";

/**
 * Initialize GSAP and ScrollTrigger.
 * Call once in a client-side useEffect.
 */
export function initGSAP(): void {
  if (typeof window === "undefined") return;

  // Dynamic import to avoid SSR issues
  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then((scrollTrigger) => {
      gsap.default.registerPlugin(scrollTrigger.default);

      // Global ScrollTrigger config
      scrollTrigger.default.defaults({
        markers: false,
        toggleActions: "play none none reverse",
      });

      // Reduced motion: disable all ScrollTrigger animations
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) {
        scrollTrigger.default.getAll().forEach((st) => st.kill());
        gsap.default.globalTimeline.timeScale(0);
      }
    });
  });
}

/**
 * Create a fade-up ScrollTrigger animation.
 */
export function createFadeUp(
  element: Element | string,
  options?: {
    delay?: number;
    duration?: number;
    start?: string;
    end?: string;
    scrub?: boolean | number;
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      gsap.default.fromTo(
        element,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: options?.duration ?? 0.8,
          delay: options?.delay ?? 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: options?.start ?? "top 85%",
            end: options?.end ?? "bottom 20%",
            toggleActions: "play none none reverse",
            scrub: options?.scrub ?? false,
          },
        }
      );
    });
  });
}

/**
 * Create a staggered fade-up for multiple elements.
 */
export function createStaggerFadeUp(
  elements: Element[] | string,
  options?: {
    stagger?: number;
    delay?: number;
    duration?: number;
    start?: string;
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      gsap.default.fromTo(
        elements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: options?.duration ?? 0.6,
          stagger: options?.stagger ?? 0.1,
          delay: options?.delay ?? 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: elements,
            start: options?.start ?? "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  });
}

/**
 * Create a horizontal parallax effect.
 */
export function createParallax(
  element: Element | string,
  options?: {
    speed?: number;
    start?: string;
    end?: string;
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      gsap.default.to(element, {
        xPercent: options?.speed ?? -20,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: options?.start ?? "top bottom",
          end: options?.end ?? "bottom top",
          scrub: true,
        },
      });
    });
  });
}

/**
 * Create a pin effect for sticky sections.
 */
export function createPin(
  element: Element | string,
  options?: {
    pinSpacing?: boolean;
    start?: string;
    end?: string;
    onEnter?: () => void;
    onLeave?: () => void;
    onEnterBack?: () => void;
    onLeaveBack?: () => void;
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      gsap.default.to(element, {
        scrollTrigger: {
          trigger: element,
          pin: true,
          pinSpacing: options?.pinSpacing ?? true,
          start: options?.start ?? "top top",
          end: options?.end ?? "+=100%",
          onEnter: options?.onEnter,
          onLeave: options?.onLeave,
          onEnterBack: options?.onEnterBack,
          onLeaveBack: options?.onLeaveBack,
        },
      });
    });
  });
}

/**
 * Create a counter animation triggered by scroll.
 */
export function createCounter(
  element: Element | string,
  target: number,
  options?: {
    duration?: number;
    start?: string;
    decimals?: number;
    prefix?: string;
    suffix?: string;
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      const obj = { value: 0 };
      gsap.default.to(obj, {
        value: target,
        duration: options?.duration ?? 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: options?.start ?? "top 85%",
          toggleActions: "play none none reverse",
          onUpdate: (self) => {
            if (self.isActive) {
              const el = typeof element === "string" ? document.querySelector(element) : element;
              if (el) {
                const val = obj.value.toFixed(options?.decimals ?? 0);
                el.textContent = `${options?.prefix ?? ""}${val}${options?.suffix ?? ""}`;
              }
            }
          },
        },
      });
    });
  });
}

/**
 * Create a line draw animation (for dividers, underlines).
 */
export function createLineDraw(
  element: Element | string,
  options?: {
    duration?: number;
    start?: string;
    delay?: number;
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      gsap.default.fromTo(
        element,
        { width: 0 },
        {
          width: "100%",
          duration: options?.duration ?? 0.8,
          delay: options?.delay ?? 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: options?.start ?? "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  });
}

/**
 * Create a clip-path reveal for images.
 */
export function createClipReveal(
  element: Element | string,
  options?: {
    duration?: number;
    start?: string;
    direction?: "left" | "right" | "top" | "bottom" | "center";
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      const direction = options?.direction ?? "center";
      const clips: Record<string, [string, string]> = {
        left: ["inset(0 100% 0 0)", "inset(0 0 0 0)"],
        right: ["inset(0 0 0 100%)", "inset(0 0 0 0)"],
        top: ["inset(100% 0 0 0)", "inset(0 0 0 0)"],
        bottom: ["inset(0 0 100% 0)", "inset(0 0 0 0)"],
        center: ["inset(0 50% 0 50%)", "inset(0 0 0 0)"],
      };

      const [startClip, endClip] = clips[direction];

      gsap.default.fromTo(
        element,
        { clipPath: startClip },
        {
          clipPath: endClip,
          duration: options?.duration ?? 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: options?.start ?? "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  });
}

/**
 * Create a text reveal by lines/words/chars.
 */
export function createTextReveal(
  elements: Element[] | string,
  options?: {
    type?: "lines" | "words" | "chars";
    stagger?: number;
    duration?: number;
    start?: string;
  }
): void {
  if (typeof window === "undefined") return;

  import("gsap").then((gsap) => {
    import("gsap/ScrollTrigger").then(() => {
      gsap.default.fromTo(
        elements,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: options?.duration ?? 0.5,
          stagger: options?.stagger ?? 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: elements,
            start: options?.start ?? "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  });
}

/**
 * Refresh all ScrollTrigger instances (call after DOM mutations).
 */
export function refreshScrollTrigger(): void {
  if (typeof window === "undefined") return;

  import("gsap/ScrollTrigger").then((scrollTrigger) => {
    scrollTrigger.default.refresh();
  });
}

/**
 * Kill all ScrollTrigger instances (cleanup).
 */
export function killAllScrollTriggers(): void {
  if (typeof window === "undefined") return;

  import("gsap/ScrollTrigger").then((scrollTrigger) => {
    scrollTrigger.default.getAll().forEach((st) => st.kill());
  });
}

/**
 * Check if user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Listen for prefers-reduced-motion changes.
 */
export function onReducedMotionChange(
  callback: (reduced: boolean) => void
): () => void {
  if (typeof window === "undefined") return () => {};

  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const handler = (e: MediaQueryListEvent) => callback(e.matches);
  mediaQuery.addEventListener("change", handler);

  return () => mediaQuery.removeEventListener("change", handler);
}