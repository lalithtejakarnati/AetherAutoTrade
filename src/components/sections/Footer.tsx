"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Globe, Truck, Mail, Phone, MapPin, ChevronRight } from "lucide-react";
import { companyConfig, hasWhatsApp, hasEmail, buildWhatsAppUrl } from "@/data/company";

const footerLinks = {
  navigate: [
    { label: "Home", href: "/" },
    { label: "Vehicles", href: "/vehicles" },
    { label: "Import & Export", href: "/import-export" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Vehicle Sourcing", href: "/import-export?type=import" },
    { label: "Vehicle Export", href: "/import-export?type=export" },
    { label: "Compliance & Homologation", href: "/import-export#compliance" },
    { label: "Get a Quote", href: "/import-export#quote" },
  ],
  resources: [
    { label: "FAQ", href: "/contact#faq" },
    { label: "Start an Enquiry", href: "/contact#enquiry" },
    { label: "Request a Quote", href: "/contact#quote" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export function Footer() {
  const whatsappUrl = hasWhatsApp() ? buildWhatsAppUrl("Hello, I'd like to enquire about your vehicle import/export services.") : null;
  const [currentYear, setCurrentYear] = useState<number>(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="section-dark bg-obsidian pt-16 pb-8" role="contentinfo">
      <div className="container-aether">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6" aria-label="Aether Auto Trade — Home">
              <span className="text-3xl font-bold tracking-wider text-champagne">AETHER</span>
              <span className="text-muted-grey text-sm font-body font-normal hidden sm:block">AUTO TRADE</span>
            </Link>
            <p className="font-body text-muted-grey-light text-base leading-relaxed mb-8 max-w-xs">
              Global automotive import & export — luxury, sports, SUVs, electric & commercial vehicles.
              Logistics coordinated. Compliance managed. Service tailored.
            </p>

            {/* Contact info from config */}
            <div className="space-y-4">
              {companyConfig.location && (
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(companyConfig.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-grey-light hover:text-champagne transition-colors"
                >
                  <MapPin className="h-5 w-5 text-champagne flex-shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm">{companyConfig.location}</span>
                </a>
              )}

              {hasEmail() && (
                <a
                  href={`mailto:${companyConfig.email}`}
                  className="flex items-center gap-3 text-muted-grey-light hover:text-champagne transition-colors"
                >
                  <Mail className="h-5 w-5 text-champagne flex-shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm">{companyConfig.email}</span>
                </a>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-grey-light hover:text-champagne transition-colors"
                >
                  <Phone className="h-5 w-5 text-champagne flex-shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm">WhatsApp Enquiry</span>
                </a>
              )}

              {(!companyConfig.location && !hasEmail() && !whatsappUrl) && (
                <p className="font-body text-sm text-muted-grey/50">
                  Contact details to be confirmed.
                </p>
              )}
            </div>
          </div>

          {/* Navigate */}
          <nav aria-label="Main navigation">
            <h3 className="font-display text-lg font-medium text-warm-ivory mb-4">Navigate</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.navigate.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-muted-grey-light hover:text-champagne transition-colors link-underline text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-display text-lg font-medium text-warm-ivory mb-4">Services</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-muted-grey-light hover:text-champagne transition-colors link-underline text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav aria-label="Resources">
            <h3 className="font-display text-lg font-medium text-warm-ivory mb-4">Resources</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-muted-grey-light hover:text-champagne transition-colors link-underline text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          {companyConfig.social.length > 0 && (
            <div>
              <h3 className="font-display text-lg font-medium text-warm-ivory mb-4">Connect</h3>
              <p className="font-body text-sm text-muted-grey-light mb-4">
                Follow our journey and latest arrivals.
              </p>
              <ul className="flex gap-4" role="list" aria-label="Social links">
                {companyConfig.social.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-grey-light hover:text-champagne transition-colors"
                      aria-label={social.label}
                    >
                      <span className="font-body text-sm">{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-champagne/10 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="font-body text-sm text-muted-grey/60">
            &copy; {currentYear} Aether Auto Trade. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 text-sm font-body text-muted-grey/60">
            <Link href="/contact" className="hover:text-champagne transition-colors link-underline">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4 text-muted-grey/60">
            <span className="flex items-center gap-1 font-body text-xs">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              Global Sourcing
            </span>
            <span className="flex items-center gap-1 font-body text-xs">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              Logistics Managed
            </span>
            <span className="flex items-center gap-1 font-body text-xs">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              Compliance Handled
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}