import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

const routes = [
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/vehicles", name: "Vehicles" },
  { path: "/contact", name: "Contact" },
  { path: "/import-export", name: "Import/Export" },
];

for (const route of routes) {
  test.describe(`Accessibility: ${route.name} (${route.path})`, () => {
    test("has no WCAG 2.1 AA violations", async ({ page }) => {
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });

    test("has no best practice violations", async ({ page }) => {
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["best-practice"])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });
  });
}