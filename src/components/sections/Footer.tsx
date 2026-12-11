import Link from "next/link";
import { connection } from "next/server";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { companyConfig, companyHours, hasWhatsApp, hasEmail, buildWhatsAppUrl } from "@/data/company";
import { CopyrightYear } from "./CopyrightYear";

/*
 * Server Component (no "use client"): companyConfig reads non-NEXT_PUBLIC_
 * env vars, which are only available server-side — the previous client
 * footer could never render configured contact details. Layout already
 * opts into dynamic rendering (per-request CSP nonce), so env is read
 * per request.
 *
 * Links point only at the five real routes. No offices, certifications,
 * statistics, or dead anchors (#quote / ?type= variants were removed).
 */

const footerLinks = {
  navigate: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Vehicles", href: "#vehicles" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    { label: "Vehicle Sourcing", href: "#services" },
    { label: "Vehicle Export", href: "#services" },
    { label: "Documentation Coordination", href: "#services" },
    { label: "Logistics Coordination", href: "#process" },
    { label: "Get a Quote", href: "#contact" },
  ],
  resources: [
    { label: "Our Process", href: "#process" },
    { label: "Start an Enquiry", href: "#contact" },
    { label: "Request a Quote", href: "#contact" },
    { label: "Contact Us", href: "#contact" },
  ],
};

const linkClass =
  "link-underline font-body text-sm text-text-on-dark-muted transition-colors hover:text-champagne-light";

function FooterColumn({
  heading,
  links,
  label,
}: {
  heading: string;
  links: { label: string; href: string }[];
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <h2 className="eyebrow mb-5 text-warm-ivory">{heading}</h2>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export async function Footer() {
  // The copyright year reads the clock; declare this boundary dynamic so
  // Cache Components prerendering does not flag `new Date()` as unstable.
  // Static (Pages) export cannot declare dynamic boundaries; the year is
  // then baked in at build time, like every other static asset.
  if (process.env.GITHUB_PAGES_DEPLOY !== "true") {
    await connection();
  }
  const whatsappUrl = hasWhatsApp()
    ? buildWhatsAppUrl("Hello, I'd like to enquire about your vehicle import/export services.")
    : null;
  const isStaticExport = process.env.GITHUB_PAGES_DEPLOY === "true";
  const currentYear = isStaticExport ? null : new Date().getFullYear();
  const hasContactDetails = Boolean(
    companyConfig.location || hasEmail() || whatsappUrl
  );

  return (
    <footer className="site-footer section-dark pt-20 pb-10">
      <div className="container-aether">
        <div className="mb-16 grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand column */}
          <div className="md:col-span-2 lg:col-span-2">
            <Link href="#home" className="mb-6 flex items-baseline gap-3">
              <span className="font-display text-[1.7rem] leading-none font-medium tracking-[0.22em] text-warm-ivory">
                AETHER
              </span>
              <span className="eyebrow hidden text-champagne-light sm:block">
                Auto Trade
              </span>
            </Link>
            <p className="mb-3 font-display text-xl text-champagne-light">
              Drive Beyond Borders
            </p>
            <p className="mb-8 max-w-xs font-body text-base leading-relaxed text-text-on-dark-muted">
              International automobile import and export — luxury, sports,
              SUVs, electric and commercial vehicles, coordinated from
              sourcing to delivery.
            </p>

            {hasContactDetails ? (
              <address className="space-y-4 not-italic">
                {companyConfig.location && (
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(companyConfig.location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-text-on-dark-muted transition-colors hover:text-champagne-light"
                  >
                    <MapPin className="h-5 w-5 shrink-0 text-champagne" aria-hidden="true" />
                    <span className="font-body text-sm">{companyConfig.location}</span>
                  </a>
                )}
                {hasEmail() && (
                  <a
                    href={`mailto:${companyConfig.email}`}
                    className="flex items-center gap-3 text-text-on-dark-muted transition-colors hover:text-champagne-light"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-champagne" aria-hidden="true" />
                    <span className="font-body text-sm">{companyConfig.email}</span>
                  </a>
                )}
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-text-on-dark-muted transition-colors hover:text-champagne-light"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-champagne" aria-hidden="true" />
                    <span className="font-body text-sm">WhatsApp Enquiry</span>
                  </a>
                )}
                <p className="flex items-center gap-3 text-text-on-dark-muted">
                  <Clock className="h-5 w-5 shrink-0 text-champagne" aria-hidden="true" />
                  <span className="font-body text-sm">{companyHours}</span>
                </p>
              </address>
            ) : (
              <p className="font-body text-sm text-text-on-dark-muted">
                Contact details to be confirmed — please use the{" "}
                <Link href="#contact" className="link-underline text-champagne-light">
                  enquiry form
                </Link>
                .
              </p>
            )}
          </div>

          <FooterColumn heading="Navigate" links={footerLinks.navigate} label="Footer navigation" />
          <FooterColumn heading="Services" links={footerLinks.services} label="Services" />
          <FooterColumn heading="Resources" links={footerLinks.resources} label="Resources" />

          {companyConfig.social.length > 0 && (
            <div>
              <h2 className="eyebrow mb-5 text-warm-ivory">Connect</h2>
              <ul className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Social links">
                {companyConfig.social.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                      aria-label={social.label}
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-champagne/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-body text-sm text-text-on-dark-muted">
            &copy; {isStaticExport ? <CopyrightYear /> : currentYear} Aether Auto Trade. All rights reserved.
          </p>
          <p className="max-w-md font-body text-sm text-text-on-dark-muted md:text-right">
            Demonstration site for client review — vehicle details and imagery
            are illustrative. Please contact us to confirm availability.
          </p>
        </div>
      </div>
    </footer>
  );
}
