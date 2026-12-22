import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import { profileTestTarget } from "./tests/profile-test-target";

if (process.env.PREPROCKET_TEST_TARGET === "development") process.loadEnvFile(".env.local");

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  test: {
    name: "integration",
    include: ["tests/integration/**/*.test.ts"],
    env: { PROFILE_TEST_ORIGIN: profileTestTarget(process.env) },
    passWithNoTests: false,
    allowOnly: false,
    fileParallelism: false,
    retry: 0,
  },
});
