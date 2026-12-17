import { defineConfig, devices } from "@playwright/test";

const external = process.env.E2E_BASE_URL;
const baseURL = external || "http://127.0.0.1:3221";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  forbidOnly: !!process.env.CI,
  workers: 2,
  use: { baseURL, locale: "pt-BR", trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["iPhone SE (3rd gen)"] } },
  ],
  webServer: external ? undefined : {
    command: "npm run start -- --hostname 127.0.0.1 --port 3221",
    url: baseURL,
  },
});
