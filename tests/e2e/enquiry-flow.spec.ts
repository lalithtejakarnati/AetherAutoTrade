import { test, expect } from "@playwright/test";

test.describe("Enquiry Flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
    await page.waitForLoadState("networkidle");
  });

  test("submits valid import enquiry and shows success", async ({ page }) => {
    await page.fill('input[name="name"]', "John Smith");
    await page.fill('input[name="email"]', "john@example.com");
    await page.fill('input[name="phone"]', "+44 20 7123 4567");
    await page.fill('input[name="country"]', "GB");
    await page.selectOption('select[name="enquiryType"]', "import");
    await page.fill('textarea[name="vehicleDetails"]', "2023 Porsche 911 GT3");
    await page.fill('textarea[name="message"]', "I am interested in importing this vehicle to the UK.");

    await page.click('button[type="submit"]');

    await expect(page.locator("text=Enquiry submitted successfully")).toBeVisible({ timeout: 10000 });
    await expect(page.locator("text=/AETHER-[A-Z0-9-]+/")).toBeVisible();
  });

  test("submits valid export enquiry", async ({ page }) => {
    await page.fill('input[name="name"]', "Jane Doe");
    await page.fill('input[name="email"]', "jane@example.com");
    await page.fill('input[name="country"]', "US");
    await page.selectOption('select[name="enquiryType"]', "export");
    await page.fill('textarea[name="message"]', "We would like to export a vehicle from our inventory.");

    await page.click('button[type="submit"]');

    await expect(page.locator("text=Enquiry submitted successfully")).toBeVisible({ timeout: 10000 });
  });

  test("submits valid general enquiry without phone or vehicleDetails", async ({ page }) => {
    await page.fill('input[name="name"]', "Bob Wilson");
    await page.fill('input[name="email"]', "bob@example.com");
    await page.fill('input[name="country"]', "DE");
    await page.selectOption('select[name="enquiryType"]', "general");
    await page.fill('textarea[name="message"]', "General question about your services and capabilities.");

    await page.click('button[type="submit"]');

    await expect(page.locator("text=Enquiry submitted successfully")).toBeVisible({ timeout: 10000 });
  });

  test("rejects invalid email format", async ({ page }) => {
    await page.fill('input[name="name"]', "Test User");
    await page.fill('input[name="email"]', "not-an-email");
    await page.fill('input[name="country"]', "GB");
    await page.selectOption('select[name="enquiryType"]', "general");
    await page.fill('textarea[name="message"]', "This is a test message for validation.");

    await page.click('button[type="submit"]');

    await expect(page.locator("text=Invalid email")).toBeVisible();
  });

  test("rejects name too short", async ({ page }) => {
    await page.fill('input[name="name"]', "J");
    await page.fill('input[name="email"]', "test@example.com");
    await page.fill('input[name="country"]', "GB");
    await page.selectOption('select[name="enquiryType"]', "general");
    await page.fill('textarea[name="message"]', "This is a test message for validation.");

    await page.click('button[type="submit"]');

    await expect(page.locator("text=at least 2 characters")).toBeVisible();
  });

  test("rejects message too short", async ({ page }) => {
    await page.fill('input[name="name"]', "Test User");
    await page.fill('input[name="email"]', "test@example.com");
    await page.fill('input[name="country"]', "GB");
    await page.selectOption('select[name="enquiryType"]', "general");
    await page.fill('textarea[name="message"]', "Short");

    await page.click('button[type="submit"]');

    await expect(page.locator("text=at least 10 characters")).toBeVisible();
  });

  test("rejects missing required country", async ({ page }) => {
    await page.fill('input[name="name"]', "Test User");
    await page.fill('input[name="email"]', "test@example.com");
    await page.selectOption('select[name="enquiryType"]', "general");
    await page.fill('textarea[name="message"]', "This is a test message for validation.");

    await page.click('button[type="submit"]');

    await expect(page.locator("text=required")).toBeVisible();
  });

  test("enforces rate limit after 5 submissions", async ({ page }) => {
    test.skip();
  });
});