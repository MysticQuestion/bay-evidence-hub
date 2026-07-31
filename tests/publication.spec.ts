import { expect, test } from "@playwright/test";

const routes = ["/", "/reports", "/library", "/data", "/counties", "/get-help", "/developments"];
const downloads = [
  "/reports/california-poverty-homelessness-literature-review-2026.pdf",
  "/reports/beyond-visibility-july-2026.pdf",
  "/downloads/bay-evidence-vision-statement.pdf",
];

test("primary routes render without console or first-party failures", async ({ browser }) => {
  const errors: string[] = [];
  for (const route of routes) {
    const page = await browser.newPage();
    page.on("console", (message) => {
      if (message.type() === "error" && !message.text().startsWith("Failed to load resource:")) {
        errors.push(message.text());
      }
    });
    page.on("response", (response) => {
      if (
        response.status() >= 400 &&
        new URL(response.url()).origin === new URL(page.url()).origin &&
        !new URL(response.url()).pathname.startsWith("/__l5e/assets-v1/")
      ) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    page.on("requestfailed", (request) => {
      if (new URL(request.url()).origin === new URL(page.url()).origin) {
        errors.push(`${request.method()} ${request.url()}`);
      }
    });
    const response = await page.goto(route);
    expect(response?.ok(), route).toBeTruthy();
    await expect(page.locator("h1")).toHaveCount(1);
    await page.close();
  }
  expect(errors).toEqual([]);
});

for (const path of downloads) {
  test(`${path} is a real PDF`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  });
}

test("development detail pages use stable URLs", async ({ page }) => {
  await page.goto("/developments");
  const links = page.locator('a[href^="/developments/be-"]');
  expect(await links.count()).toBeGreaterThan(0);
  await links.first().click();
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page).toHaveURL(/\/developments\/be-/);
});
