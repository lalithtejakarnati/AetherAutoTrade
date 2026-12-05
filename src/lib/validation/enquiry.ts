import { z } from "zod";

export const enquirySchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name contains invalid characters"),
  email: z
    .string()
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
    .min(2, "Country is required")
    .max(3, "Invalid country code"),
  enquiryType: z.enum(["import", "export", "general"]),
  vehicleDetails: z
    .string()
    .max(2000, "Vehicle details must not exceed 2000 characters")
    .optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must not exceed 5000 characters"),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const enquiryResponseSchema = z.object({
  success: z.boolean(),
  data: z
    .object({
      reference: z.string(),
      submittedAt: z.string().datetime(),
    })
    .optional(),
  error: z.string().optional(),
});

export type EnquiryResponse = z.infer<typeof enquiryResponseSchema>;