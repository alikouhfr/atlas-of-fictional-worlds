import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const dir = path.resolve("docs/design/plates");
const server = http.createServer((req, res) => {
  const file = path.join(dir, decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, ""));
  if (!fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
  const types = { ".html": "text/html; charset=utf-8", ".ttf": "font/ttf" };
  res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const checks = {
  "lotr": [["h1", "Ringbearer"], [".deck", "IM Fell English"], [".volumes", "Cinzel"], [".essay p", "Cormorant Garamond"], [".tengwar", "Tengwar Annatar"]],
  "asoiaf": [["h1", "Cinzel Decorative"], [".essay-body p", "Cormorant Garamond"], [".volumes", "Cinzel"], [".prophecy-text", "Uncial Antiqua"], [".essay-head h2", "IM Fell English"]],
  "harry-potter": [["h1", "Cinzel Decorative"], [".essay p", "Cormorant Garamond"], [".volumes", "Cinzel"], [".deck", "IM Fell English"], [".note-rail .stamp", "Henny Penny"]],
  "shadow-and-bone": [["h1", "Cormorant SC"], [".essay p", "Cormorant Garamond"], [".volumes", "Marcellus SC"], [".war-room .head h2", "Cinzel"], [".inscription", "Cormorant Unicase"]],
};
for (const [slug, pairs] of Object.entries(checks)) {
  await page.goto(`http://127.0.0.1:${port}/${slug}.html`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const result = [];
  for (const [sel, expected] of pairs) {
    const info = await page.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const cs = getComputedStyle(el);
      return { family: cs.fontFamily, style: cs.fontStyle, weight: cs.fontWeight, size: cs.fontSize };
    }, sel);
    const loaded = await page.evaluate(([e, italic]) => document.fonts.check(`${italic ? "italic " : ""}24px "${e}"`), [expected, info?.style === "italic"]);
    result.push(`${sel}: ${info?.family?.split(",")[0]} ${info?.size} ${info?.style} | expected ${expected} | loaded=${loaded}`);
  }
  console.log("==", slug + "\n" + result.join("\n"));
}
await browser.close();
server.close();
