/**
 * Aether Auto Trade — Shared Domain Types
 *
 * These contracts are the single source of truth for all workstreams.
 * Workstream C owns `Vehicle`/`VehicleCategory` data.
 * Workstream D owns `VehicleEnquiry` form contracts.
 * Workstream B owns hero asset configuration types.
 */

export type VehicleCategorySlug =
  | "luxury"
  | "sports"
  | "suv"
  | "sedan"
  | "electric"
  | "commercial";

export interface VehicleCategory {
  /** URL-safe slug, also used as filter key. */
  slug: VehicleCategorySlug;
  /** Display label. */
  label: string;
  /** Short editorial description used on cards and the Vehicles page. */
  description: string;
  /** Local path to the category image in /public. */
  image: string;
  /** Alt text — must describe the image content, not the category name. */
  imageAlt: string;
  /** Two-to-four word editorial hook. */
  tagline: string;
}

export type FuelType =
  | "Petrol"
  | "Diesel"
  | "Electric"
  | "Hybrid"
  | "Plug-in Hybrid"
  | "LPG/CNG";

export type VehicleStatus = "Available" | "In Transit" | "Reserved";

export interface Vehicle {
  /** Stable unique id, slug-formatted. */
  id: string;
  manufacturer: string;
  model: string;
  year: number;
  category: VehicleCategorySlug;
  fuelType: FuelType;
  /** Transmission description, e.g. "Automatic". */
  transmission: string;
  /** Drive configuration, e.g. "All-Wheel Drive". */
  drivetrain: string;
  /** Engine or motor output description. */
  power: string;
  /** Country of origin — where the vehicle is currently located. */
  origin: string;
  status: VehicleStatus;
  /** Local path to the vehicle image in /public (primary image). */
  image: string;
  /** Additional images for gallery. */
  images: string[];
  imageAlt: string;
  /** Short specification highlights (3–5 items). */
  highlights: string[];
  /** Brief editorial description. */
  description: string;
  /** Price display string (e.g. "£185,000" or "POA"). */
  price: string;
  /** Current location of the vehicle. */
  location: string;
  /** Mileage in kilometers. */
  mileage: number;
  /**
   * Demonstration flag. Every fictional listing must carry `isDemo: true`
   * so the UI can label it honestly. Real inventory sets this to `false`.
   */
  isDemo: boolean;
}

export type TradeRequirement = "import" | "export";

export type EnquiryStatus = "idle" | "submitting" | "success" | "error";

export interface VehicleEnquiry {
  tradeRequirement: TradeRequirement;
  vehicleCategory: VehicleCategorySlug | "";
  manufacturerModel: string;
  originCountry: string;
  destinationCountry: string;
  budget: string;
  budgetCurrency: string;
  name: string;
  email: string;
  phone: string;
  requirements: string;
  consent: boolean;
}

export interface EnquiryFieldErrors {
  [key: string]: string | undefined;
}

export interface EnquirySubmissionResult {
  success: boolean;
  /** Machine-readable status for the caller to branch on. */
  status: "delivered" | "not_configured" | "invalid" | "rate_limited" | "error";
  message: string;
  /** Populated when validation fails. */
  fieldErrors?: EnquiryFieldErrors;
}

export interface CompanyConfig {
  /** Company email. Empty string means "not yet provided". */
  email: string;
  /** Phone / WhatsApp number in international format, digits only. Empty means not provided. */
  whatsappNumber: string;
  /** Business location. Empty string means not provided. */
  location: string;
  /** Public site URL, used for canonical + OG tags. */
  siteUrl: string;
  /** Social profile URLs. Empty array when not provided. */
  social: { label: string; url: string }[];
}