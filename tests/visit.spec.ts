import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

const path = "/?utm_source=instagram&utm_medium=social&utm_campaign=holy_launch&utm_content=bio&fbclid=private";
test.use({ reducedMotion: "reduce" });

test("no analytics before permission, after refusal or on legal pages", async ({ page }) => {
  const sends: string[] = [];
  await page.route("**/api/visit", async route => {
    sends.push(route.request().postData()!);
    await route.abort();
  });
  await page.goto(path);
  const notice = page.getByRole("complementary", { name: "Análise do site" });
  if (await notice.count()) {
    await notice.getByText("Recusar").click();
    await expect(notice).toHaveCount(0);
  }
  await page.locator(".intro button").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.goto("/privacidade");
  await expect(page.locator("#analise-do-site")).toBeAttached();
  expect(sends).toEqual([]);
});

test("opt-in scopes attribution to this visit, excludes form data and respects withdrawal", async ({ page }) => {
  const calls: { event: string; visit: string; placement: string }[] = [];
  await page.route("**/api/visit", async route => {
    calls.push(route.request().postDataJSON());
    expect(route.request().headers().referer).toBeUndefined();
    await route.abort();
  });
  let ok = false;
  await page.route("**/api/waitlist", route => route.fulfill({ status: ok ? 200 : 503, json: { ok } }));
  await page.goto(path);
  const notice = page.getByRole("complementary", { name: "Análise do site" });
  test.skip(!await notice.count(), "Build with local measurement configuration to exercise opt-in.");
  const result = await new AxeBuilder({ page }).include('aside[aria-label="Análise do site"]').analyze();
  expect(result.violations.map(item => item.id)).toEqual([]);
  await notice.getByText("Permitir").click();
  await expect.poll(() => calls.length).toBe(1);
  const visit = calls[0].visit;
  const payload = (event: string) => ({ event, visit, placement: "bio" });
  expect(calls[0]).toEqual(payload("$pageview"));
  await page.locator(".intro button").click();
  const dialog = page.getByRole("dialog");
  await expect.poll(() => calls.length).toBe(2);
  expect(calls[1]).toEqual(payload("web_invite_opened"));
  const email = dialog.getByRole("link", { name: "Abrir meu e-mail" });
  if (await email.count()) {
    await email.evaluate(node => node.addEventListener("click", event => event.preventDefault()));
    await email.click();
    await expect.poll(() => calls[2]).toEqual(payload("web_invite_email_clicked"));
  } else {
    await dialog.getByRole("textbox").fill("private@example.com");
    const submit = dialog.getByRole("button", { name: "Quero meu convite" });
    await submit.click();
    await expect(dialog.getByRole("alert")).toContainText("Tente de novo");
    expect(calls).toHaveLength(2);
    ok = true;
    await submit.click();
    await expect(dialog.getByRole("status")).toBeVisible();
    await expect.poll(() => calls[2]).toEqual(payload("web_waitlist_accepted"));
  }
  await dialog.getByRole("button", { name: "Fechar" }).click();
  await page.getByText("Desativar análise do site").click();
  await page.locator("header button").click();
  await dialog.getByRole("button", { name: "Fechar" }).click();
  await page.getByText("Opções de análise do site").click();
  await notice.getByText("Permitir").click();
  await expect.poll(() => calls.length).toBe(4);
  expect(calls[3].event).toBe("$pageview");
  expect(calls[3].visit).not.toBe(visit);
  await page.reload();
  await expect(notice).toBeVisible();
  expect(calls).toHaveLength(4);
});
