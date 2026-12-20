import { NextRequest } from "next/server";
import { afterEach, expect, test, vi } from "vitest";
import proxy from "@/proxy";

vi.mock("@clerk/nextjs/server", async importOriginal => ({
  ...await importOriginal<typeof import("@clerk/nextjs/server")>(),
  clerkMiddleware: (handler: unknown) => handler,
}));

afterEach(() => vi.restoreAllMocks());

const runProxy = proxy as unknown as (auth: ReturnType<typeof mockAuth>, request: NextRequest) => Promise<void>;

function mockAuth(status: "active" | "pending" | null) {
  return Object.assign(vi.fn(async () => ({
    isAuthenticated: status === "active", sessionStatus: status,
  })), { protect: vi.fn() });
}

test.each([null, "pending"] as const)("rejected dashboard document logs only safe fields (%s)", async status => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const auth = mockAuth(status);
  const redirect = new Error("redirect");
  auth.protect.mockRejectedValue(redirect);
  const request = new NextRequest("https://www.preprocket.app/dashboard?private=example", {
    headers: { "sec-fetch-dest": "document", cookie: "__session=example; __client_uat_demo=example" },
  });
  await expect(runProxy(auth, request)).rejects.toBe(redirect);
  expect(warn.mock.calls).toEqual([["Dashboard authentication", {
    origin: "proxy", status: status ?? "signed-out", sessionCookie: true,
    suffixedSessionCookie: false, clientUatCookie: false, suffixedClientUatCookie: true,
  }]]);
});

test.each([
  ["/dashboard", "document", 1],
  ["/dashboard/nested", "empty", 1],
  ["/sign-up/sso-callback", "document", 0],
  ["/sign-in/sso-callback", "document", 0],
] as const)("protection for %s", async (path, dest, calls) => {
  const warn = vi.spyOn(console, "warn");
  const auth = mockAuth("active");
  await runProxy(auth, new NextRequest("https://www.preprocket.app" + path, {
    headers: { "sec-fetch-dest": dest },
  }));
  expect(auth.protect).toHaveBeenCalledTimes(calls);
  expect(warn).not.toHaveBeenCalled();
});
