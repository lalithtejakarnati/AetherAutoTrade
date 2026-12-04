/**
 * Aether Auto Trade — Company Configuration
 *
 * Owned by the integration owner (primary session).
 *
 * NOTHING here may be invented. Every field is empty until the company
 * supplies the real value. The UI must degrade gracefully:
 *   - empty `email`     → contact blocks show a "to be confirmed" state
 *   - empty `whatsappNumber` → the WhatsApp CTA is not rendered at all
 *   - empty `social`    → social links are not rendered at all
 *
 * To configure: replace the empty strings with real values, or wire them to
 * environment variables via `process.env` in a server module.
 */

import type { CompanyConfig } from "@/types";

export const companyConfig: CompanyConfig = {
  email: "",
  whatsappNumber: "",
  location: "",
  siteUrl: "https://aetherautotrade.com",
  social: [],
};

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
