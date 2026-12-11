/**
 * Aether Auto Trade — Company Configuration
 *
 * DEMONSTRATION DETAILS (client preview, at the client's request):
 * the defaults below are fictional demonstration contact details so the
 * site reads as a complete business — enquiries@aetherautotrade.com,
 * a +44 20 7946 number from Ofcom's reserved fictional range, and a
 * Mayfair, London location. They are labelled as demonstration details
 * in the UI. Real values supplied via environment variables always win:
 *   - COMPANY_EMAIL            e.g. "enquiries@aetherautotrade.com"
 *   - COMPANY_WHATSAPP_NUMBER  digits/+ international format
 *   - COMPANY_LOCATION         display address string
 * `social` stays empty: no profiles are claimed.
 */

import type { CompanyConfig } from "@/types";

export const companyConfig: CompanyConfig = {
  email: process.env.COMPANY_EMAIL || "enquiries@aetherautotrade.com",
  whatsappNumber: process.env.COMPANY_WHATSAPP_NUMBER || "+44 20 7946 0958",
  location:
    process.env.COMPANY_LOCATION || "Berkeley Square, Mayfair, London, United Kingdom",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://aetherautotrade.com",
  social: [],
};

/** Demonstration opening hours shown in contact blocks and the footer. */
export const companyHours = "Monday–Saturday · 9:00–18:00 GMT";

/** True when a WhatsApp enquiry link can be built. */
export function hasWhatsApp(): boolean {
  return companyConfig.whatsappNumber.replace(/\D/g, "").length > 0;
}

/**
 * Builds a wa.me link with a pre-filled message.
 * Returns `null` when no business number has been configured —
 * callers must not render a WhatsApp button in that case.
 */
export function buildWhatsAppUrl(message: string): string | null {
  if (!hasWhatsApp()) return null;
  const number = companyConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** True when a real business email has been configured. */
export function hasEmail(): boolean {
  return companyConfig.email.trim().length > 0;
}
