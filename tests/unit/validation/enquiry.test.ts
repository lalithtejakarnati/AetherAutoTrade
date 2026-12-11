import { describe, it, expect } from "vitest";
import { enquirySchema, enquiryResponseSchema } from "@/lib/validation/enquiry";

describe("Enquiry Validation Schema", () => {
  const validEnquiry = {
    name: "John Doe",
    email: "john@example.com",
    phone: "+44 20 7123 4567",
    country: "GB",
    enquiryType: "import" as const,
    vehicleDetails: "2023 Porsche 911 GT3",
    message: "I am interested in importing this vehicle to the UK.",
  };

  describe("Valid inputs", () => {
    it("accepts a complete valid enquiry", () => {
      const result = enquirySchema.safeParse(validEnquiry);
      expect(result.success).toBe(true);
    });

    it("accepts enquiry without optional phone", () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- omission idiom: drop `phone` from the copy
      const { phone: _phone, ...enquiry } = validEnquiry;
      const result = enquirySchema.safeParse(enquiry);
      expect(result.success).toBe(true);
    });

    it("accepts enquiry with empty phone", () => {
      const enquiry = { ...validEnquiry, phone: "" };
      const result = enquirySchema.safeParse(enquiry);
      expect(result.success).toBe(true);
    });

    it("accepts enquiry without optional vehicleDetails", () => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- omission idiom: drop `vehicleDetails` from the copy
      const { vehicleDetails: _vehicleDetails, ...enquiry } = validEnquiry;
      const result = enquirySchema.safeParse(enquiry);
      expect(result.success).toBe(true);
    });

    it("accepts all three enquiry types", () => {
      for (const type of ["import", "export", "general"] as const) {
        const result = enquirySchema.safeParse({ ...validEnquiry, enquiryType: type });
        expect(result.success).toBe(true);
      }
    });

    it("accepts 2-letter country code", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, country: "US" });
      expect(result.success).toBe(true);
    });

    it("accepts 3-letter country code", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, country: "GBR" });
      expect(result.success).toBe(true);
    });
  });

  describe("Name validation", () => {
    it("rejects name shorter than 2 characters", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, name: "J" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("at least 2 characters");
      }
    });

    it("rejects name longer than 100 characters", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, name: "A".repeat(101) });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("100 characters");
      }
    });

    it("rejects name with invalid characters", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, name: "John123" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("invalid characters");
      }
    });

    it("accepts name with hyphens and apostrophes", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, name: "O'Connor-Smith" });
      expect(result.success).toBe(true);
    });

    it("accepts name with spaces", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, name: "John Robert Doe" });
      expect(result.success).toBe(true);
    });
  });

  describe("Email validation", () => {
    it("rejects invalid email format", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, email: "not-an-email" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("Invalid email");
      }
    });

    it("rejects email longer than 254 characters", () => {
      const longEmail = "a".repeat(244) + "@example.com";
      const result = enquirySchema.safeParse({ ...validEnquiry, email: longEmail });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("254 characters");
      }
    });

    it("accepts valid email formats", () => {
      for (const email of ["test@example.com", "user.name@domain.co.uk", "user+tag@example.org"]) {
        const result = enquirySchema.safeParse({ ...validEnquiry, email });
        expect(result.success).toBe(true);
      }
    });
  });

  describe("Phone validation", () => {
    it("rejects phone number too short", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, phone: "123" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("phone number");
      }
    });

    it("rejects phone longer than 30 characters", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, phone: "+".repeat(31) });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("30 characters");
      }
    });

    it("accepts various valid phone formats", () => {
      const validPhones = [
        "+44 20 7123 4567",
        "+1 555 123 4567",
        "020 7123 4567",
        "(+44) 20 7123 4567",
        "+44-20-7123-4567",
      ];
      for (const phone of validPhones) {
        const result = enquirySchema.safeParse({ ...validEnquiry, phone });
        expect(result.success).toBe(true);
      }
    });

    it("accepts empty phone", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, phone: "" });
      expect(result.success).toBe(true);
    });
  });

  describe("Country validation", () => {
    it("rejects empty country", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, country: "" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("required");
      }
    });

    it("rejects country code shorter than 2 chars", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, country: "G" });
      expect(result.success).toBe(false);
    });

    it("rejects country code longer than 3 chars", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, country: "GBRA" });
      expect(result.success).toBe(false);
    });
  });

  describe("Message validation", () => {
    it("rejects message shorter than 10 characters", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, message: "Short" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("at least 10 characters");
      }
    });

    it("rejects message longer than 5000 characters", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, message: "A".repeat(5001) });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("5000 characters");
      }
    });
  });

  describe("Vehicle details validation", () => {
    it("rejects vehicle details longer than 2000 characters", () => {
      const result = enquirySchema.safeParse({ ...validEnquiry, vehicleDetails: "A".repeat(2001) });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain("2000 characters");
      }
    });
  });

  describe("Response schema", () => {
    it("validates successful response", () => {
      const response = {
        success: true,
        data: {
          reference: "AETHER-MXA0T2N2-VQ9K",
          submittedAt: "2026-12-05T06:17:25.409Z",
        },
      };
      const result = enquiryResponseSchema.safeParse(response);
      expect(result.success).toBe(true);
    });

    it("validates error response", () => {
      const response = {
        success: false,
        error: "Validation failed: name is required",
      };
      const result = enquiryResponseSchema.safeParse(response);
      expect(result.success).toBe(true);
    });

    it("accepts response without data when success is false", () => {
      const response = {
        success: false,
      };
      const result = enquiryResponseSchema.safeParse(response);
      expect(result.success).toBe(true);
    });
  });
});