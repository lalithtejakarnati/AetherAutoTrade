"use client";

import { useEffect } from "react";

/**
 * Site-wide GSAP scroll animation layer.
 * - [data-reveal]: fade/rise on enter (once)
 * - [data-parallax]: gentle scrubbed drift for overscaled images
 * - #process-progress: champagne line that fills as the process steps pass
 * Content is fully visible without JS (fromTo sets initial states only
 * when GSAP loads) and the whole layer is skipped under reduced motion.
 */
export function ScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      // Mobile URL-bar show/hide resizes the viewport during scroll;
      // ignoring those resizes prevents trigger jumps mid-scroll.
      ScrollTrigger.config({ ignoreMobileResize: true });

      // Positions shift as images/fonts settle — recalc once fully loaded
      // and once webfonts swap in (font metrics move headings).
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 56 },
            {
              opacity: 1,
              y: 0,
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        // Staggered child reveals for grouped rows/grids.
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          gsap.fromTo(
            group.children,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                // Catch-up smoothing: the drift trails the scrollbar
                // briefly instead of locking 1:1, which reads far smoother.
                scrub: 0.6,
              },
            },
          );
        });

        const line = document.getElementById("process-progress");
        const steps = document.getElementById("process-steps");
        if (line && steps) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: steps,
                start: "top 72%",
                end: "bottom 58%",
                scrub: 0.6,
              },
            },
          );
        }
      });

      cleanup = () => {
        window.removeEventListener("load", onLoad);
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
