import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "apps/web/node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs");
const target = resolve(root, "apps/web/public/maplibre/maplibre-gl-worker.mjs");

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log("maplibre worker copied to apps/web/public/maplibre/maplibre-gl-worker.mjs");
