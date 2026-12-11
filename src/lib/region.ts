/**
 * Region data for the country/currency switchers.
 *
 * Prices in the catalogue are stored as GBP display strings (e.g. "£225,000").
 * Switching currency converts from GBP using the indicative demo rates below
 * (rounded, for illustration only — not live FX). Switching country sets the
 * visitor's region: it presets the suggested currency, the enquiry form's
 * destination country and phone country code, and is remembered on this device.
 */

export interface RegionCountry {
  /** ISO 3166-1 alpha-2 code (or "OTH" for Other). */
  code: string;
  label: string;
  /** Suggested currency for this country. */
  currency: string;
  /** International dialling code (e.g. "+44"); "" for Other. */
  dialCode: string;
}

export const COUNTRIES: RegionCountry[] = [
  { code: "GB", label: "United Kingdom", currency: "GBP", dialCode: "+44" },
  { code: "IE", label: "Ireland", currency: "EUR", dialCode: "+353" },
  { code: "DE", label: "Germany", currency: "EUR", dialCode: "+49" },
  { code: "FR", label: "France", currency: "EUR", dialCode: "+33" },
  { code: "IT", label: "Italy", currency: "EUR", dialCode: "+39" },
  { code: "ES", label: "Spain", currency: "EUR", dialCode: "+34" },
  { code: "PT", label: "Portugal", currency: "EUR", dialCode: "+351" },
  { code: "NL", label: "Netherlands", currency: "EUR", dialCode: "+31" },
  { code: "BE", label: "Belgium", currency: "EUR", dialCode: "+32" },
  { code: "AT", label: "Austria", currency: "EUR", dialCode: "+43" },
  { code: "CH", label: "Switzerland", currency: "CHF", dialCode: "+41" },
  { code: "SE", label: "Sweden", currency: "SEK", dialCode: "+46" },
  { code: "NO", label: "Norway", currency: "NOK", dialCode: "+47" },
  { code: "DK", label: "Denmark", currency: "DKK", dialCode: "+45" },
  { code: "PL", label: "Poland", currency: "EUR", dialCode: "+48" },
  { code: "GR", label: "Greece", currency: "EUR", dialCode: "+30" },
  { code: "US", label: "United States", currency: "USD", dialCode: "+1" },
  { code: "CA", label: "Canada", currency: "CAD", dialCode: "+1" },
  { code: "MX", label: "Mexico", currency: "USD", dialCode: "+52" },
  { code: "BR", label: "Brazil", currency: "USD", dialCode: "+55" },
  { code: "AR", label: "Argentina", currency: "USD", dialCode: "+54" },
  { code: "CL", label: "Chile", currency: "USD", dialCode: "+56" },
  { code: "CO", label: "Colombia", currency: "USD", dialCode: "+57" },
  { code: "AE", label: "United Arab Emirates", currency: "AED", dialCode: "+971" },
  { code: "SA", label: "Saudi Arabia", currency: "SAR", dialCode: "+966" },
  { code: "QA", label: "Qatar", currency: "QAR", dialCode: "+974" },
  { code: "KW", label: "Kuwait", currency: "USD", dialCode: "+965" },
  { code: "IL", label: "Israel", currency: "USD", dialCode: "+972" },
  { code: "TR", label: "Türkiye", currency: "EUR", dialCode: "+90" },
  { code: "EG", label: "Egypt", currency: "USD", dialCode: "+20" },
  { code: "MA", label: "Morocco", currency: "EUR", dialCode: "+212" },
  { code: "ZA", label: "South Africa", currency: "ZAR", dialCode: "+27" },
  { code: "KE", label: "Kenya", currency: "USD", dialCode: "+254" },
  { code: "NG", label: "Nigeria", currency: "USD", dialCode: "+234" },
  { code: "GH", label: "Ghana", currency: "USD", dialCode: "+233" },
  { code: "IN", label: "India", currency: "INR", dialCode: "+91" },
  { code: "PK", label: "Pakistan", currency: "INR", dialCode: "+92" },
  { code: "BD", label: "Bangladesh", currency: "INR", dialCode: "+880" },
  { code: "CN", label: "China", currency: "CNY", dialCode: "+86" },
  { code: "HK", label: "Hong Kong", currency: "USD", dialCode: "+852" },
  { code: "JP", label: "Japan", currency: "JPY", dialCode: "+81" },
  { code: "KR", label: "South Korea", currency: "USD", dialCode: "+82" },
  { code: "SG", label: "Singapore", currency: "SGD", dialCode: "+65" },
  { code: "MY", label: "Malaysia", currency: "SGD", dialCode: "+60" },
  { code: "TH", label: "Thailand", currency: "USD", dialCode: "+66" },
  { code: "VN", label: "Vietnam", currency: "USD", dialCode: "+84" },
  { code: "ID", label: "Indonesia", currency: "USD", dialCode: "+62" },
  { code: "PH", label: "Philippines", currency: "USD", dialCode: "+63" },
  { code: "AU", label: "Australia", currency: "AUD", dialCode: "+61" },
  { code: "NZ", label: "New Zealand", currency: "AUD", dialCode: "+64" },
  { code: "OTH", label: "Other", currency: "GBP", dialCode: "" },
];

export interface RegionCurrency {
  code: string;
  label: string;
  /** Indicative demo rate: units of this currency per 1 GBP. */
  rateFromGbp: number;
}

export const CURRENCIES: RegionCurrency[] = [
  { code: "GBP", label: "British Pound", rateFromGbp: 1 },
  { code: "USD", label: "US Dollar", rateFromGbp: 1.27 },
  { code: "EUR", label: "Euro", rateFromGbp: 1.17 },
  { code: "AED", label: "UAE Dirham", rateFromGbp: 4.66 },
  { code: "SAR", label: "Saudi Riyal", rateFromGbp: 4.76 },
  { code: "QAR", label: "Qatari Riyal", rateFromGbp: 4.62 },
  { code: "INR", label: "Indian Rupee", rateFromGbp: 106 },
  { code: "JPY", label: "Japanese Yen", rateFromGbp: 198 },
  { code: "AUD", label: "Australian Dollar", rateFromGbp: 1.95 },
  { code: "CAD", label: "Canadian Dollar", rateFromGbp: 1.74 },
  { code: "SGD", label: "Singapore Dollar", rateFromGbp: 1.72 },
  { code: "ZAR", label: "South African Rand", rateFromGbp: 23.2 },
  { code: "CNY", label: "Chinese Yuan", rateFromGbp: 9.2 },
  { code: "CHF", label: "Swiss Franc", rateFromGbp: 1.12 },
  { code: "SEK", label: "Swedish Krona", rateFromGbp: 13.4 },
  { code: "NOK", label: "Norwegian Krone", rateFromGbp: 13.8 },
  { code: "DKK", label: "Danish Krone", rateFromGbp: 8.7 },
];

export function getCountry(code: string): RegionCountry {
  return COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
}

/** International dialling code for a country ("+44" for GB; "" if none). */
export function getDialCode(code: string): string {
  return COUNTRIES.find((c) => c.code === code)?.dialCode ?? "";
}

export function getCurrency(code: string): RegionCurrency {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

/**
 * Convert a stored GBP price string (e.g. "£225,000") into the selected
 * currency. Non-numeric prices (e.g. "POA") pass through unchanged.
 */
export function formatPrice(price: string, currencyCode: string): string {
  const match = /£([\d,]+)/.exec(price);
  if (!match) return price;
  const gbp = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(gbp)) return price;
  const currency = getCurrency(currencyCode);
  const converted = Math.round((gbp * currency.rateFromGbp) / 10) * 10;
  try {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: currency.code,
      maximumFractionDigits: 0,
    }).format(converted);
  } catch {
    return `${currency.code} ${converted.toLocaleString("en-GB")}`;
  }
}
