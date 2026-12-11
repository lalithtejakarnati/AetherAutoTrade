import { test, expect, type Page } from "@playwright/test";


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

test.describe("Enquiry Flow", () => {
  test.setTimeout(120000);
  let ipCounter = 0;

  test.beforeEach(async ({ page }) => {
    // Isolate the per-IP rate limiter: every test gets its own bucket so
    // parallel projects cannot provoke order-dependent 429s (shared
    // UA-fallback bucket locally). getClientIp() honours x-forwarded-for.
    ipCounter += 1;
    const octet = ((Date.now() + ipCounter * 37 + Math.floor(Math.random() * 90)) % 250) + 1;
    await page.setExtraHTTPHeaders({ "x-forwarded-for": `203.0.113.${octet}` });
    await page.goto("/#contact");
    await page.waitForLoadState("networkidle");
    await waitForHydration(page);
  });

  async function submitFormAndWait(page: Page, submitButton = 'button:has-text("Submit Enquiry")') {
    // Set up the response promise BEFORE clicking submit
    // Use a more flexible URL matcher to catch the API call
    const responsePromise = page.waitForResponse(
      (resp) => resp.url().includes("/api/enquiry") && resp.request().method() === "POST"
    );
    await page.click(submitButton);
    await responsePromise;
    // Wait for UI to update after response
    await page.waitForLoadState("networkidle");
  }

  test("submits valid import enquiry and shows success", async ({ page }) => {
    await page.fill('input[name="name"]', "John Smith");
    await page.fill('input[name="email"]', "john@example.com");
    await page.fill('input[name="phone"]', "+44 20 7123 4567");
    await page.selectOption('select[name="country"]', "GB");
    await page.click('input[type="radio"][name="enquiryType"][value="import"]');
    await page.fill('textarea[name="vehicleDetails"]', "2023 Porsche 911 GT3");
    await page.fill('textarea[name="message"]', "I am interested in importing this vehicle to the UK.");

    await submitFormAndWait(page);

    await expect(page.locator("text=Enquiry recorded for this demonstration")).toBeVisible({ timeout: 15000 });
    await expect(page.locator("text=has not been emailed")).toBeVisible({ timeout: 15000 });
    await expect(page.locator("text=/AETHER-[A-Z0-9-]+/")).toBeVisible({ timeout: 15000 });
  });

  test("submits valid export enquiry", async ({ page }) => {
    await page.fill('input[name="name"]', "Jane Doe");
    await page.fill('input[name="email"]', "jane@example.com");
    await page.selectOption('select[name="country"]', "US");
    await page.click('input[type="radio"][name="enquiryType"][value="export"]');
    await page.fill('textarea[name="message"]', "We would like to export a vehicle from our inventory.");

    await submitFormAndWait(page);

    await expect(page.locator("text=Enquiry recorded for this demonstration")).toBeVisible({ timeout: 15000 });
    await expect(page.locator("text=has not been emailed")).toBeVisible({ timeout: 15000 });
  });

  test("submits valid general enquiry without phone or vehicleDetails", async ({ page }) => {
    await page.fill('input[name="name"]', "Bob Wilson");
    await page.fill('input[name="email"]', "bob@example.com");
    await page.selectOption('select[name="country"]', "DE");
    await page.click('input[type="radio"][name="enquiryType"][value="general"]');
    await page.fill('textarea[name="message"]', "General question about your services and capabilities.");

    await submitFormAndWait(page);

    await expect(page.locator("text=Enquiry recorded for this demonstration")).toBeVisible({ timeout: 15000 });
    await expect(page.locator("text=has not been emailed")).toBeVisible({ timeout: 15000 });
  });

  test("rejects invalid email format", async ({ page }) => {
    await page.fill('input[name="name"]', "Test User");
    await page.fill('input[name="email"]', "not-an-email");
    await page.selectOption('select[name="country"]', "GB");
    await page.click('input[type="radio"][name="enquiryType"][value="general"]');
    await page.fill('textarea[name="message"]', "This is a test message for validation.");

    // Client-side validation blocks the POST; error appears inline.
    await page.click('button:has-text("Submit enquiry")');

    await expect(page.locator("text=Invalid email address").first()).toBeVisible({ timeout: 10000 });
  });

  test("rejects name too short", async ({ page }) => {
    await page.fill('input[name="name"]', "J");
    await page.fill('input[name="email"]', "test@example.com");
    await page.selectOption('select[name="country"]', "GB");
    await page.click('input[type="radio"][name="enquiryType"][value="general"]');
    await page.fill('textarea[name="message"]', "This is a test message for validation.");

    await page.click('button:has-text("Submit enquiry")');

    await expect(page.locator("text=Name must be at least 2 characters").first()).toBeVisible({ timeout: 10000 });
  });

  test("rejects message too short", async ({ page }) => {
    await page.fill('input[name="name"]', "Test User");
    await page.fill('input[name="email"]', "test@example.com");
    await page.selectOption('select[name="country"]', "GB");
    await page.click('input[type="radio"][name="enquiryType"][value="general"]');
    await page.fill('textarea[name="message"]', "Short");

    await page.click('button:has-text("Submit enquiry")');

    await expect(page.locator("text=Message must be at least 10 characters").first()).toBeVisible({ timeout: 10000 });
  });

  test("rejects missing required country", async ({ page }) => {
    await page.fill('input[name="name"]', "Test User");
    await page.fill('input[name="email"]', "test@example.com");
    await page.click('input[type="radio"][name="enquiryType"][value="general"]');
    await page.fill('textarea[name="message"]', "This is a test message for validation.");

    await page.click('button:has-text("Submit enquiry")');

    await expect(page.locator("text=Country is required").first()).toBeVisible({ timeout: 10000 });
  });

});

test.describe("Enquiry rate limit", () => {
  test.setTimeout(120000);
  test.describe.configure({ mode: "serial" });

  test("enforces rate limit after 5 valid submissions from one IP", async ({ request }) => {
    // Run-unique bucket so this never interferes with (or is interfered by)
    // the UI tests above, on any project or retry.
    const ip = `203.0.${Math.floor(Math.random() * 250) + 1}.${Math.floor(Math.random() * 250) + 1}`;
    const headers = { "x-forwarded-for": ip };
    const payload = {
      name: "Rate Limit Tester",
      email: "ratelimit@example.com",
      country: "GB",
      enquiryType: "general",
      message: "Rate limit verification message for the enquiry endpoint.",
    };

    const statuses: number[] = [];
    let limitedRetryAfter: string | null = null;
    for (let i = 0; i < 6; i += 1) {
      const response = await request.post("/api/enquiry", { data: payload, headers });
      statuses.push(response.status());
      if (response.status() === 429) {
        limitedRetryAfter = response.headers()["retry-after"] ?? null;
      }
    }

    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
    expect(limitedRetryAfter).toBeTruthy();
  });
});