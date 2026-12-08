import { test, expect } from "@playwright/test";

test("debug", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  console.log("URL:", page.url());
  console.log("Title:", await page.title());
  const content = await page.content();
  console.log("Content preview:", content.substring(0, 500));
});
