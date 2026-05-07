import { test, expect } from "@playwright/test";

test("survey form renders on the home page", async ({ page }) => {
  await page.goto("/");
  const survey = page.locator(".sd-root-modern");
  await expect(survey).toBeVisible();
});

test("order form title is displayed", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h5.sd-title")).toContainText("SELECT A PRODUCT");
});

test("order form can proceed to next page", async ({ page }) => {
  await page.goto("/");
  const proceedBtn = page.locator("input[value='PROCEED']");
  await proceedBtn.click();
  await expect(page.locator("h4.sd-title")).toContainText("CUSTOMER DETAILS");
});
