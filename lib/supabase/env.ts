import "server-only";
import { z } from "zod";
import { developmentTarget, type Settings } from "./target";

const configuration = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url({ protocol: /^https$/ }),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().startsWith("sb_publishable_"),
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().startsWith("pk_test_"),
  CLERK_SECRET_KEY: z.string().startsWith("sk_test_"),
  PREPROCKET_DATA_ENV: z.literal("development"),
  PREPROCKET_CLERK_ISSUER: z.url({ protocol: /^https$/ }),
  PREPROCKET_PROFILE_GATE: z.string().regex(/^[0-9a-f]{64}$/),
});

export function profileEnv(env: Settings = process.env) {
  if (!developmentTarget(env)) return null;
  const result = configuration.safeParse(env);
  if (!result.success) return null;
  const data = result.data;
  return {
    origin: data.NEXT_PUBLIC_SUPABASE_URL,
    key: data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    issuer: data.PREPROCKET_CLERK_ISSUER,
    gate: data.PREPROCKET_PROFILE_GATE,
    environment: data.PREPROCKET_DATA_ENV,
  };
}
