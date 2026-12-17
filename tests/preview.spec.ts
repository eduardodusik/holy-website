import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("a visitor can take over, miss, hear a line and save Peter", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const phone = page.getByRole("region", { name: "Experimente uma lição do Holy" });
  await expect(phone.getByLabel("Parar exemplo e praticar")).toBeVisible();
  await phone.getByRole("button", { name: "Lord, wait for me!" }).click();
  await expect(phone).toContainText("Wait é esperar");
  await expect(phone.locator(".demo-hand")).toHaveCount(0);
  await phone.getByLabel("Ouvir o pedido de Pedro").click();
  await expect.poll(() => phone.locator("audio").evaluate((audio: HTMLAudioElement) => audio.currentTime)).toBeGreaterThan(0);
  await phone.getByRole("button", { name: "Lord, save me!" }).click();
  await expect(phone).toContainText("Senhor, salva-me!");
  await expect(phone.getByAltText("Jesus segura a mão de Pedro")).toBeVisible();
  await phone.getByLabel("Próximo exercício").click();
  await expect(phone).toContainText("Can I sit with you?");
  await phone.getByRole("button", { name: "I’ll call you." }).click();
  await expect(phone).toContainText("Call é ligar");
  await phone.getByRole("button", { name: "Sure! Here’s a seat." }).click();
  await expect(phone).toContainText("Thanks for the seat!");
  await phone.getByLabel("Tentar de novo").click();
  await expect(phone).toContainText("Como oferecer um lugar?");
});

test("reduced motion leaves the exercise ready without a guide or autoplay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const phone = page.locator(".preview");
  await expect(phone).toContainText("Como Pedro pede socorro?");
  await expect(phone.locator("audio")).toHaveJSProperty("paused", true);
  await expect(phone.locator(".demo-hand")).toHaveCount(0);
  expect(await page.locator(".friend img").first().evaluate((img: HTMLImageElement) => img.currentSrc)).toMatch(/#still$/);
  const { violations } = await new AxeBuilder({ page }).include("#inicio").analyze();
  expect(violations.map(({id, nodes}) => [id, nodes.map((node) => node.failureSummary)])).toEqual([]);
});

test("the invitation button, quiz and speech bubbles stay separate on phones", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [[320, 568], [375, 571], [375, 667], [390, 844], [414, 756], [430, 932]]) {
    await page.setViewportSize({ width, height });
    const sizes = await page.evaluate(() => {
      const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        gap: rect(".preview").top - rect(".intro").bottom,
        bottom: innerHeight - rect(".exercise-actions").bottom,
        left: rect(".nico span").left,
        right: innerWidth - rect(".lia span").right,
      };
    });
    expect(sizes.overflow).toBe(0);
    expect(sizes.gap).toBeGreaterThan(4);
    expect(sizes.bottom).toBeGreaterThan(0);
    expect(Math.min(sizes.left, sizes.right)).toBeGreaterThan(0);
  }
});

test("the server returns crawlable content and the same questions as the schema", async ({ page, request }) => {
  const response = await request.get("/");
  const html = await response.text();
  expect(html).toContain("Aprenda inglês");
  const schema = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/);
  const graph = JSON.parse(schema![1])["@graph"];
  await page.goto("/");
  expect(graph.find((entity: { "@type": string }) => entity["@type"] === "FAQPage")
    .mainEntity.map((item: { name: string }) => item.name)).toEqual(await page.locator("summary").allTextContents().then((items) => items.map(text => text.trim())));
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/privacidade");
  expect(sitemap).toContain("/termos");
  expect(sitemap).toContain("/suporte");
  expect((await request.get("/compartilhar.jpg")).headers()["content-type"]).toBe("image/jpeg");
});

test("the landscape moves only while visible and respects a change to reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const scene = page.locator(".hero [data-active]");
  const painting = scene.locator(".panorama > div");
  await expect(scene).toHaveAttribute("aria-hidden", "true");
  await expect(scene).toHaveCSS("pointer-events", "none");
  await expect(scene).toHaveAttribute("data-active", "true");
  await expect(painting).toHaveCSS("animation-play-state", "running");
  const firstFrame = await painting.evaluate((element) => getComputedStyle(element).transform);
  await expect.poll(() => painting.evaluate((element) => getComputedStyle(element).transform)).not.toBe(firstFrame);

  await page.locator(".intro .cta").click();
  await expect(painting).toHaveCSS("animation-play-state", "paused");
  await page.getByRole("button", { name: "Fechar" }).click();
  await expect(painting).toHaveCSS("animation-play-state", "running");
  await page.locator("#duvidas").scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute("data-active", "false");
  await page.locator(".hero header").scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute("data-active", "true");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(painting).toHaveCSS("animation-name", "none");
  await expect(scene.locator("svg").first()).toBeHidden();
});
