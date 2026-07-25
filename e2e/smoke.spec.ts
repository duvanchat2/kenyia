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

test("security headers are served on every response @smoke", async ({ page }) => {
  const response = await page.goto("/");
  const headers = response!.headers();

  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  // requestId propagado por el middleware (PRD-00 §4)
  expect(headers["x-request-id"]).toMatch(/[0-9a-f-]{36}/);
});

test("an unauthenticated visitor is sent to login @smoke", async ({ page }) => {
  // La ruta /gestion aún no existe (PR 16): el middleware debe cortar antes con un redirect.
  await page.goto("/gestion");
  await expect(page).toHaveURL(/\/login$/);
});

test("home shows the brand on the cosmic background @smoke", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kenny&Co");
  // Identidad §4: fondo cósmico #050510 (dark only, sin light mode).
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(5, 5, 16)");
});
