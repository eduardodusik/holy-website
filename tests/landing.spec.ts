import { AxeBuilder } from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

async function audit(page: Page, selector: string) {
  const { violations } = await new AxeBuilder({ page })
    .include(selector)
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations.flatMap(({ id, nodes }) =>
    nodes.map(({ target, failureSummary }) => ({ id, target, failureSummary })),
  )).toEqual([]);
}

test("the invitation form explains privacy, preserves a failed attempt and confirms a retry", async ({ page }) => {
  const email = "jo+holy@example.com";
  const requests: unknown[] = [];
  await page.route("**/api/waitlist*", async (route) => {
    const request = route.request();
    requests.push({ method: request.method(), body: request.postDataJSON() });
    const ok = requests.length === 2;
    await route.fulfill({ status: ok ? 200 : 503, json: { ok } });
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.locator(".intro button").click();
  const dialog = page.getByRole("dialog");
  const field = dialog.getByRole("textbox", { name: "Seu e-mail" });
  const submit = dialog.getByRole("button", { name: "Quero meu convite" });
  await expect(field).toBeFocused();
  await field.fill("jo@");
  await submit.click();
  await expect(field).toHaveAttribute("aria-invalid", "true");
  await expect(dialog.getByRole("alert")).toContainText("e-mail válido");
  expect(requests).toHaveLength(0);
  await audit(page, "dialog");

  await field.fill(email);
  const [privacy] = await Promise.all([
    page.waitForEvent("popup"),
    dialog.getByRole("link", { name: "Privacidade" }).click(),
  ]);
  await expect(privacy).toHaveURL("/privacidade#lista-de-espera");
  await expect(privacy.locator("#lista-de-espera")).toBeInViewport();
  await privacy.close();

  await submit.click();
  await expect(dialog.getByRole("alert")).toContainText("Tente de novo");
  await expect(field).toHaveValue(email);
  await submit.click();
  await expect(dialog.getByRole("status")).toContainText("Você está na lista!");
  const registration = { method: "POST", body: { email, website: "" } };
  expect(requests).toEqual([registration, registration]);
  await audit(page, "dialog");
  await dialog.getByRole("button", { name: "Voltar ao Holy" }).click();
  await expect(dialog).toBeHidden();
});

test("the feed pauses Samuel for Jo, explains a mistake and lets the learner retry", async ({ page }) => {
  await page.goto("/#feed");
  const post = page.getByRole("region", { name: "Experimente o feed do Holy" });
  const video = post.locator("video");
  await expect(video).toHaveJSProperty("paused", true);
  await audit(page, "#feed");
  await post.getByRole("button", { name: "Reproduzir vídeo" }).click();
  await expect.poll(() => video.evaluate((node: HTMLVideoElement) => node.currentTime)).toBeGreaterThan(0);
  await post.getByRole("button", { name: /Próximo post/ }).click();
  await expect(video).toHaveJSProperty("paused", true);
  await expect(post.getByRole("heading")).toHaveText("Where are you?");

  const send = post.getByRole("button", { name: "Enviar resposta" });
  async function answer(words: string[]) {
    await expect(send).toBeDisabled();
    for (const name of words) await post.getByRole("button", { name, exact: true }).click();
    await send.click();
  }
  await answer(["I", "am.", "Here"]);
  await expect(post.getByRole("status")).toContainText("Comece com Here");
  await expect(post.getByRole("group", { name: "Sua resposta" })).toBeEmpty();
  await audit(page, "#post");
  await answer(["Here", "I", "am."]);
  await expect(post.getByRole("status")).toContainText("I see you!");
  await post.getByRole("button", { name: "Fazer de novo" }).click();
  await expect(send).toBeDisabled();
});

test("the psalm can be heard, read in Portuguese and revisited in English", async ({ page }) => {
  await page.goto("/#feed");
  await page.getByRole("button", { name: /^(Ouvir o salmo|Salmo)$/ }).click();
  const post = page.locator("#post");
  const verse = post.getByRole("heading");
  const english = "When I am afraid, I put my trust in You.";
  await expect(verse).toHaveText(english);
  await post.getByRole("button", { name: "Ouvir", exact: true }).click();
  await expect(post.getByRole("button", { name: "Pausar" })).toBeVisible();
  await post.getByRole("button", { name: "Ver em português" }).click();
  await expect(verse).toHaveAttribute("lang", "pt-BR");
  await expect(verse).toHaveText("Quando sinto medo, confio em ti.");
  await expect(post.getByRole("button", { name: "Ouvir", exact: true })).toBeVisible();
  await audit(page, "#post");
  await post.getByRole("button", { name: "Ver em inglês" }).click();
  await expect(verse).toHaveAttribute("lang", "en");
  await expect(verse).toHaveText(english);
});

test("tapping the backpack makes room for Jo and changes the next invitation", async ({ page, isMobile }) => {
  await page.goto("/#historias");
  const story = page.locator("#historias");
  const prompt = story.locator("#story-prompt");
  const bag = story.locator(".bag");
  await expect(prompt).toContainText("Move the backpack");
  if (isMobile) await bag.tap();
  else await bag.click();
  await expect(story.getByRole("status")).toContainText("Thanks for the seat!");
  await expect(prompt).toContainText("Sit with me.");
  await expect(prompt).toContainText("Sit with us.");
  await story.getByRole("button", { name: "Ver em português" }).click();
  await expect(prompt).toContainText("Senta com a gente.");
  await audit(page, "#historias");
  await story.getByRole("button", { name: "Rever a cena" }).click();
  await expect(prompt).toContainText("Move the backpack");
  await expect(story.getByRole("status")).toBeEmpty();
});

test("FAQ and information pages expose working links, anchors and page-specific metadata", async ({ page }) => {
  await page.goto("/#duvidas");
  const questions = page.locator("#duvidas");
  await expect(questions).toBeInViewport();
  const first = questions.locator("details").first();
  await first.locator("summary").click();
  await expect(first.locator("p")).toBeVisible();
  await audit(page, "#duvidas");

  const canonical = page.locator('link[rel="canonical"]');
  const origin = await canonical.evaluate((link: HTMLLinkElement) => new URL(link.href).origin);
  const info = page.getByRole("navigation", { name: "Informações" });
  for (const [name, path, title] of [
    ["Termos de uso", "/termos", "Termos de uso"],
    ["Suporte", "/suporte", "Suporte"],
    ["Privacidade", "/privacidade", "Política de privacidade"],
  ]) {
    await info.getByRole("link", { name }).click();
    await expect(page).toHaveURL(path);
    await expect(page).toHaveTitle(title + " | Holy");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(title);
    await expect(canonical).toHaveAttribute("href", origin + path);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + path);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Holy/);
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", title + " | Holy");
    await audit(page, "main");
  }
  await page.locator('main a[href="/suporte#sair-da-lista"]').first().click();
  await expect(page.locator("#sair-da-lista")).toBeInViewport();
  await expect(page.locator('a[href^="mailto:"][href*="subject=Sair"]')).toBeVisible();
  await page.getByRole("link", { name: "Voltar ao topo" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});
