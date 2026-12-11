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
        "performance",
        "suv",
        "sedan",
        "sports",
        "everyday",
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

    it("every vehicle has required fields and no fabricated listing data", () => {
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
        expect(v.image).toBeTruthy();
        expect(v.imageAlt).toBeTruthy();
        expect(v.images).toBeInstanceOf(Array);
        expect(v.highlights).toBeInstanceOf(Array);
        expect(v.description).toBeTruthy();
        // Honesty contract: demonstration entries carry no fabricated
        // price, mileage, location or availability.
        expect(v).not.toHaveProperty("price");
        expect(v).not.toHaveProperty("mileage");
        expect(v).not.toHaveProperty("location");
        expect(v).not.toHaveProperty("status");
      }
    });
  });

  describe("allVehicles", () => {
    it("contains the 12 demonstration vehicles", () => {
      expect(allVehicles).toHaveLength(12);
    });

    it("every vehicle carries isDemo: true", () => {
      for (const v of allVehicles) {
        expect(v.isDemo).toBe(true);
      }
    });

    it("covers all 6 categories", () => {
      const categories = [...new Set(allVehicles.map((v) => v.category))];
      expect(categories.sort()).toEqual([
        "everyday",
        "luxury",
        "performance",
        "sedan",
        "sports",
        "suv",
      ]);
    });

    it("contains the brief's demonstration models", () => {
      const names = allVehicles.map((v) => `${v.manufacturer} ${v.model}`);
      expect(names).toContain("Porsche 911 GT3 RS");
      expect(names).toContain("Mercedes-Benz S-Class");
      expect(names).toContain("BMW M4 Competition");
      expect(names).toContain("Land Rover Range Rover Autobiography");
      expect(names).toContain("Toyota Land Cruiser");
      expect(names.some((n) => n.startsWith("Lamborghini Huracán"))).toBe(true);
      expect(names).toContain("Audi RS 7 Sportback");
      expect(names).toContain("Mercedes-Benz G-Class");
      expect(names).toContain("Toyota Camry");
      expect(names).toContain("Porsche Cayenne");
      expect(names).toContain("BMW X7");
      expect(names.some((n) => n.startsWith("Ford Mustang"))).toBe(true);
    });
  });

  describe("getVehiclesByCategory", () => {
    it("returns all vehicles when category is 'all'", () => {
      const result = getVehiclesByCategory("all" as VehicleCategorySlug | "all");
      expect(result).toHaveLength(12);
      expect(result).not.toBe(allVehicles); // returns new array (immutability)
    });

    it("filters by luxury category", () => {
      const result = getVehiclesByCategory("luxury");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("range-rover-autobiography");
    });

    it("filters by performance category", () => {
      const result = getVehiclesByCategory("performance");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("bmw-m4-competition");
    });

    it("filters by sports category", () => {
      const result = getVehiclesByCategory("sports");
      expect(result).toHaveLength(3);
      expect(result[0].id).toBe("porsche-911-gt3-rs");
    });

    it("filters by suv category", () => {
      const result = getVehiclesByCategory("suv");
      expect(result).toHaveLength(4);
      expect(result[0].id).toBe("toyota-land-cruiser");
    });

    it("filters by sedan category", () => {
      const result = getVehiclesByCategory("sedan");
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe("mercedes-benz-s-class");
    });

    it("filters by everyday category", () => {
      const result = getVehiclesByCategory("everyday");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("toyota-camry");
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
      const vehicle = getVehicleById("porsche-911-gt3-rs");
      expect(vehicle).toBeDefined();
      expect(vehicle?.manufacturer).toBe("Porsche");
      expect(vehicle?.model).toBe("911 GT3 RS");
    });

    it("returns undefined for unknown ID", () => {
      expect(getVehicleById("non-existent-id")).toBeUndefined();
    });

    it("returns undefined for empty string", () => {
      expect(getVehicleById("")).toBeUndefined();
    });
  });
});
