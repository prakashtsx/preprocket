import { expect, test, vi } from "vitest";
import { dashboardUser } from "@/lib/dashboard-user";

const { auth, getSession, currentUser } = vi.hoisted(() => ({
  auth: vi.fn(), getSession: vi.fn(), currentUser: vi.fn(),
}));

vi.mock("@clerk/nextjs/server", () => ({
  auth, currentUser, clerkClient: async () => ({ sessions: { getSession } }),
}));

test("signed-out requests redirect before reading account data", async () => {
  auth.mockResolvedValue({ userId: null, sessionId: null });
  await expect(dashboardUser()).rejects.toThrow("NEXT_REDIRECT");
  expect(getSession).not.toHaveBeenCalled();
});

test.each([
  ["revoked", "owner", "owner", "verified"],
  ["expired", "owner", "owner", "verified"],
  ["active", "other", "owner", "verified"],
  ["active", "owner", "other", "verified"],
  ["active", "owner", "owner", "unverified"],
  ["active", "owner", "owner", "verified"],
])("session %s for %s, profile %s, email %s", async (status, userId, id, verification) => {
  auth.mockResolvedValue({ userId: "owner", sessionId: "session" });
  getSession.mockResolvedValue({ status, userId, id:"session" });
  currentUser.mockResolvedValue({
    id, firstName: "Ada", primaryEmailAddress: { verification: { status: verification } },
  });
  const result = await dashboardUser();
  if (id === "owner" && verification === "verified") expect(getSession).toHaveBeenCalledWith("session");
  const allowed = status === "active" && userId === "owner" && id === "owner" && verification === "verified";
  expect(result).toEqual(allowed ? { id: "owner", firstName: "Ada", sessionId:"session" } : null);
});
