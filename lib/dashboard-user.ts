import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function dashboardUser() {
  const { userId, sessionId } = await auth();
  if (!userId || !sessionId) {
    console.warn("Dashboard authentication", { origin: "dashboard", status: "missing-session" });
    redirect("/sign-in");
  }

  // A locally valid token can outlive a revoked session.
  const client = await clerkClient();
  const session = await client.sessions.getSession(sessionId);
  if (session.status !== "active" || session.userId !== userId) return null;
  const user = await currentUser();
  if (!user || user.id !== userId || user.primaryEmailAddress?.verification?.status !== "verified") {
    return null;
  }

  return { id: userId, firstName: user.firstName };
}
