# Authentication route and UI contract

| Surface | Signed out | Verified session |
| --- | --- | --- |
| / | Public Home. Sign In → /sign-in. Get Started and Start Preparing → /sign-up. | Dashboard link, UserButton and hero dashboard entry. Keep learning preview disclosures. |
| /sign-in and nested steps | “Welcome back.” / “Continue your preparation journey.” Offer registration. | Return to /dashboard after all required steps. |
| /sign-up and nested steps | “Your next chapter starts here.” / “Start building the skills for your future career.” Offer sign-in. | Return to /dashboard after all required steps. |
| /dashboard and descendants | Redirect private navigation to /sign-in. No private fallback, metadata or payload. | Only /dashboard has a page. Show “Welcome back, [First Name]!” or “Welcome back!” and “Your preparation journey starts here.” |
| Managed account and exit | No account data. | Review or edit own profile, verify changed email, sign out to /. |

## Enforcement

- Use fixed local provider URLs for sign-in and sign-up. Set both sign-in and sign-up force redirect URLs to /dashboard. Ignore arbitrary return parameters, including same-origin alternatives, encoded paths, nested values, protocol-relative targets and auth loops. Preserve the identity provider’s own callback protocol. Never forward a user-supplied destination to redirect.
- Proxy handles early rejection. On the dashboard server await auth() and require an authenticated userId and sessionId. Use the server Clerk client to read that session, require active status and a matching userId, then obtain the matching currentUser() and check verified identity. Use account data only after validation. Never serialize the full user object to client props. No private data in shared caches, static output or logs.
- Missing or expired identity returns to sign-in. If a stale token conflicts with revoked server state, clear the invalid session through Clerk before retrying. Never bounce automatically between two routes based on a stale token. Incomplete verification must resume the official flow. Provider outages fail closed with retry and Home.
- Account writes remain within Clerk’s own management UI. Any future private server action must independently repeat session and ownership checks. Do not trust supplied IDs or visibility of controls.
- Hide stale information on account change, expiry or sign-out. Verify client navigation, Back, restored tabs and refresh. On session changes invalidate private navigation state and recheck server access before displaying it again. Use Clerk sign-out to Home. Never claim success on failure.

No new public API, custom callback handler or database contract is proposed.
