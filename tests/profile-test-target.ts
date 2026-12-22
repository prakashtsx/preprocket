import { developmentTarget, type Settings } from "../lib/supabase/target";

export function profileTestTarget(env: Settings): string {
  if (env.PREPROCKET_TEST_TARGET !== "development" || env.VERCEL_ENV || !developmentTarget(env)) {
    throw new Error("Select the approved isolated profile test environment.");
  }
  return "http://localhost:3000";
}
