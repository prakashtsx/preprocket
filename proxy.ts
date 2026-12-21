import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isDashboard = createRouteMatcher(["/dashboard", "/dashboard/(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  if (!isDashboard(request)) return;

  await auth.protect();
}, { signInUrl: "/sign-in" });

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
