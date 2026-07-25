import { expect, test } from "@playwright/test";

// Smoke de navegación (PRD-00 §5): crece a las 8 rutas cliente + 7 gestión
// a medida que existan (PR 03 y PR 16). Hoy solo existe "/".
const routes = ["/"];

for (const route of routes) {
  test(`route ${route} responds 200 @smoke`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
  });
}

test("home shows the brand on the cosmic background @smoke", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kenny&Co");
  // Identidad §4: fondo cósmico #050510 (dark only, sin light mode).
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(5, 5, 16)");
});
