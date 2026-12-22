import { defineConfig } from "@playwright/test";
import base from "./playwright.config";
import { profileTestTarget } from "./tests/profile-test-target";

if (process.env.PREPROCKET_TEST_TARGET === "development") process.loadEnvFile(".env.local");

process.env.PLAYWRIGHT_NO_COPY_PROMPT = "1";

export default defineConfig(base, {
  reporter: [["./tests/profile-reporter.ts"]],
  outputDir: "reports/profile-checks",
  testMatch: "**/profile-*.spec.ts",
  testIgnore: [],
  forbidOnly: true,
  workers: 1,
  retries: 0,
  use: { baseURL: profileTestTarget(process.env) },
});
