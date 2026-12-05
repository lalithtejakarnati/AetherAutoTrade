import { describe, it, expect } from "vitest";
import type { VehicleCategorySlug } from "@/types";
import {
  vehicleCategories,
  featuredVehicles,
  allVehicles,
  getVehiclesByCategory,
  getVehicleById,
} from "@/data/vehicles";

describe("Vehicle Data Helpers", () => {
  describe("vehicleCategories", () => {
    it("has 6 categories with expected slugs", () => {
      expect(vehicleCategories).toHaveLength(6);
      const slugs = vehicleCategories.map((c) => c.slug);
      expect(slugs).toEqual([
        "luxury",
        "sports",
        "suv",
        "sedan",
        "electric",
        "commercial",
      ]);
    });

    it("each category has required fields", () => {
      for (const cat of vehicleCategories) {
        expect(cat.slug).toBeTruthy();
        expect(cat.label).toBeTruthy();
        expect(cat.description).toBeTruthy();
        expect(cat.image).toBeTruthy();
        expect(cat.imageAlt).toBeTruthy();
        expect(cat.tagline).toBeTruthy();
      }
    });
  });

  describe("featuredVehicles", () => {
    it("has 4 featured vehicles", () => {
      expect(featuredVehicles).toHaveLength(4);
    });

    it("every vehicle carries isDemo: true", () => {
      for (const v of featuredVehicles) {
        expect(v.isDemo).toBe(true);
      }
    });

    it("every vehicle has required fields", () => {
      for (const v of featuredVehicles) {
        expect(v.id).toBeTruthy();
        expect(v.manufacturer).toBeTruthy();
        expect(v.model).toBeTruthy();
        expect(v.year).toBeGreaterThan(1900);
        expect(v.category).toBeTruthy();
        expect(v.fuelType).toBeTruthy();
        expect(v.transmission).toBeTruthy();
        expect(v.drivetrain).toBeTruthy();
        expect(v.power).toBeTruthy();
        expect(v.origin).toBeTruthy();
        expect(v.status).toBeTruthy();
        expect(v.image).toBeTruthy();
        expect(v.imageAlt).toBeTruthy();
        expect(v.images).toBeInstanceOf(Array);
        expect(v.highlights).toBeInstanceOf(Array);
        expect(v.description).toBeTruthy();
        expect(v.price).toBeTruthy();
        expect(v.location).toBeTruthy();
        expect(v.mileage).toBeGreaterThanOrEqual(0);
      }
    });
  });

  describe("allVehicles", () => {
    it("includes all featured vehicles plus 3 more (total 7)", () => {
      expect(allVehicles).toHaveLength(7);
    });

    it("every vehicle carries isDemo: true", () => {
      for (const v of allVehicles) {
        expect(v.isDemo).toBe(true);
      }
    });

    it("covers all 6 categories", () => {
      const categories = [...new Set(allVehicles.map((v) => v.category))];
      expect(categories.sort()).toEqual([
        "commercial",
        "electric",
        "luxury",
        "sedan",
        "sports",
        "suv",
      ]);
    });
  });

  describe("getVehiclesByCategory", () => {
    it("returns all vehicles when category is 'all'", () => {
      const result = getVehiclesByCategory("all" as VehicleCategorySlug | "all");
      expect(result).toHaveLength(7);
      expect(result).not.toBe(allVehicles); // returns new array (immutability)
    });

    it("filters by luxury category", () => {
      const result = getVehiclesByCategory("luxury");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("mercedes-maybach-s680-2024");
    });

    it("filters by sports category", () => {
      const result = getVehiclesByCategory("sports");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("porsche-911-gt3-rs-2023");
    });

    it("filters by suv category", () => {
      const result = getVehiclesByCategory("suv");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("range-rover-sport-svr-2024");
    });

    it("filters by sedan category", () => {
      const result = getVehiclesByCategory("sedan");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("bmw-m5-2024");
    });

    it("filters by electric category", () => {
      const result = getVehiclesByCategory("electric");
      expect(result).toHaveLength(2);
      const ids = result.map((v) => v.id).sort();
      expect(ids).toEqual([
        "audi-e-tron-gt-rs-2024",
        "tesla-model-s-plaid-2024",
      ]);
    });

    it("filters by commercial category", () => {
      const result = getVehiclesByCategory("commercial");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("mercedes-sprinter-2024");
    });

    it("returns empty array for unknown category", () => {
      const result = getVehiclesByCategory("unknown" as VehicleCategorySlug | "all");
      expect(result).toEqual([]);
    });

    it("does not mutate source array", () => {
      const before = [...allVehicles];
      getVehiclesByCategory("all" as VehicleCategorySlug | "all");
      expect(allVehicles).toEqual(before);
    });
  });

  describe("getVehicleById", () => {
    it("returns vehicle for valid ID", () => {
      const vehicle = getVehicleById("porsche-911-gt3-rs-2023");
      expect(vehicle).toBeDefined();
      expect(vehicle?.manufacturer).toBe("Porsche");
      expect(vehicle?.model).toBe("911 GT3 RS (992)");
    });

    it("returns undefined for unknown ID", () => {
      const vehicle = getVehicleById("non-existent-id");
      expect(vehicle).toBeUndefined();
    });

    it("returns undefined for empty string", () => {
      const vehicle = getVehicleById("");
      expect(vehicle).toBeUndefined();
    });
  });
});