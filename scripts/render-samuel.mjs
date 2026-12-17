// From the project root, run node scripts/render-samuel.mjs with Chromium and ffmpeg installed.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readFile, rename, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const fps = 24;
const seconds = 7.5;
const narration = 3.1;
const data = async (file, type) => `data:${type};base64,${await readFile(file, "base64")}`;
const font = (name, face) =>
  data(`node_modules/@fontsource-variable/${name}/files/${name}-latin-${face}.woff2`, "font/woff2");

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.evaluate(async ({ art, regular, italic, sans, voice }) => {
    const background = new Image();
    background.src = art;
    await background.decode();
    for (const [name, src] of [["Fraunces", regular], ["Emphasis", italic], ["DM", sans]]) {
      const face = new FontFace(name, `url(${src})`, { weight: "100 900" });
      document.fonts.add(await face.load());
    }
    const canvas = document.createElement("canvas");
    canvas.width = 540;
    canvas.height = 960;
    const ctx = canvas.getContext("2d", { alpha: false });
    ctx.imageSmoothingQuality = "high";
    const cream = "#fff8e6";
    const gold = "#ffcb70";
    const fade = ctx.createLinearGradient(0, 0, 0, 315);
    fade.addColorStop(0, "rgba(6, 15, 40, .08)");
    fade.addColorStop(.68, "rgba(6, 15, 40, .54)");
    fade.addColorStop(1, "transparent");
    const ease = (value) => 1 - (1 - Math.max(0, Math.min(value, 1))) ** 3;

    function glow(x, y, radius, opacity) {
      const light = ctx.createRadialGradient(x, y, 0, x, y, radius);
      light.addColorStop(0, `rgba(255, 215, 123, ${opacity})`);
      light.addColorStop(.36, `rgba(255, 128, 28, ${opacity * .52})`);
      light.addColorStop(1, "rgba(248, 90, 25, 0)");
      ctx.fillStyle = light;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }

    function spark(x, y, r) {
      glow(x, y, r * 2.4, .3);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(.77, 1);
      ctx.fillStyle = "#ffdf94";
      ctx.beginPath();
      ctx.moveTo(0, -r);
      for (let i = 0; i < 4; i++) {
        ctx.quadraticCurveTo(r * .12, -r * .12, r, 0);
        ctx.rotate(Math.PI / 2);
      }
      ctx.fill();
      ctx.restore();
    }

    function atmosphere(t) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const pulse = .5 + .19 * Math.sin(9 * t) + .21 * Math.sin(14 * t) + .1 * Math.sin(21 * t);
      glow(92, 571, 174, .12 + pulse * .15);
      glow(92 + 3 * pulse, 580 - 14 * pulse, 37, .24 + pulse * .38);
      glow(199, 500, 265, .04 + pulse * .075);
      // Motes rise above the lamp and across the foreground, leaving the face clear.
      for (let n = 0; n < 74; n++) {
        const nearLamp = n < 30;
        const phase = (n * .618 + t * (.08 + (n % 8) * .012)) % 1;
        const x = (nearLamp ? (n * 37) % 158 : (n * 143) % 510) + 14 * Math.sin(n + 7 * phase);
        const y = (nearLamp ? 595 : 955) - phase * (nearLamp ? 315 : 409);
        const r = .65 + n % 4 * .54;
        ctx.globalAlpha = Math.sin(Math.PI * phase) * (.55 + .25 * Math.cos(n + 3.8 * t));
        glow(x, y, r * 4.2, .6);
        ctx.fillStyle = gold;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (const [x, y] of [[155, 46], [340, 79], [40, 223], [74, 276], [485, 59]]) {
        spark(x, y, 2.1 + 6.6 * (.5 + .5 * Math.cos(x + 2.4 * t)) ** 3);
      }
      ctx.restore();
    }

    // One streak of starlight carries the call from the window to Samuel's ear.
    function call(t) {
      const p = (t - .58) / 1.9;
      if (p <= 0 || p >= 1.22) return;
      const path = (u) => [
        74 + 122 * u - 86 * Math.sin(Math.PI * u),
        276 + 175 * u + 34 * Math.sin(Math.PI * u),
      ];
      ctx.save();
      ctx.strokeStyle = "#ffde90";
      ctx.lineCap = "round";
      const head = Math.min(1, p);
      for (let i = 1; i <= 35; i++) {
        const u = p - i * .006;
        if (u < 0 || u > 1) continue;
        ctx.lineWidth = 2.9 * (1 - i / 36);
        ctx.globalAlpha = (1 - i / 36) ** 2;
        ctx.beginPath();
        ctx.moveTo(...path(u));
        ctx.lineTo(...path(u + .01));
        ctx.stroke();
      }
      ctx.globalAlpha = Math.min(1, (1.22 - p) / .22);
      spark(...path(head), 7 + 8 * ease((p - .91) / .13));
      ctx.restore();
    }

    function line(y, text, opacity = 1, spacing = "-1.5px") {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.letterSpacing = spacing;
      ctx.shadowColor = "rgba(3, 10, 33, .44)";
      ctx.shadowBlur = 12;
      const words = text.map(([word, font, color = cream, reveal = 1]) => {
        ctx.font = font;
        return { word, font, color, reveal, width: ctx.measureText(word).width };
      });
      let x = 270 - words.reduce((width, item) => width + item.width, 0) / 2;
      for (const { word, font, color, reveal, width } of words) {
        ctx.font = font;
        ctx.fillStyle = color;
        ctx.globalAlpha = opacity * reveal;
        ctx.fillText(word, x, y + 21 * (1 - reveal));
        x += width;
      }
      ctx.restore();
    }

    window.renderFrame = (t, poster) => {
      ctx.drawImage(background, 0, 0, 540, 960);
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, 540, 315);
      atmosphere(t);
      call(t);

      line(119, [["1 SAMUEL 3:4 · WEB", "720 22px DM", gold]], 1, "2px");
      spark(113, 111, 8);
      spark(425, 111, 8);

      const intro = 1 - ease((t - 2.68) / .38);
      if (intro) {
        line(173, [["À noite, ", "570 47px Fraunces"], ["Samuel", "620 47px Emphasis", gold]], intro * ease(t / .55));
        line(222, [["ouve seu nome.", "570 47px Fraunces"]], intro * ease((t - .33) / .55));
      }

      // Word entrances follow the three syllables in the local voice recording.
      const cue = (offset) => ease((t - voice - offset) / .36);
      line(199, [
        ["Here", "660 81px Emphasis", gold, cue(-.1)],
        [" I", "590 81px Fraunces", cream, cue(.25)],
        [" am.", "590 81px Fraunces", cream, cue(.51)],
      ]);
      if (!poster) {
        line(248, [
          ["Aqui ", "710 36px DM", gold, cue(1.2)],
          ["estou.", "610 36px DM", cream, cue(1.35)],
        ], 1, "-.6px");
      }
      return canvas.toDataURL(poster ? "image/webp" : "image/png", .88).split(",")[1];
    };
  }, {
    art: await data("scripts/samuel.webp", "image/webp"),
    regular: await font("fraunces", "full-normal"),
    italic: await font("fraunces", "full-italic"),
    sans: await font("dm-sans", "wght-normal"),
    voice: narration,
  });

  const poster = await page.evaluate(() => window.renderFrame(5.9, true));
  await writeFile("public/art/samuel.webp", Buffer.from(poster, "base64"));
  const encoder = spawn("ffmpeg", [
    "-y", "-loglevel", "error", "-framerate", String(fps), "-f", "image2pipe", "-i", "pipe:0",
    "-i", "public/media/here.m4a", "-af", `adelay=${narration * 1000},apad`, "-t", String(seconds),
    "-vf", "scale=out_color_matrix=bt709,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709",
    "-c:v", "libx264", "-crf", "19", "-preset", "slow", "-c:a", "aac", "-b:a", "112k",
    "-movflags", "+faststart", "scripts/samuel.mp4",
  ], { stdio: ["pipe", "ignore", "inherit"] });
  const finished = once(encoder, "close");
  for (let frame = 0; frame < fps * seconds; frame++) {
    const image = await page.evaluate((t) => window.renderFrame(t, false), frame / fps);
    if (!encoder.stdin.write(Buffer.from(image, "base64"))) await once(encoder.stdin, "drain");
  }
  encoder.stdin.end();
  if ((await finished)[0] !== 0) throw new Error("ffmpeg failed to encode the film");
  await rename("scripts/samuel.mp4", "public/media/samuel.mp4");
} finally {
  await browser.close();
}
