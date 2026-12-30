import { expect, test } from "@playwright/test";

test("search finds a place in English and Khmer", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("searchbox");
  await expect(page.locator("article")).toHaveCount(6);
  await search.fill("kampot");
  await expect(page.locator("article")).toHaveCount(1);
  await search.fill("\u1780\u17C6\u1796\u178F");
  await expect(page.locator("article")).toHaveCount(1);
  await search.fill("nowhere");
  await expect(page.locator("article")).toHaveCount(0);
});

test("place pages open and unknown places show not found", async ({ page }) => {
  for (const slug of ["siem-reap", "kampot", "preah-sihanouk", "phnom-penh", "battambang", "mondulkiri"]) {
    const response = await page.goto(`/places/${slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  const missing = await page.goto("/places/nowhere");
  expect(missing?.status()).toBe(404);
});

test("planner saves days and totals costs", async ({ page }) => {
  await page.goto("/plan");
  const costs = page.getByRole("textbox");
  await page.getByRole("combobox").selectOption("kampot");
  await costs.fill("25.5");
  await page.getByRole("button", { name: "Add day" }).click();
  await costs.nth(1).fill("10");
  await expect(page.getByText("Trip total (USD): 35.50")).toBeVisible();

  await page.reload();
  await expect(page.getByRole("listitem")).toHaveCount(1);
  await expect(page.getByText("Trip total (USD): 35.50")).toBeVisible();

  await page.getByRole("button", { name: "Remove day" }).first().click();
  await expect(page.getByText("Trip total (USD): 10.00")).toBeVisible();
});