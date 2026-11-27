import { defineConfig } from "@playwright/test";

// Allows CI/local runs to force screenshots for every test, not just failures.
// Headed locally (visible browser for demos); headless on CI, where there is no display.
const headless = !!process.env.CI;

const screenshotMode =
  (process.env.PLAYWRIGHT_SCREENSHOT as "on" | "off" | "only-on-failure") ??
  "only-on-failure";

export default defineConfig({
  testDir: "./tests",
  timeout: 30000,
  retries: 1,
  use: {
    baseURL: "https://www.ontario.ca",
    screenshot: screenshotMode,
    trace: "on-first-retry",
    headless,
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium", headless } },
  ],
  reporter: [["html"], ["junit", { outputFile: "test-results/junit.xml" }]],
});
