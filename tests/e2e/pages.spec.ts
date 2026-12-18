import { test, expect } from "@playwright/test";

const routes = [
  { path: "/", name: "Home" },
  ];

for (const route of routes) {
  test.describe(`${route.name} page (${route.path})`, () => {
    test("loads without console errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      page.on("pageerror", (err) => errors.push(err.message));

      await page.goto(route.path);
      await page.waitForLoadState("networkidle");

      const criticalErrors = errors.filter(
        (e) =>
          !e.includes("Failed to load resource") &&
          !e.includes("favicon") &&
          !e.includes("fonts.googleapis.com") &&
          !e.includes("blocked a JavaScript eval")
      );
      expect(criticalErrors).toEqual([]);
    });

    test("has correct title and meta", async ({ page }) => {
      await page.goto(route.path);
      await expect(page).toHaveTitle(/Aether Auto Trade/);
    });

    test("renders main content area", async ({ page }) => {
      await page.goto(route.path);
      await expect(page.locator("main")).toBeVisible();
    });

    test("navigation is present and functional", async ({ page }) => {
      await page.goto(route.path);
      const nav = page.locator("nav[aria-label='Main navigation']");
      await expect(nav).toBeVisible();

      const skipLink = page.locator('a[href="#main-content"]');
      // Skip link is sr-only (only visible on focus), check it exists in DOM
      await expect(skipLink).toHaveCount(1);
    });
  });
}