import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isDashboard = createRouteMatcher(["/dashboard", "/dashboard/(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  if (!isDashboard(request)) return;

  // Temporary diagnostics for rejected dashboard navigations. Never log raw auth or headers.
  if (request.headers.get("sec-fetch-dest") === "document") {
    const { isAuthenticated, sessionStatus } = await auth();
    if (!isAuthenticated) {
      const cookies = request.cookies.getAll();
      console.warn("Dashboard authentication", {
        origin: "proxy",
        status: sessionStatus === "pending" ? "pending" : "signed-out",
        sessionCookie: cookies.some(({ name }) => name === "__session"),
        suffixedSessionCookie: cookies.some(({ name }) => name.startsWith("__session_")),
        clientUatCookie: cookies.some(({ name }) => name === "__client_uat"),
        suffixedClientUatCookie: cookies.some(({ name }) => name.startsWith("__client_uat_")),
      });
    }
  }
  await auth.protect();
}, { signInUrl: "/sign-in" });

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
