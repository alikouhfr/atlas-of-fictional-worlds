import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const platesDir = path.join(root, "docs", "design", "plates");
const outDir = path.join(platesDir, "png");
fs.mkdirSync(outDir, { recursive: true });

const slugs = process.argv.slice(2);
const all = ["lotr", "asoiaf", "harry-potter", "shadow-and-bone"];
const targets = slugs.length > 0 ? slugs : all;

const mime = { ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".css": "text/css", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const name = decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "") || "index.html";
  const file = path.join(platesDir, name);
  if (!file.startsWith(platesDir) || !fs.existsSync(file)) {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
    return;
  }
  res.writeHead(200, { "content-type": mime[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({ deviceScaleFactor: 1 });
const page = await context.newPage();
const failures = [];
page.on("requestfailed", (r) => failures.push(`${r.url()} ${r.failure()?.errorText}`));
page.on("console", (m) => { if (m.type() === "error") failures.push(`console: ${m.text()}`); });

for (const slug of targets) {
  const url = `http://127.0.0.1:${port}/${slug}.html`;
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const desktop = path.join(outDir, `${slug}-1440.png`);
  await page.screenshot({ path: desktop, fullPage: true });
  const dh = await page.evaluate(() => document.documentElement.scrollHeight);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const mobile = path.join(outDir, `${slug}-390.png`);
  await page.screenshot({ path: mobile, fullPage: true });
  const mh = await page.evaluate(() => document.documentElement.scrollHeight);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(`${slug}: 1440 ${dh}px, 390 ${mh}px, mobile overflow ${overflow}px`);

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.waitForTimeout(200);
  const mapEl = page.locator(".foldout, .map-plate").first();
  if (await mapEl.count()) {
    await mapEl.screenshot({ path: path.join(outDir, `${slug}-map-1440.png`) });
  }
  const insEl = page.locator(".inscription-band").first();
  if (await insEl.count()) {
    await insEl.screenshot({ path: path.join(outDir, `${slug}-inscription-1440.png`) });
  }
}

if (failures.length) console.log("FAILURES:\n" + [...new Set(failures)].join("\n"));
else console.log("no font/network failures");
await browser.close();
server.close();
