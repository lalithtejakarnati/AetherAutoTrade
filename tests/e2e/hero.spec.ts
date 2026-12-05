import { test, expect } from "@playwright/test";

test.describe("Hero Section (3D Canvas Fallback)", () => {
  test("renders hero with fallback when WebGL unavailable", async ({ page }) => {
    // Block WebGL to test fallback
    await page.route("**/*", (route) => route.continue());
    await page.addInitScript(() => {
      const getParameter = WebGLRenderingContext.prototype.getParameter;
      WebGLRenderingContext.prototype.getParameter = function (p: number) {
        if (p === 37445) return "Blocked for testing";
        return getParameter.call(this, p);
      };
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

    // Hero should still render content even without WebGL
    await expect(page.locator("main")).toBeVisible();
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

    // Filter known non-critical errors
    const criticalErrors = errors.filter(
      (e) =>
        !e.includes("WebGL") &&
        !e.includes("canvas") &&
        !e.includes("fonts.googleapis.com")
    );
    expect(criticalErrors).toEqual([]);
  });
});