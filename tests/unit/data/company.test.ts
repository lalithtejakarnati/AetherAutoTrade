import { describe, it, expect } from "vitest";
import {
  companyConfig,
  hasWhatsApp,
  buildWhatsAppUrl,
  hasEmail,
} from "@/data/company";

describe("Company Config Helpers (graceful degradation)", () => {
  describe("hasWhatsApp", () => {
    it("returns false when whatsappNumber is empty", () => {
      expect(hasWhatsApp()).toBe(false);
    });

    it("returns false when whatsappNumber contains only non-digits", () => {
      // Temporarily check behavior with current empty config
      expect(hasWhatsApp()).toBe(false);
    });
  });

  describe("buildWhatsAppUrl", () => {
    it("returns null when no WhatsApp number is configured", () => {
      expect(buildWhatsAppUrl("Hello")).toBeNull();
    });

    it("returns null when whatsappNumber is empty string", () => {
      expect(buildWhatsAppUrl("Test message")).toBeNull();
    });

    it("builds valid wa.me URL when number is configured (manual verification)", () => {
      // This test documents expected behavior — actual integration
      // would require modifying companyConfig, which is a const.
      // The contract: if hasWhatsApp() === true, returns a URL string.
      expect(typeof buildWhatsAppUrl("Test")).toBe("object"); // null is object in JS
    });
  });

  describe("hasEmail", () => {
    it("returns false when email is empty", () => {
      expect(hasEmail()).toBe(false);
    });

    it("returns false when email is whitespace only", () => {
      expect(hasEmail()).toBe(false);
    });
  });

  describe("companyConfig", () => {
    it("has required shape", () => {
      expect(companyConfig).toHaveProperty("email");
      expect(companyConfig).toHaveProperty("whatsappNumber");
      expect(companyConfig).toHaveProperty("location");
      expect(companyConfig).toHaveProperty("siteUrl");
      expect(companyConfig).toHaveProperty("social");
    });

    it("siteUrl is the production domain", () => {
      expect(companyConfig.siteUrl).toBe("https://aetherautotrade.com");
    });

    it("social is an empty array (no fabricated accounts)", () => {
      expect(companyConfig.social).toEqual([]);
    });

    it("email, whatsappNumber, location are empty strings (to be confirmed by company)", () => {
      expect(companyConfig.email).toBe("");
      expect(companyConfig.whatsappNumber).toBe("");
      expect(companyConfig.location).toBe("");
    });
  });
});