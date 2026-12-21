import { expect, test } from "@playwright/test";

// Keep sign-in challenges and identity data out of retained test artifacts.
test.use({ trace: "off", screenshot: "off", video: "off" });

for (const [route, title, other] of [
  ["sign-in", "Welcome back.", "sign-up"],
  ["sign-up", "Your next chapter starts here.", "sign-in"],
] as const) {
  test(`${route} offers Google and email on phone and desktop`, async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: route === "sign-in" ? "Sign In" : "Get Started", exact: true }).click();
    await expect(page).toHaveURL(new RegExp("/" + route + "$"));
    await expect(page.getByRole("heading", { name: title, level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: /Google/i })).toBeVisible();
    await expect(page.getByRole("textbox", { name: /email address/i })).toBeVisible();
    await expect(page.locator('input[type="password"],input[type="tel"]')).toHaveCount(0);
    await expect(page.locator(`main a[href*="/${other}"]`).first()).toBeVisible();
    for (const width of [1440, 320]) {
      await page.setViewportSize({ width, height: 850 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test("anonymous dashboard requests go to local sign-in", async ({ page, baseURL }) => {
  await page.goto("/dashboard?redirect_url=https://example.org");
  await expect(page).toHaveURL(url => url.origin === new URL(baseURL!).origin && url.pathname === "/sign-in");
  await expect(page.getByText("Your preparation journey starts here.")).toHaveCount(0);
});

for (const mode of ["sign-in", "sign-up"]) {
  test(`${mode} callback remains public and recoverable when Clerk cannot load`, async ({ page, baseURL }) => {
    await page.route("**/clerk.browser.js*", route => route.abort());
    const dashboard = new URL("/dashboard", baseURL).href;
    const query = new URLSearchParams({
      sign_up_force_redirect_url: dashboard,
      sign_in_force_redirect_url: dashboard,
    });
    const response = await page.goto(`/${mode}/sso-callback?${query}`, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    const panel = page.getByRole("main");
    await expect(panel.getByRole("status")).toContainText("Preparing your workspace");
    await expect(panel.getByText("Your career journey is about to begin.")).toBeVisible();
    await expect(panel.getByRole("alert")).toContainText("longer than expected", { timeout: 20000 });
    await expect(page).toHaveURL(url => url.pathname === `/${mode}/sso-callback`);
    await panel.getByRole("button", { name: "Restart sign-in" }).click();
    await expect(page).toHaveURL("/sign-in");
  });
}
