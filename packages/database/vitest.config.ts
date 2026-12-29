import { defineConfig } from "vitest/config";
import base from "@atlas/config/vitest";

export default defineConfig({
  ...base,
  test: {
    ...base.test,
    include: ["src/**/*.test.ts", "content/**/*.test.ts"]
  }
});
