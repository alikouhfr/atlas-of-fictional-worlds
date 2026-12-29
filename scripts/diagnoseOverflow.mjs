import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "docs", "design", "plates");
const mime = { ".html": "text/html; charset=utf-8" };
const server = http.createServer((req, res) => {
  const file = path.join(dir, decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, ""));
  if (!fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": mime[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
for (const slug of process.argv.slice(2)) {
  await page.goto(`http://127.0.0.1:${port}/${slug}.html`, { waitUntil: "networkidle" });
  const offenders = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > vw + 1) {
        const style = getComputedStyle(el);
        out.push({ tag: el.tagName, cls: el.className?.baseVal ?? el.className, right: Math.round(r.right), w: Math.round(r.width), ow: style.overflowX });
      }
    }
    return out.slice(0, 14);
  });
  console.log(slug, JSON.stringify(offenders, null, 1));
}
await browser.close();
server.close();
