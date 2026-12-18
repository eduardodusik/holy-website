import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("account, subscription and future measurement disclosures work without trackers", async ({ page }) => {
  const external: string[] = [];
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== new URL(test.info().project.use.baseURL!).origin) {
      external.push(url.hostname);
      await route.abort();
    } else {
      await route.continue();
    }
  });
  const sections = new Set<string>();
  const targets = new Set<string>();
  for (const path of ["/privacidade", "/termos", "/suporte"]) {
    await page.goto(path);
    const article = page.getByRole("article");
    await expect(article).toContainText("52.470.169/0001-09");
    await expect(article).not.toContainText("Rascunho");
    await expect(article.getByRole("navigation", { name: "Nesta página" })).toBeVisible();
    await expect(article.locator('a[href="mailto:ajuda@theholy.app"]').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    for (const id of await article.locator("[id]").evaluateAll(nodes => nodes.map(node => node.id))) {
      sections.add(path + "#" + id);
    }
    for (const url of await article.locator("a[href*='#']").evaluateAll(nodes =>
      nodes.map(node => new URL((node as HTMLAnchorElement).href))
        .filter(url => url.origin === location.origin)
        .map(url => url.pathname + url.hash),
    )) {
      targets.add(url);
    }

    if (path === "/privacidade") {
      await article.getByRole("link", { name: "Análise, testes A/B e anúncios" }).click();
      await expect(page.locator("#medicao")).toBeInViewport();
      await expect(article).toContainText("Não vendemos seus dados pessoais");
      await expect(article).toContainText("não usa PostHog");
      await expect(article).toContainText("não instala pixels");
      await expect(article).toContainText("autorização separadamente");
      await expect(article).toContainText("fila de acesso restrito");
      await expect(article).toContainText("Superwall aguarda 25 dias");
      await expect(article).toContainText("quando o Superwall recebe o pedido");
    } else {
      await expect(article.locator('a[href="https://reportaproblem.apple.com/"]')).toBeVisible();
      await expect(article).toContainText("não cancela a assinatura");
      await expect(article).toContainText("24 horas");
      await expect(article).toContainText("Cancelar assinatura");
      if (path === "/termos") {
        await expect(article).toContainText("R$ 24,90 por mês");
        await expect(article).toContainText("R$ 179,90 por ano");
        await expect(article).toContainText("se renova automaticamente");
        await expect(article).toContainText("direito de arrependimento");
      }
    }
  }
  expect(Array.from(targets).filter(url => !sections.has(url))).toEqual([]);
  expect(external).toEqual([]);
});
