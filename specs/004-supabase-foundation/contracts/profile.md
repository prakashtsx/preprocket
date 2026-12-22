# Profile operations and UI contract

All requests follow the [access contract](access.md) and [field rules](../data-model.md). These are proposed internal Supabase Data API functions called by Next.js only. No public application API or username search. Each write is a separate atomic POST, never a prefetch side effect.

| Operation | Inputs from trusted server | Outcome |
| --- | --- | --- |
| `api.read_my_profile` | No parameters | Exactly one owner-scoped projection or explicit absence after authorization. No write or timestamp change. |
| `api.ensure_my_profile` | Only current verified Clerk display name, avatar reference and source update instant | Create missing private profile or reconcile a newer identity. Return current row and revision, preserving application fields. |
| `api.update_my_profile` | Expected revision and complete validated editable fields | Update the matching row only. Return canonical profile and revision, conflict, invalid input, unavailable username or missing profile. Never upsert from user edits. |

No operation accepts owner, role, origin, secret, SQL fragment, filter, arbitrary field map, visibility or reward data from the browser. RPCs use typed arguments and explicitly named return columns. Omit verifier, raw claims, provider error bodies and unrelated data. Keep authorization failure distinct from zero rows.

## Application entry points

- **Workspace read.** Keep `app/(protected)/dashboard/workspace.tsx`, `SessionView` and the existing shell. After live verification load the profile within the dynamic Suspense boundary. Never write on render, page preload or link preview. No shared profile caches. Provide enough verified identity to render safely during a profile-only outage.
- **First-access reconciliation.** On actual owner-matched mount after a successful absent read or newer identity source version (even with equal display fields), invoke one deduplicated Server Action. Repeat authorization and obtain fresh Clerk values inside the action. Duplicate tabs or React retries converge. Refresh the current projection on success. A read failure never means absent. First access completes after successful reconciliation. Interrupted mounts and failed hydration retry on the next verified mount. Test delayed version 2 after versions 1 and 3 with identical visible values, avatar removal and a conflicting equal version.
- **Edit.** Add a narrow edit/save/cancel interaction within the private Portfolio panel. No global settings redesign. Submit expected revision, editable values and an owner/session-bound form context. Bind the context to the issuing user and session on the server, for example through an encrypted Server Action closure. Revalidate against current Clerk state before accepting data. A stale tab cannot save another student's draft to a newly active account. Keep Next same-origin safeguards, strict Zod allowlists, bounded payloads and abuse limits for repeated conflicts. Never trust closed-over data for authorization.
- **Refresh.** After a committed action use the returned canonical projection and refresh affected private routes. Revalidate on account change and return from browser history. Drop prior data, form drafts, pending results, object URLs and export readiness on session mismatch. Never put drafts in persistent client storage.

## View projections

| Consumer | Permitted profile fields and behavior |
| --- | --- |
| Dashboard overview and private summary | Verified Clerk greeting and avatar, placement goal and target companies. Preserve generic suggestions when missing. Account menu still uses Clerk. |
| Portfolio and editor | Existing private profile panel with canonical username, trusted identity, biography, location, education, institution, safe links, skills, goal, companies and time zone. Pass only required fields to the editor plus concurrency context. |
| PrepRocket Card | Existing variant selector, trusted name and avatar, optional username, selected skills and applicable companies. Keep the existing four-skill display bound, private local PNG and CORS error handling. Never include private biography, social links, identifiers, revision or unsupported scores. |
| Public Home | Existing deterministic offline WebP only. No profile request, authenticated data import, identity or changed caption. |

Keep `features/dashboard/model.ts` and `features/portfolio/model.ts` as presentation boundaries. Map institution to college, application goal to goal, and selected skills to the card. Existing in-memory owner keys are for identity comparison only. No new public identifiers or provider IDs displayed as usernames. Leave accounts empty and measures absent while integrations are unavailable.

## Result handling

| Condition | Observable response |
| --- | --- |
| Verification pending or denied | Existing branded loading, timeout, sign-in or sign-out recovery. Never display private content on failed verification. |
| Profile read pending, absent or partial | Reserve affected space, initialize only confirmed absence, show known values, distinguish missing from zero. No onboarding gate. |
| Invalid field or unavailable username | Accessible inline correction with focus and retained owner draft. No database details or information about the other owner. |
| Stale revision | Preserve draft, explain conflict, offer reload and intentional reapplication. Do not force overwrite. |
| Timeout or unknown save outcome | Announce uncertainty, verify through a fresh read before retrying. Confirm only persisted values. |
| Profile service unavailable | Keep verified unaffected sections and account controls. Offer retry. Disable unsafe edits. No sample data or success toast. |
| Identity changed, expired or revoked | Remove prior private content and drafts. Ignore late results and preserve existing recovery. |

Do not log personal values. Record only coarse failure category, operation and nonidentifying correlation data.
