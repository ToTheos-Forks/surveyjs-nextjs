import { test, expect } from "@playwright/test";

test("survey form renders on the home page", async ({ page }) => {
  await page.goto("/");
  const survey = page.locator(".sd-root-modern");
  await expect(survey).toBeVisible();
});

test("survey title is displayed", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h3.sd-title")).toContainText("Product Feedback Survey");
});

test("survey can be completed", async ({ page }) => {
  await page.goto("/");
  // Fill first matrix question
  const firstRadio = page.locator(".sd-matrix .sd-matrix__cell input[type='radio']").first();
  await firstRadio.check({ force: true });
  // Click Complete
  const completeBtn = page.locator("input[value='Complete']");
  await completeBtn.click();
  // Verify completion message
  await expect(page.locator(".sd-completedpage")).toBeVisible();
});
