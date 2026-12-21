import { expect, test, type Page } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

const path = "/?utm_source=instagram&utm_medium=social&utm_campaign=holy_launch&utm_content=bio&fbclid=private";
test.use({ reducedMotion: "reduce" });

async function stayOnPage(page: Page) {
  // Observe the real click without navigating to, or adding test traffic to, Apple's campaign.
  await page.locator("a.cta").evaluateAll(links => {
    for (const link of links) link.addEventListener("click", e => e.preventDefault());
  });
}

test("no analytics before permission, after refusal or on legal pages", async ({ page }) => {
  const sends: string[] = [];
  await page.route("**/api/visit", async route => {
    sends.push(route.request().postData()!);
    await route.abort();
  });
  await page.goto(path);
  await stayOnPage(page);
  await page.locator(".intro .cta").click();
  const notice = page.getByRole("complementary", { name: "Análise do site" });
  if (await notice.count()) {
    await notice.getByText("Recusar").click();
    await expect(notice).toHaveCount(0);
  }
  await page.locator(".intro .cta").click();
  await expect(page.locator(".intro .cta")).toHaveAttribute("href", /ct=holy_site&mt=8$/);
  await page.goto("/privacidade");
  await expect(page.locator("#analise-do-site")).toBeAttached();
  expect(sends).toEqual([]);
});

test("consenting clicks keep placement and button separate and respect withdrawal", async ({ page }) => {
  const calls: { event: string; visit: string; placement: string; button_location?: string }[] = [];
  await page.route("**/api/visit", async route => {
    calls.push(route.request().postDataJSON());
    expect(route.request().headers().referer).toBeUndefined();
    await route.abort();
  });
  await page.goto(path);
  const notice = page.getByRole("complementary", { name: "Análise do site" });
  test.skip(!await notice.count(), "Build with local measurement configuration to exercise opt-in.");
  const result = await new AxeBuilder({ page }).include('aside[aria-label="Análise do site"]').analyze();
  expect(result.violations.map(item => item.id)).toEqual([]);
  await notice.getByText("Permitir").click();
  await expect.poll(() => calls.length).toBe(1);
  const visit = calls[0].visit;
  expect(calls[0]).toEqual({ event: "$pageview", visit, placement: "bio" });
  await stayOnPage(page);
  for (const [selector, location] of [
    ["header", "header"], [".intro", "hero"], ["#stickers", "album"], [".closing", "closing"],
  ]) {
    const button = page.locator(selector + " a.cta");
    await expect(button).toHaveAttribute("href", "https://apps.apple.com/br/app/id6847308615?pt=129978099&ct=holy_site&mt=8");
    const index = calls.length;
    await button.click();
    await expect.poll(() => calls[index]).toEqual({
      event: "web_app_store_clicked", visit, placement: "bio", button_location: location,
    });
  }
  await page.getByText("Desativar análise do site").click();
  await page.locator("header a.cta").click();
  await page.getByText("Opções de análise do site").click();
  await notice.getByText("Permitir").click();
  await expect.poll(() => calls.length).toBe(6);
  expect(calls[5].event).toBe("$pageview");
  expect(calls[5].visit).not.toBe(visit);
  await page.reload();
  await expect(notice).toBeVisible();
  expect(calls).toHaveLength(6);
});

test("navigation to Apple works even when the collector fails", async ({ page }) => {
  await page.route("**/api/visit", route => route.abort());
  // WebKit handles apps.apple.com outside the page, before Playwright sees an HTTP request.
  // Assert the App Store URL first, then exercise native link navigation against an intercepted stand-in.
  await page.route("https://store.example.test/**", route => route.fulfill({ body: "App Store", contentType: "text/html" }));
  await page.goto(path);
  const allow = page.getByRole("button", { name: "Permitir", exact: true });
  if (await allow.count()) await allow.click();
  const link = page.locator(".intro .cta");
  await expect(link).toHaveAttribute("href", "https://apps.apple.com/br/app/id6847308615?pt=129978099&ct=holy_site&mt=8");
  await link.evaluate((node: HTMLAnchorElement) => { node.hostname = "store.example.test"; });
  await link.click();
  await expect(page).toHaveURL("https://store.example.test/br/app/id6847308615?pt=129978099&ct=holy_site&mt=8");
});
