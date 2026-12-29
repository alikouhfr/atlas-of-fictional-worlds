import { config as loadEnv } from "dotenv";
import { defineConfig, devices } from "@playwright/test";

loadEnv({ path: ".env", quiet: true });

export default defineConfig({
  testDir: "./e2e",
  timeout: 75_000,
  expect: { timeout: 12_000 },
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    channel: "chrome"
  },
  webServer: [
    {
      command: "bun run start",
      cwd: "apps/web",
      url: "http://localhost:3000",
      reuseExistingServer: true,
      timeout: 90_000
    },
    {
      command: "bun run start",
      cwd: "apps/studio",
      url: "http://localhost:3001/login",
      reuseExistingServer: true,
      timeout: 90_000
    },
    {
      command: "bun run start",
      cwd: "apps/admin",
      url: "http://localhost:3002/login",
      reuseExistingServer: true,
      timeout: 90_000
    }
  ],
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ]
});
