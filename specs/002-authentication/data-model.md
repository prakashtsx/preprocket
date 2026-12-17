# Identity and session model

Clerk is the only system of record. These are logical fields and state transitions, with no application schema.

| Entity | Data and ownership | Rules |
| --- | --- | --- |
| Student | Stable Clerk user ID, primary email and verification state, optional name and avatar | Only the current owner manages their account through Clerk. Email changes require verification. Never key by mutable email. Missing name or image uses neutral UI. |
| Session | Session ID, user ID, status and expiry, managed by Clerk | One student can have multiple sessions. Only an active session bound to the verified user can read private content. Never persist a second session locally. |
| Verification attempt | Method, purpose, status and validity held by Clerk | Google confirmation or one-time email code. No local codes, tokens or custom retry counter. A pending attempt has no private access. |

## Transitions

- Signed out → Google consent or email code pending → verified identity and active session → dashboard. Cancellation, invalid code, expiry or throttling stays outside private access. Use Clerk retry and resend controls.
- Duplicate registration → safe sign-in option. Rely on provider identity verification and linking rules. Never merge students by matching addresses in application code.
- Active → refresh → same owner. Account edits retain the stable ID. A pending replacement email does not replace the verified address until confirmed.
- Active → expired, revoked or signed out → clear private display and require sign-in. Failed sign-out must offer retry without claiming success. Other users remain unaffected.
- Unknown state or service error → no private output. A subsequent request must verify the session again. A switch between accounts discards the previous display.

Use the stable user ID for future Feature 003 ownership only. No synchronization, webhooks or Supabase access here.
