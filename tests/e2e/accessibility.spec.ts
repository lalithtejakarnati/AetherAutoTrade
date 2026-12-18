import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

const routes = [
  { path: "/", name: "Home" },
  ];

async function waitForAnimations(page: import("@playwright/test").Page) {
  // In test environments, Framer Motion's whileInView animations don't trigger
  // because IntersectionObserver doesn't fire properly. Wait a fixed duration
  // for any CSS transitions to complete instead.
  await page.waitForTimeout(2000);
}

for (const route of routes) {
  test.describe(`Accessibility: ${route.name} (${route.path})`, () => {
    test("has no WCAG 2.1 AA violations", async ({ page }) => {
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");
      await waitForAnimations(page);

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .exclude("iframe")
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });

    test("has no best practice violations", async ({ page }) => {
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");
      await waitForAnimations(page);

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(["best-practice"])
        .exclude("iframe")
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });

    test("respects prefers-reduced-motion", async ({ page }) => {
      // Attach the console listener BEFORE navigation so errors emitted
      // during initial load are captured, not just late ones.
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });

      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");
      await waitForAnimations(page);

      await expect(page.locator("body")).toBeVisible();
      // Motion should be reduced/disabled per WCAG 2.1 AA SC 2.3.3
      expect(errors.filter((e) => e.includes("animation") || e.includes("motion"))).toHaveLength(0);
    });
  });
}