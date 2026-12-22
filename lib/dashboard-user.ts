import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export type Binding = { userId: string; sessionId: string };

export async function verifiedUser({userId, sessionId}: Binding) {
  const client = await clerkClient();
  const user = await currentUser();
  if (!user || user.id !== userId || user.primaryEmailAddress?.verification?.status !== "verified") {
    return null;
  }
  // A locally valid token can outlive a revoked session. Check immediately before use.
  const session = await client.sessions.getSession(sessionId);
  if (session.status !== "active" || session.userId !== userId || session.id !== sessionId) return null;
  return user;
}

export async function dashboardUser() {
  const { userId, sessionId } = await auth();
  if (!userId || !sessionId) redirect("/sign-in");
  const user = await verifiedUser({userId, sessionId});
  return user ? { id: userId, firstName: user.firstName, sessionId } : null;
}
