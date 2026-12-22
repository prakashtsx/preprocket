import { createHash } from "node:crypto";

export type Settings = Record<string, string | undefined>;
export const developmentOrigin = "https://cnpohqjrcsawcsgrwskv.supabase.co";

// Pin the reviewed public pairing without copying keys into source or test fixtures.
export function developmentTarget(env: Settings) {
  if (env.VERCEL_ENV || env.VERCEL || env.PREPROCKET_DATA_ENV !== "development" ||
      env.NEXT_PUBLIC_SUPABASE_URL !== developmentOrigin) return false;
  const pairing = [
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
    env.PREPROCKET_CLERK_ISSUER,
  ];
  return createHash("sha256").update(JSON.stringify(pairing)).digest("hex") ===
    "4b15df86e396f92d110156057e3e8c2accd56ba22720c0c182ac31e62353b2b0";
}
