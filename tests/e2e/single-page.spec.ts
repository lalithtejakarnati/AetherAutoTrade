import { test, expect } from "@playwright/test";


// The single page hydrates lazily in WebKit: fills typed before React
// attaches land in the DOM but not in controlled state, so submit would
// validate empty fields. Probe real React state (search input -> aria-live
// count) and wait until it responds before interacting.
async function waitForHydration(page: import("@playwright/test").Page) {
  await page.waitForFunction(
    () => {
      const input = document.querySelector<HTMLInputElement>("#vehicle-search");
      if (!input) return false;
      const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      )?.set;
      setter?.call(input, "zzzz-no-match");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      return document.body.innerText.includes("Showing 0 of 12");
    },
    undefined,
    { timeout: 45000 },
  );
  await page.fill("#vehicle-search", "");
}

test.describe("Single-page experience", () => {
  test.setTimeout(120000);
  test("all anchor sections exist on /", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    for (const id of ["home", "vehicles", "services", "process", "about", "contact"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test("nav anchor activates the visible section", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await waitForHydration(page);

    await page.getByRole("link", { name: "Vehicles", exact: true }).first().click();
    await expect(page).toHaveURL(/#vehicles$/);

    const vehiclesLink = page
      .locator("nav[aria-label='Main navigation'] a[href='#vehicles']")
      .first();
    await expect
      .poll(() => vehiclesLink.getAttribute("aria-current"), { timeout: 15000 })
      .toBe("location");
  });

  test("vehicle details open as an overlay, not a page navigation", async ({ page }) => {
    await page.goto("/#vehicles");
    await page.waitForLoadState("networkidle");
    await waitForHydration(page);

    await page.getByRole("button", { name: /View details/ }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: /Porsche 911 GT3 RS/ })).toBeVisible();
    await expect(page).toHaveURL(/#vehicles$/);

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  });

  test("refresh returns to Home at the top, whatever section was showing", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await waitForHydration(page);

    // View a non-home section the way a user does: via the nav anchor.
    await page
      .locator("nav[aria-label='Main navigation'] a[href='#vehicles']")
      .first()
      .click();
    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 15000 })
      .toBeGreaterThan(400);
    await expect(page).toHaveURL(/#vehicles$/);

    await page.reload();
    await page.waitForLoadState("networkidle");

    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 15000 })
      .toBe(0);
    expect(page.url()).not.toContain("#");

    // The logo (and footer) also link to #home; the nav pill anchor is the
    // only #home link carrying the relative positioning class.
    const homeLink = page.locator(
      "nav[aria-label='Main navigation'] a[href='#home'].relative",
    );
    await expect
      .poll(() => homeLink.getAttribute("aria-current"), { timeout: 15000 })
      .toBe("location");
  });

  test("retired routes redirect (308) to their anchors", async ({ request }) => {
    const cases: [string, string][] = [
      ["/about", "#about"],
      ["/vehicles", "#vehicles"],
      ["/vehicles/porsche-911-gt3-rs", "#vehicles"],
      ["/import-export", "#services"],
      ["/contact", "#contact"],
    ];
    for (const [path, fragment] of cases) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(308);
      expect(response.headers()["location"], path).toContain(fragment);
    }
  });
});
