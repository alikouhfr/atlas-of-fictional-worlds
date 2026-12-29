// Extracts plate metadata and place labels from the Four Realms sample into one typed data file.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const realmsDir = path.join(root, "Realms");
const outFile = path.join(root, "apps/web/src/data/realms.ts");

const context = { document: {}, window: {} };
context.globalThis = context;
vm.createContext(context);
for (const file of ["atlas.js", "places.js", "expansion.js", "catalog.js"]) {
  vm.runInContext(fs.readFileSync(path.join(realmsDir, file), "utf8"), context, { filename: file });
}
const { worlds, books, all } = vm.runInContext("({ worlds, books, all })", context);

const round = (value) => Math.round(value * 10000) / 10000;
const introFor = (worldKey, sheet) => {
  if (sheet === 0) {
    const [firstRoute, secondRoute] = books[worldKey];
    return `Choose ${firstRoute[0][0]} or ${secondRoute[0][0]} to follow a route into the plate.`;
  }
  const route = books[worldKey][Math.floor((sheet - 1) / 2)];
  const level = ((sheet - 1) % 2) + 1;
  return route[1][level] ?? route[1][1] ?? "";
};

const data = { worlds: {}, labels: {} };
for (const [key, world] of Object.entries(worlds)) {
  const sheets = [0, 1, 2, 3, 4].map((sheet) => {
    const route = sheet === 0 ? null : books[key][Math.floor((sheet - 1) / 2)];
    const name = sheet === 0 ? world.title : sheet % 2 === 1 ? route[0][0] : route[0][2];
    const kicker = sheet === 0 ? "Overview" : sheet % 2 === 1 ? "District" : "Landmark";
    return { id: `${key}${sheet}`, sheet, name, kicker, intro: introFor(key, sheet), tileBase: `/realms/maps/${key}${sheet}` };
  });
  data.worlds[key] = { key, title: world.title, sheets };
  data.labels[key] = sheets.map(({ sheet }) =>
    all
      .filter((entry) => entry.k === key && entry.p === sheet)
      .map((entry) => ({
        name: entry.name,
        at: entry.at.map(round),
        min: entry.min,
        info: entry.info || "",
        branch: entry.branch >= 0
      }))
      .sort((a, b) => a.min - b.min || a.name.localeCompare(b.name))
  );
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(
  outFile,
  `import type { RealmsData } from "@/types/realms";\n\nexport const realmsData: RealmsData = ${JSON.stringify(data, null, 2)};\n`
);
console.log(`wrote ${path.relative(root, outFile)}`);
for (const [key, world] of Object.entries(data.worlds)) {
  console.log(key, world.sheets.map((s) => `${s.sheet}:${s.name}(${data.labels[key][s.sheet].length})`).join(" | "));
}
