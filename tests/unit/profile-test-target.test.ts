import { describe, expect, it, vi } from "vitest";
import { profileTestTarget } from "../profile-test-target";

vi.mock("@/lib/supabase/target", () => ({
  developmentTarget: (env: NodeJS.ProcessEnv) =>
    env.PREPROCKET_DATA_ENV === "development" && env.NEXT_PUBLIC_SUPABASE_URL === "https://example.supabase.co",
}));
const dev = {
  PREPROCKET_TEST_TARGET: "development",
  PREPROCKET_DATA_ENV: "development",
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
};

describe("profile test isolation", () => {
  it("requires explicit hosted selection with a localhost app", () => {
    expect(() => profileTestTarget({})).toThrow();
    expect(profileTestTarget(dev)).toBe("http://localhost:3000");
  });
  it.each([
    { PREPROCKET_TEST_TARGET: "production" },
    { PREPROCKET_DATA_ENV: "production" },
    { VERCEL_ENV: "production" },
    { NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:54321" },
    { NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co@evil.example" },
    { PREPROCKET_TEST_TARGET: "preview" },
  ])("rejects mismatched or unapproved targets %#", (change) => {
    expect(() => profileTestTarget({ ...dev, ...change })).toThrow("isolated");
  });
});
