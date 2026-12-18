import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name contains invalid characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(254, "Email must not exceed 254 characters"),
  phone: z
    .string()
    .max(30, "Phone number must not exceed 30 characters")
    .optional()
    .refine(
      (val) => !val || val.trim() === "" || /^[\d\s()+.-]{7,}$/.test(val),
      "Invalid phone number format"
    ),
  country: z
    .string()
    .trim()
    .min(2, "Country is required")
    .max(3, "Invalid country code"),
  enquiryType: z.enum(["import", "export", "general", "vehicle", "custom"]),
  vehicleDetails: z
    .string()
    .max(2000, "Vehicle details must not exceed 2000 characters")
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must not exceed 5000 characters"),
  /**
   * Honeypot field. Humans never see or fill this; automated submitters
   * often do. It must stay empty — the route rejects any submission where
   * it is filled and does not record those enquiries.
   */
  website: z.string().max(200, "Invalid submission").optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

/**
 * Values the `enquiries.enquiry_type` column accepts, per the documented
 * schema (PRODUCTION_CREDENTIALS.md):
 *   enquiry_type TEXT NOT NULL CHECK (enquiry_type IN ('import','export','general'))
 */
export type DatabaseEnquiryType = "import" | "export" | "general";

/**
 * Maps a validated enquiry type onto a value the database CHECK constraint
 * accepts.
 *
 * The API accepts the more specific "vehicle" and "custom" types, but the
 * database only stores the three generic categories. Those two types are
 * therefore collapsed to "general" on the database path only; the email,
 * webhook and log adapters keep the original, more descriptive value.
 */
export function normalizeEnquiryTypeForDatabase(
  enquiryType: EnquiryInput["enquiryType"]
): DatabaseEnquiryType {
  switch (enquiryType) {
    case "import":
      return "import";
    case "export":
      return "export";
    default:
      return "general";
  }
}

export const enquiryResponseSchema = z.object({
  success: z.boolean(),
  data: z
    .object({
      reference: z.string(),
      submittedAt: z.string().datetime(),
      /**
       * Names of the delivery adapters that actually succeeded for this
       * submission (e.g. ["LOG"], ["EMAIL", "DATABASE"]). Never includes
       * credentials or configuration values.
       */
      adapters: z.array(z.string()).optional(),
      /**
       * True when the only adapter that succeeded was LOG, i.e. the enquiry
       * was written to the server log for demonstration and was NOT emailed
       * or stored in a database. The UI must use this to show truthful
       * success copy and must never claim delivery in that case.
       */
      recordedOnly: z.boolean().optional(),
    })
    .optional(),
  error: z.string().optional(),
  /** Per-field validation messages, keyed by field name, when present. */
  fieldErrors: z.record(z.string(), z.string()).optional(),
});

export type EnquiryResponse = z.infer<typeof enquiryResponseSchema>;