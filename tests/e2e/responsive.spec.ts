import { test, expect } from "@playwright/test";

const viewports = [
  { name: "Mobile", width: 375, height: 667 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Desktop", width: 1024, height: 768 },
  { name: "Wide", width: 1440, height: 900 },
];

const routes = [
  { path: "/", name: "Home" },
  { path: "/about", name: "About" },
  { path: "/vehicles", name: "Vehicles" },
  { path: "/contact", name: "Contact" },
  { path: "/import-export", name: "Import/Export" },
];

for (const viewport of viewports) {
  for (const route of routes) {
    test.describe(`${route.name} @ ${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      test.use({ viewport: { width: viewport.width, height: viewport.height } });

      test("no horizontal overflow", async ({ page }) => {
        await page.goto(route.path);
        await page.waitForLoadState("networkidle");

        const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
        expect(bodyWidth).toBeLessThanOrEqual(viewport.width + 1); // +1 for rounding
      });

      test("main content is visible and not clipped", async ({ page }) => {
        await page.goto(route.path);
        await page.waitForLoadState("networkidle");

        const main = page.locator("main");
        await expect(main).toBeVisible();

        const mainBox = await main.boundingBox();
        expect(mainBox).not.toBeNull();
        if (mainBox) {
          expect(mainBox.width).toBeGreaterThan(0);
          expect(mainBox.height).toBeGreaterThan(0);
        }
      });

      test("navigation is accessible", async ({ page }) => {
        await page.goto(route.path);
        await page.waitForLoadState("networkidle");

        const nav = page.locator("nav[aria-label='Main navigation']");
        await expect(nav).toBeVisible();
      });
    });
  }
}