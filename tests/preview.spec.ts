import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

async function audit(page: Page, selector: string) {
  const { violations } = await new AxeBuilder({ page }).include(selector).analyze();
  expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.failureSummary)])).toEqual([]);
}

async function offer(phone: Locator, guest: string, recipient: "you." | "me.") {
  const bank = phone.locator(".offer-bank");
  for (const name of [guest + ",", "this", "half", "is", "for", recipient]) {
    await bank.getByRole("button", { name, exact: true }).click();
  }
  await phone.getByRole("button", { name: "Enviar", exact: true }).click();
}

test("a visitor can interrupt the guide, skip unfinished exercises and save Peter", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const phone = page.getByRole("region", { name: "Experimente uma lição do Holy" });
  await expect(phone.getByLabel("Parar exemplo e praticar")).toBeVisible();
  const next = phone.getByLabel("Próximo exercício");
  await next.click();
  await expect(phone).toContainText("Who goes first?");
  await next.click();
  await expect(phone).toContainText(/Ofereça uma metade (pra Jo|pro Nico)\./);
  await next.click();
  await expect(phone).toContainText("Como Pedro pede socorro?");
  await phone.getByRole("button", { name: "Lord, wait for me!" }).click();
  await expect(phone).toContainText("Wait é esperar");
  await expect(phone.locator(".demo-hand")).toHaveCount(0);
  await phone.getByLabel("Ouvir o pedido de Pedro").click();
  await expect.poll(() => phone.locator("audio").evaluate((audio: HTMLAudioElement) => audio.currentTime)).toBeGreaterThan(0);
  await phone.getByRole("button", { name: "Lord, save me!" }).click();
  await expect(phone).toContainText("Senhor, salva-me!");
  await expect(phone.getByAltText("Jesus segura a mão de Pedro")).toBeVisible();
  await next.click();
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
  await expect(phone).toContainText("Cut the slice in half.");
  await expect(phone.getByLabel("Cortar a fatia ao meio")).toBeEnabled();
  expect(await phone.locator("audio, video").evaluateAll((players) =>
    players.every((player) => (player as HTMLMediaElement).paused))).toBe(true);
  await expect(phone.locator(".demo-hand")).toHaveCount(0);
  expect(await page.locator(".friend img").first().evaluate((img: HTMLImageElement) => img.currentSrc)).toMatch(/#still$/);
  await audit(page, "#inicio");
});

for (const guest of ["Jo", "Nico"]) {
  test(`sharing pizza carries ${guest}'s name into the offer`, async ({ page, isMobile }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const phone = page.locator(".preview");
    const cut = phone.getByRole("button", { name: "Cortar a fatia ao meio" });
    const next = phone.getByLabel("Próximo exercício");
    if (isMobile) {
      await cut.tap();
    } else {
      await cut.scrollIntoViewIfNeeded();
      const { x, y, width, height } = (await cut.boundingBox())!;
      await page.mouse.move(x + width * .18, y + height / 2);
      await page.mouse.down();
      await page.mouse.move(x + width * .84, y + height / 2, { steps: 12 });
      await page.mouse.up();
    }
    await expect(phone).toContainText("One half each!");
    await next.click();
    await expect(phone).toContainText("Who goes first?");
    const choice = phone.getByRole("button", { name: guest + " first." });
    await choice.click();
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await next.click();
    await expect(phone).toContainText(guest === "Jo" ? "Ofereça uma metade pra Jo." : "Ofereça uma metade pro Nico.");
    await expect(next).toBeEnabled();
    await phone.locator(".offer-bank").getByRole("button", { name: "me.", exact: true }).click();
    const word = phone.locator(".offer-draft").getByText("me.", { exact: true });
    await word.click();
    await expect(word).toHaveCount(0);

    if (guest === "Nico") {
      const hint = phone.getByRole("button", { name: "Dica" });
      await expect(hint).toHaveAttribute("aria-expanded", "false");
      await hint.click();
      await expect(phone.getByRole("status")).toContainText("This half");
      await hint.click();
      await expect(phone).toContainText("Nico’s ready!");
      await offer(phone, guest, "me.");
      await expect(phone).toContainText("For me é “pra mim”. Pra oferecer, use for you.");
      await expect(next).toBeEnabled();
      await phone.getByRole("button", { name: "Tentar de novo" }).click();
    }
    await offer(phone, guest, "you.");
    const result = phone.getByRole("status");
    await expect(result).toContainText(guest + ", this half is for you.");
    await expect(result).toContainText(guest === "Jo" ? "For you!" : "Mandou bem!");
    if (guest === "Nico") await expect(result).not.toContainText("For you!");
    await audit(page, ".preview");
    await next.click();
    await expect(phone).toContainText("Como Pedro pede socorro?");
  });
}

test("a sticker can be placed, replayed and placed again", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#stickers");
  const album = page.locator("#stickers");
  const sticker = album.getByRole("button", { name: "Colar figurinha For you!" });
  const again = album.getByRole("button", { name: "Colar de novo" });
  await expect(sticker).toBeVisible();
  await audit(page, "#stickers");
  if (isMobile) await sticker.tap();
  else {
    await sticker.dragTo(album.locator(".seat-card"), { steps: 8 });
    await expect(album.getByRole("status")).toContainText("Quase!");
    await expect(sticker).toBeEnabled();
    await sticker.dragTo(album.locator(".sticker-slot"), { steps: 12 });
  }
  await expect(album).toContainText("Página completa!");
  await audit(page, "#stickers");
  await again.click();
  await expect(sticker).toBeVisible();
  await expect(album).not.toContainText("Página completa!");
  await sticker.press("Enter");
  await expect(again).toBeVisible();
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
