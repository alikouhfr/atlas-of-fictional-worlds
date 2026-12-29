// Copies the Four Realms tile pyramids and place indexes into the web public folder.
// Runs before dev/build/start so the public map never depends on files outside the app.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "Realms/maps");
const target = path.join(root, "apps/web/public/realms/maps");

if (!fs.existsSync(source)) {
  console.warn("Realms/maps not found; skipping tile copy.");
  process.exit(0);
}

let copied = 0;
for (const sheet of fs.readdirSync(source)) {
  const sheetSource = path.join(source, sheet);
  if (!fs.statSync(sheetSource).isDirectory()) continue;
  const sheetTarget = path.join(target, sheet);
  fs.mkdirSync(sheetTarget, { recursive: true });
  for (const zoom of ["0", "1", "2"]) {
    const zoomSource = path.join(sheetSource, zoom);
    if (!fs.existsSync(zoomSource)) continue;
    fs.cpSync(zoomSource, path.join(sheetTarget, zoom), { recursive: true });
    copied += 1;
  }
  const places = path.join(sheetSource, "places.geojson");
  if (fs.existsSync(places)) {
    fs.copyFileSync(places, path.join(sheetTarget, "places.geojson"));
  }
}
console.log(`realms tiles copied for ${copied} zoom folders`);
