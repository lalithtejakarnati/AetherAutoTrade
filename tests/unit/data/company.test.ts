import { describe, it, expect, vi, beforeEach } from "vitest";

describe("Company Config Helpers (graceful degradation)", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
    // Clear any cached modules
    delete process.env.COMPANY_EMAIL;
    delete process.env.COMPANY_WHATSAPP_NUMBER;
    delete process.env.COMPANY_LOCATION;
    delete process.env.NEXT_PUBLIC_SITE_URL;
  });

  describe("hasWhatsApp", () => {
    it("returns true with the demonstration default when no env is configured", async () => {
      const { hasWhatsApp } = await import("@/data/company");
      expect(hasWhatsApp()).toBe(true);
    });

    it("returns false when whatsappNumber contains only non-digits", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "abc-def";
      const { hasWhatsApp } = await import("@/data/company");
      expect(hasWhatsApp()).toBe(false);
    });

    it("returns true when whatsappNumber has digits", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "+15551234567";
      const { hasWhatsApp } = await import("@/data/company");
      expect(hasWhatsApp()).toBe(true);
    });

    it("returns true when whatsappNumber has only digits", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "5551234567";
      const { hasWhatsApp } = await import("@/data/company");
      expect(hasWhatsApp()).toBe(true);
    });
  });

  describe("buildWhatsAppUrl", () => {
    it("returns null when whatsappNumber has no digits", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "abc-def";
      const { buildWhatsAppUrl } = await import("@/data/company");
      expect(buildWhatsAppUrl("Hello")).toBeNull();
    });

    it("returns null when whatsappNumber is non-numeric text", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "call me";
      const { buildWhatsAppUrl } = await import("@/data/company");
      expect(buildWhatsAppUrl("Test message")).toBeNull();
    });

    it("builds valid wa.me URL with configured number", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "+15551234567";
      const { buildWhatsAppUrl } = await import("@/data/company");
      const url = buildWhatsAppUrl("Hello world");
      expect(url).toBe("https://wa.me/15551234567?text=Hello%20world");
    });

    it("builds valid wa.me URL with number without plus", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "5551234567";
      const { buildWhatsAppUrl } = await import("@/data/company");
      const url = buildWhatsAppUrl("Test message");
      expect(url).toBe("https://wa.me/5551234567?text=Test%20message");
    });

    it("encodes special characters in message", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "5551234567";
      const { buildWhatsAppUrl } = await import("@/data/company");
      const url = buildWhatsAppUrl("Hello & goodbye!");
      // encodeURIComponent encodes space as %20, & as %26, but NOT !
      expect(url).toContain("Hello%20%26%20goodbye!");
    });
  });

  describe("hasEmail", () => {
    it("returns true with the demonstration default email", async () => {
      const { hasEmail } = await import("@/data/company");
      expect(hasEmail()).toBe(true);
    });

    it("returns false when email is whitespace only", async () => {
      process.env.COMPANY_EMAIL = "   ";
      const { hasEmail } = await import("@/data/company");
      expect(hasEmail()).toBe(false);
    });

    it("returns true when email is configured", async () => {
      process.env.COMPANY_EMAIL = "test@example.com";
      const { hasEmail } = await import("@/data/company");
      expect(hasEmail()).toBe(true);
    });
  });

  describe("companyConfig", () => {
    it("has required shape", async () => {
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig).toHaveProperty("email");
      expect(companyConfig).toHaveProperty("whatsappNumber");
      expect(companyConfig).toHaveProperty("location");
      expect(companyConfig).toHaveProperty("siteUrl");
      expect(companyConfig).toHaveProperty("social");
    });

    it("siteUrl defaults to production domain", async () => {
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig.siteUrl).toBe("https://aetherautotrade.com");
    });

    it("siteUrl uses NEXT_PUBLIC_SITE_URL when set", async () => {
      process.env.NEXT_PUBLIC_SITE_URL = "https://custom.example.com";
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig.siteUrl).toBe("https://custom.example.com");
    });

    it("social is an empty array (no fabricated accounts)", async () => {
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig.social).toEqual([]);
    });

    it("email, whatsappNumber, location default to demonstration details", async () => {
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig.email).toBe("enquiries@aetherautotrade.com");
      expect(companyConfig.whatsappNumber.replace(/\D/g, "")).toBe("442079460958");
      expect(companyConfig.location).toContain("London");
    });

    it("reads email from COMPANY_EMAIL env var", async () => {
      process.env.COMPANY_EMAIL = "contact@company.com";
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig.email).toBe("contact@company.com");
    });

    it("reads whatsappNumber from COMPANY_WHATSAPP_NUMBER env var", async () => {
      process.env.COMPANY_WHATSAPP_NUMBER = "+442071234567";
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig.whatsappNumber).toBe("+442071234567");
    });

    it("reads location from COMPANY_LOCATION env var", async () => {
      process.env.COMPANY_LOCATION = "London, UK";
      const { companyConfig } = await import("@/data/company");
      expect(companyConfig.location).toBe("London, UK");
    });
  });
});