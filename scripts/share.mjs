// Render the Open Graph image from the same typography, landscape and exercise as the page.
import { chromium } from "@playwright/test";

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 }, reducedMotion: "reduce",
  });
  await page.goto(process.env.LOCAL_URL || "http://127.0.0.1:3220", {waitUntil: "networkidle"});
  await page.addStyleTag({content: `
    .hero { height: 630px; min-height: 0; }
    .hero header { width: 82%; height: 110px; }
    .hero nav, .intro p, .hero .cta, .stop-preview { display:none; }
    .brand img { width: 116px; }
    .intro { top: 21%; left: 9%; }
    h1 { font-size: 84px; }
    .preview { width: 246px; }
    .friends { left: 49%; }
    .friend { height: 206px; }
    .friend.lia { height: 200px; }
    .friend span { font-size: 32px; }
  `});
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.querySelectorAll(".hero img")].map(img => img.decode()));
  });
  await page.screenshot({ path: "public/compartilhar.jpg", quality: 92 });
} finally {
  await browser.close();
}
