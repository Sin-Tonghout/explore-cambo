import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL: "http://localhost:3100" },
  // Builds the site and starts it before the tests run
  webServer: { command: "pnpm build && pnpm start -p 3100", url: "http://localhost:3100", timeout: 180_000 },
});