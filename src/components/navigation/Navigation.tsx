"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const EMPTY_SUBSCRIBE = () => () => {};
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { RegionSwitcher } from "@/components/region/RegionSwitcher";

const navLinks = [
  { href: "#home", id: "home", label: "Home" },
  { href: "#about", id: "about", label: "About" },
  { href: "#vehicles", id: "vehicles", label: "Vehicles" },
  { href: "#services", id: "services", label: "Services" },
  { href: "#contact", id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = navLinks.map((link) => link.id);

/** Non-nav anchors that belong to a nav section (enquiry/faq live inside
 *  the contact section; process sits between services and about). */
const HASH_SECTION_ALIASES: Record<string, string> = {
  enquiry: "contact",
  faq: "contact",
  quote: "contact",
  process: "services",
  "main-content": "home",
};

function sectionIdFromHash(): string {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace("#", "").trim();
  if (!hash) return "home";
  if (SECTION_IDS.includes(hash as (typeof SECTION_IDS)[number])) return hash;
  return HASH_SECTION_ALIASES[hash] ?? "home";
}

export function Navigation() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  // False during SSR/hydration so the server-rendered Home pill never
  // flashes for deep-link landings; true from the first client snapshot.
  const hasMounted = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    () => true,
    () => false,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: the section crossing the upper-middle band of the viewport
  // is active. Root margin keeps exactly one winner in normal scrolling;
  // hash / direct-anchor landings initialise from location.hash.
  useEffect(() => {
    // Refresh returns to Home (top) regardless of the section being viewed:
    // strip any hash and cancel browser scroll restoration for reloads.
    // (layout.tsx registers the same guard pre-paint; this is the backstop.)
    const enforceReloadTop = () => {
      try {
        const navEntry = performance.getEntriesByType(
          "navigation",
        )[0] as PerformanceNavigationTiming | undefined;
        if (navEntry?.type !== "reload") return;
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        if (window.location.hash) {
          history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search,
          );
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        // Deterministic: reload always lands on Home (top), whatever the
        // observer subsequently reports during settlement.
        setActiveSection("home");
      } catch {
        // PerformanceObserver unavailable — native anchor behaviour stands.
      }
    };
    enforceReloadTop();
    // Browsers apply fragment restoration around load/pageshow, which can
    // land after this effect runs — re-enforce once pageshow fires.
    window.addEventListener("pageshow", enforceReloadTop);

    // Deferred one frame so the state update is an async callback.
    const raf = window.requestAnimationFrame(() =>
      setActiveSection(sectionIdFromHash()),
    );

    // During a hash-click smooth scroll the observer would sweep the pill
    // through every section crossed; suppress it until scrolling settles.
    let navigating = false;
    let navTimer: number | undefined;
    const endNavigation = () => {
      navigating = false;
    };
    const onHashChange = () => {
      setActiveSection(sectionIdFromHash());
      navigating = true;
      window.clearTimeout(navTimer);
      navTimer = window.setTimeout(endNavigation, 1400);
    };
    window.addEventListener("scrollend", endNavigation);
    window.addEventListener("hashchange", onHashChange);

    // Sub-sections without their own nav item still light the pill of the
    // nav section they belong to (enquiry/faq sit inside #contact).
    const spyTargets: [string, string][] = [
      ...SECTION_IDS.map((id): [string, string] => [id, id]),
      ["enquiry", "contact"],
      ["faq", "contact"],
      ["quote", "contact"],
      ["process", "services"],
    ];
    const sectionByElementId = new Map(spyTargets);
    const sections = spyTargets
      .map(([id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(navTimer);
        window.removeEventListener("pageshow", enforceReloadTop);
        window.removeEventListener("scrollend", endNavigation);
        window.removeEventListener("hashchange", onHashChange);
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (navigating) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(sectionByElementId.get(entry.target.id) ?? entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    for (const section of sections) observer.observe(section);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(navTimer);
      window.removeEventListener("pageshow", enforceReloadTop);
      window.removeEventListener("scrollend", endNavigation);
      window.removeEventListener("hashchange", onHashChange);
      observer.disconnect();
    };
  }, []);

  // Capped-duration smooth scrolling for in-page anchors: native smooth
  // scroll over this long page takes seconds on far jumps and reads as
  // "not navigating". Same-page anchors animate in ≤950ms; the skip link
  // (#main-content) keeps native behaviour so focus still lands on <main>.
  useEffect(() => {
    let rafId = 0;
    const cancelAnimation = () => window.cancelAnimationFrame(rafId);

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      const id = href.slice(1);
      if (!id || id === "main-content") return;
      if (anchor.pathname !== window.location.pathname) return;
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      setIsMobileMenuOpen(false);

      const HEADER_OFFSET = 93; // 5rem header + 1px border + 12px breathing room
      const targetY = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
      );
      history.pushState(null, "", href);
      window.dispatchEvent(new HashChangeEvent("hashchange"));

      if (prefersReducedMotion) {
        window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
        return;
      }

      const startY = window.scrollY;
      const distance = targetY - startY;
      const duration = Math.min(950, Math.max(350, Math.abs(distance) * 0.45));
      const startTime = performance.now();
      cancelAnimation();
      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        window.scrollTo({
          top: startY + distance * eased,
          behavior: "instant" as ScrollBehavior,
        });
        if (t < 1) rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("wheel", cancelAnimation, { passive: true });
    window.addEventListener("touchstart", cancelAnimation, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", cancelAnimation);
      window.removeEventListener("touchstart", cancelAnimation);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  // lock body scroll while menu open, close on Escape, restore focus
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // Rotating/resizing past the desktop breakpoint hides both the trigger
    // and the panel — close the menu (and release the scroll lock) instead
    // of trapping the page unscrollable with no visible way out.
    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };
    desktopQuery.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onBreakpoint);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
  }, [isMobileMenuOpen]);

  const closeMenu = (restoreFocus = false) => {
    setIsMobileMenuOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  const handlePanelKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      )
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${
        isScrolled ? "shadow-lg shadow-black/25" : ""
      }`}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[linear-gradient(90deg,#a8844c,#ecd3a0,#c6a15b)]"
          style={{ scaleX: scrollProgress }}
        />
      )}
      <nav className="h-20" aria-label="Main navigation">
        <div className="container-aether h-full flex items-center justify-between gap-6">
          <a href="#home" className="flex items-baseline gap-3 shrink-0">
            <span className="font-display text-[1.7rem] leading-none font-medium tracking-[0.22em] text-warm-ivory">
              AETHER
            </span>
            <span className="eyebrow hidden text-champagne-light xl:block">
              Auto Trade
            </span>
          </a>

          <div className="hidden items-center gap-1 xl:flex xl:gap-2">
            {navLinks.map((link) => {
              const active = hasMounted && activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "location" : undefined}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-light xl:px-4 ${
                    active
                      ? "font-semibold text-warm-ivory"
                      : "font-medium text-text-on-dark-muted hover:text-warm-ivory"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-champagne bg-champagne/30 shadow-[0_0_0_1px_rgba(198,161,91,0.35)]"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
            <RegionSwitcher />
            <a
              href="#contact"
              className="btn btn-secondary btn-sm ml-1 shrink-0 whitespace-nowrap"
            >
              Request a Quote
            </a>
          </div>

          <button
            ref={triggerRef}
            type="button"
            className="btn btn-ghost btn-sm -mr-2 text-warm-ivory xl:hidden"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          ref={panelRef}
          id="mobile-menu"
          onKeyDown={handlePanelKeyDown}
          className="animate-slide-down absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-b border-champagne/20 bg-obsidian xl:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="container-aether flex flex-col py-6"
          >
            {navLinks.map((link) => {
              const active = hasMounted && activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "location" : undefined}
                  onClick={() => closeMenu()}
                  className={`flex items-center gap-4 border-b border-white/10 py-4 font-display text-2xl transition-colors last:border-b-0 ${
                    active
                      ? "bg-champagne/10 pl-3 font-semibold text-champagne-light"
                      : "font-medium text-warm-ivory hover:text-champagne-light"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                      active ? "h-9 bg-champagne" : "h-9 bg-transparent"
                    }`}
                  />
                  <span className="flex-1">{link.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-px w-10 shrink-0 bg-champagne"
                    />
                  )}
                </a>
              );
            })}
            <RegionSwitcher variant="mobile" />
            <a
              href="#contact"
              onClick={() => closeMenu()}
              className="btn btn-primary mt-6 w-full"
            >
              Request a Quote
            </a>
            <button
              type="button"
              onClick={() => closeMenu(true)}
              className="btn btn-editorial mt-4 self-center text-sm text-text-on-dark-muted"
            >
              Close menu
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
