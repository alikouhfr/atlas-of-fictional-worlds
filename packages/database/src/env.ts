import { existsSync } from "node:fs";
import path from "node:path";
import { config } from "dotenv";

let loaded = false;

export const loadRootEnv = (): void => {
  if (loaded) return;
  if (!process.env["DATABASE_URL"]) {
    const candidates = [
      path.resolve(process.cwd(), ".env"),
      path.resolve(process.cwd(), "../../.env"),
      path.resolve(process.cwd(), "../.env")
    ];
    const found = candidates.find((candidate) => existsSync(candidate));
    if (found) config({ path: found });
  }
  loaded = true;
};

export const requireEnv = (key: string): string => {
  loadRootEnv();
  const value = process.env[key];
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
  return value;
};
