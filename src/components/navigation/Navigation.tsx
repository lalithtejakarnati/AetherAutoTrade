"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Truck, Globe } from "lucide-react";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/import-export", label: "Import & Export" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isMounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 h-20" aria-label="Main navigation">
        <nav className="h-full" aria-label="Primary">
          <div className="container-aether h-full flex items-center justify-between" />
        </nav>
      </header>
    );
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-obsidian/95 backdrop-blur-md border-b border-border-dark"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <nav className="h-20" aria-label="Primary navigation">
        <div className="container-aether h-full flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-champagne font-display text-2xl font-medium tracking-tight"
            aria-label="Aether Auto Trade — Home"
          >
            <span className="text-3xl font-bold tracking-wider">AETHER</span>
            <span className="text-muted-grey text-sm font-body font-normal hidden sm:block">
              AUTO TRADE
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="link-underline text-text-on-dark-muted hover:text-champagne text-sm font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Button variant="secondary" size="sm" asChild>
              <Link href="/contact#enquiry">Request a Quote</Link>
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="h-6 w-6" aria-hidden="true" />
              <span className="sr-only">Open menu</span>
            </Button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-sm"
          aria-hidden="true"
        />
      )}

      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed top-20 right-0 left-0 z-50 bg-obsidian border-b border-border-dark animate-slide-down"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="container-aether py-8 space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-text-on-dark text-lg font-medium link-underline hover:text-champagne"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border-dark flex flex-col gap-3">
              <Button variant="secondary" size="md" asChild className="w-full">
                <Link href="/contact#enquiry" onClick={() => setIsMobileMenuOpen(false)}>
                  Request a Quote
                </Link>
              </Button>
              <div className="flex items-center gap-4 text-text-on-dark-muted text-sm">
                <span className="flex items-center gap-2">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  Worldwide
                </span>
                <span className="flex items-center gap-2">
                  <Truck className="h-4 w-4" aria-hidden="true" />
                  Door-to-door
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}