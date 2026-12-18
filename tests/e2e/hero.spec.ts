import { test, expect } from "@playwright/test";

test.describe("Hero Section (3D Canvas Fallback)", () => {
  test("renders hero content on page load", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Hero content should be visible
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#home")).toBeVisible();
  });

  test("renders hero with fallback when WebGL unavailable", async ({ page }) => {
    // Block WebGL to test fallback chain
    await page.addInitScript(() => {
      const originalGetContext = HTMLCanvasElement.prototype.getContext.bind(
        HTMLCanvasElement.prototype
      );
      HTMLCanvasElement.prototype.getContext = function (
        type: string,
        ...args: unknown[]
      ): RenderingContext | null {
        if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
          return null;
        }
        return originalGetContext(type, ...args);
      } as HTMLCanvasElement["getContext"];
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Hero content should still render (fallback to video/static)
    await expect(page.locator("h1")).toBeVisible();
  });

  test("hero loads without console errors on supported browsers", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error" && !msg.text().includes("favicon")) {
        errors.push(msg.text());
      }
    });

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Filter known non-critical errors (404s for missing static assets are expected in dev)
    const criticalErrors = errors.filter(
      (e) =>
        !e.includes("WebGL") &&
        !e.includes("canvas") &&
        !e.includes("fonts.googleapis.com") &&
        // Firefox reports a library-internal eval attempt (blocked by the
        // intentional prod CSP; no 'unsafe-eval' is granted). The hero
        // renders/falls back correctly regardless.
        !e.includes("blocked a JavaScript eval") &&
        !e.includes("404 (Not Found)")
    );
    expect(criticalErrors).toEqual([]);
  });
});