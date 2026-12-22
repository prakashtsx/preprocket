# Feature Specification — Supabase Integration and Data Foundation

**Feature Branch** `004-supabase`
**Created** 2026-12-21
**Status** Hosted development approved for preprocket-dev on 2026-12-22. Access and rollout decisions are tracked in tasks.md.
**Input** Feature 004 gives a student one private, persistent PrepRocket profile across devices while retaining Clerk as the sole identity provider.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Return to one private workspace (Priority P1)

**Why this priority** A student should be able to sign in as usual and reach the same workspace from any device without another registration or a required username.

**Independent test** Start with a verified account with no application record. Open Dashboard, Portfolio and Card concurrently and repeat from a second session of the same account.

**Acceptance scenarios**

1. **Given** a verified first visit, **when** protected views open concurrently, **then** every successful view refers to the same private profile. No invented goal, handle, connection, activity or award appears.
2. **Given** a saved profile, **when** a student returns or retries after a lost response, **then** the original creation time and saved application fields survive. Repeated reads do not count as edits.
3. **Given** a changed Clerk name, avatar or verified contact address, **when** the student next loads the workspace, **then** current identity appears and the same profile remains theirs.

### User Story 2 - Keep personal information under my control (Priority P1)

**Why this priority** Knowing another student's username or record identifier must never give access to their data.

**Independent test** Use two approved isolated identities and a signed-out session. Exercise every exposed access path including direct database-facing requests.

**Acceptance scenarios**

1. **Given** A's saved profile, **when** B requests it by any identifier or submits A's owner reference, **then** B receives no private fields and A's data is unchanged.
2. **Given** a valid owner, **when** they request public visibility, transfer ownership or submit fabricated statistics, XP or awards, **then** no restricted change succeeds.
3. **Given** an expired, revoked or replaced session, **when** a read or save is attempted, **then** access is denied. Previously displayed content disappears on identity change. A late response from A never populates B's screen.

### User Story 3 - Personalize my preparation (Priority P1)

**Why this priority** Students need to see their own goals and background consistently across the existing workspace.

**Independent test** From the private Portfolio profile area, change the username, biography, education, skills, links, time zone, goal and target companies. Reopen the workspace in another session and compare the results.

**Acceptance scenarios**

1. **Given** valid edits, **when** a save succeeds, **then** Portfolio shows the saved profile, Dashboard reflects its goal and companies, and both private Card variants use the relevant saved fields on their next load.
2. **Given** two owners claiming the same username with different casing, **when** both save, **then** exactly one succeeds. The other can correct the conflict without losing their draft or learning the owner's identity.
3. **Given** an invalid field, stale edit or interrupted save, **when** submission ends, **then** no partial change or false confirmation appears. The student can correct, reload or safely retry.
4. **Given** an unavailable profile service, **when** identity verification succeeds, **then** account management and sign-out remain available. Affected sections show a safe retry and never substitute demo values.

### User Story 4 - Recover without losing student data (Priority P2)

**Why this priority** An operator needs evidence that environments are separated and a failed rollout is recoverable before real student information is stored.

**Independent test** Rehearse installation, upgrade and recovery with disposable records in an isolated environment.

**Acceptance scenarios**

1. **Given** an empty environment or a supported earlier state, **when** the reviewed changes are applied, **then** each reaches the expected foundation with the same permission boundaries and preserved records.
2. **Given** an interrupted upgrade or mispaired identity and data environments, **when** the operator follows the documented checks, **then** unsafe access remains blocked and recovery restores the last verified state without touching production.

### Edge Cases

- A missing display name or broken avatar uses a neutral fallback. Never derive a username from an email, Clerk identifier or legal name.
- Duplicate initialization, two tabs editing, a lost acknowledgement and a retry after timeout must preserve the last confirmed data. An older draft cannot silently overwrite a newer save.
- A deleted identity loses access. Re-registration with the same email and a different Clerk identifier cannot reclaim old records. Destructive cleanup requires a separately approved retention policy.
- A missing optional field, unavailable source, failed read, verified zero and successful empty result remain distinguishable. A failed read is never permission to initialize over existing data.
- Local midnight, leap days, daylight-saving changes and time-zone edits must not duplicate or reassign previously recorded activity days.

## Requirements *(mandatory)*

### Functional Requirements

#### Identity and ownership

- **FR-001** Preserve Google and email sign-in, existing protected routes, verified primary email, live session and owner checks, loading, timeout recovery, account management and sign-out. No second login, registration flow or duplicate session.
- **FR-002** Bind one profile to the verified Clerk subject as an opaque, case-sensitive string. Never require a UUID, infer identity from email or accept a submitted owner or privilege. Trust only the configured Clerk instance for the current environment.
- **FR-003** Initialize on the first verified private workspace access, including direct Portfolio or Card entry. Initialization must be atomic, idempotent and safe under concurrency. Existing profiles must never be reset to defaults.
- **FR-004** Clerk owns identity, display name and avatar. Persist the last verified display name and avatar reference as protected profile fields, reconcile on subsequent verified access and prefer current verified values. Never copy email, credentials, session tokens or raw identity payloads into profiles. Allow changes to these identity fields only through Clerk.
- **FR-005** Only the current verified owner can read their profile or change allowed application fields. Reject unauthorized creation, reassignment, deletion, visibility changes, managed timestamps, identity edits and unrecognized fields. No directory, public read, sharing URL or privileged user-facing override.

#### Profile and workspace

- **FR-006** Provide a focused edit, save and cancel flow in the existing private Portfolio profile area. Support the fields below. Clearing an optional value removes it across views. Cancel makes no changes. Keep Clerk account controls distinct.
- **FR-007** Validate every submitted value at the trusted boundary, including direct attempts to bypass the interface. Validate all untrusted inputs at server boundaries. Trim outer whitespace, reject malformed values and unsafe links, prevent duplicate list entries and render text as inert content. Return accessible field errors. Reject the entire invalid change.
- **FR-008** Enforce username uniqueness across accounts under the same normalization rules on creation and update. No username is required at first access. A conflict may disclose only that the requested name is unavailable. Do not provide a username lookup service.
- **FR-009** Use the same owner-scoped profile across `/dashboard`, `/dashboard/portfolio` and `/dashboard/portfolio/card`. Preserve existing layout, typography, navigation, independent scrolling, theme, responsive behavior, reduced motion and private PNG export. No unrelated visual changes.
- **FR-010** Announce loading, success, empty, partial and failure states. Keep verified unaffected sections usable. Preserve unsaved edits for the same active owner on recoverable failures. On uncertain outcomes reconcile saved state before retrying. Discard drafts and stale responses on owner change or sign-out.
- **FR-011** Never populate private views from marketing fixtures or use private records in Home, public assets, shared caches, telemetry, error messages or logs. Do not issue statistics, achievements, rewards or streak credit on initialization, profile edits or visits.

#### Approved architecture and security constraints

These constraints come from the feature request and [constitution](../../.specify/memory/constitution.md), particularly principles V–IX. Detailed schema and implementation choices remain for planning.

- **FR-012** Use Supabase PostgreSQL with native Clerk third-party authentication. Require the verified session subject (`sub`) and authenticated role. The role alone grants no ownership. No Supabase Auth user lifecycle, custom JWT templates, shared signing secrets or dependency on a matching Supabase user.
- **FR-013** Enable Row Level Security on every exposed application table from first exposure. Use least-privilege grants and default denial. Enforce both existing-row ownership and resulting-row ownership for writes. Include every exposed operation, view and indirect path in authorization review. Ordinary operations must preserve RLS. Client credentials must never authorize system-controlled writes.
- **FR-014** Require current session verification for protected reads and changes. [Clerk documents](https://clerk.com/articles/how-to-secure-monitor-and-revoke-user-sessions-with-clerk) that a token issued before revocation can still pass local verification until expiry. Demonstrate that direct access cannot bypass the live-session requirement, including during this interval. Treat any unresolved bypass as a release blocker. Deny absent, expired, mismatched, wrong-environment or unverifiable identity without a privileged fallback.
- **FR-015** Separate local development, isolated verification and production data and Clerk trust settings. Reject missing or mismatched configuration safely. Preserve existing Clerk settings. Keep secrets out of Git, client bundles, logs and reports. Document placeholders, intended audience and environment pairing for every required variable. No production data or credentials in test fixtures.
- **FR-016** Require version-controlled SQL migrations, consistent names, stable primary keys, ownership and uniqueness constraints, value checks, foreign keys for persisted relationships and indexes justified by actual access patterns. Enforce all-or-nothing changes. Regenerate TypeScript database types on schema changes and detect drift. Document naming conventions and show that repeated migration checks do not reapply completed changes. No unenforced relationships to invented provider records.
- **FR-017** Record creation and update instants in UTC. Preserve creation time and advance update time only on a committed change. Use an explicit valid local time zone for calendar interpretation. Preserve the event's original local date and zone whenever dated activity is introduced.
- **FR-018** Provide migration, configuration, backup verification and recovery instructions. Rehearse fresh setup, upgrade, interrupted changes and safe recovery with synthetic records. Verify permissions after recovery. Require separate authorization for production or destructive operations.

### Key Entities

**Persist in Feature 004** — One private application profile per verified Clerk owner. The current placement goal and company preferences are profile information. The following proposed limits are part of the approval request.

| Information | Authority and acceptance rules |
| --- | --- |
| Identity | Clerk subject required and immutable. Display name and avatar reference may be absent. Only trusted Clerk values can refresh them. |
| PrepRocket username | Optional. Trim and lowercase before comparison. Use 3–30 ASCII letters, digits or underscores, starting with a letter. Reject Clerk-style `user_` identifiers. |
| Personal details | Optional plain text. Biography up to 500 characters, location up to 100, institution and education description up to 150 each. |
| Links | One each for GitHub, LinkedIn and personal website. HTTPS only, up to 2,048 characters per link, no embedded credentials. Require the corresponding service domain or its subdomains for branded links. |
| Skills and placement | Up to 20 skills of 50 characters each, one current placement goal up to 200 characters and up to 10 target companies of 100 characters each. Ignore casing for duplicate detection. |
| Preferences and audit | Valid IANA time zone, default UTC until chosen. Private visibility is the only allowed state. System-managed created and updated instants. |

**Future relationships only** — Preserve the [Feature 003 information model](../003-dashboard-shell/data-model.md). These concepts do not authorize additional tables, live integrations or write paths in Feature 004.

| Domain | Future ownership, relationships and integrity |
| --- | --- |
| Coding accounts | At most one per owner and platform for LeetCode, GeeksforGeeks and CodeChef. Store handle and matching platform URL separately from trusted connection state, last attempt, last success, freshness and sanitized errors. A claimed handle cannot prove connection. |
| Coding history | Account-linked, dated observations with reported solves, submissions, difficulty and topic counts, active days, daily activity, current and longest coding streaks and contest participation and rating history. Preserve missing coverage and source timestamps. Overlapping totals are never labelled unique. |
| External achievements | Link the source account, external identifier, provenance, verification, authorized artwork, optional earned date and synchronization state. Only trusted retrieval can establish ownership. |
| Preparation | Separate shared topics and questions from private attempts, topic completion and revision. Cover DSA, aptitude, reasoning, verbal ability, Core CS and SQL. Core CS primarily measures topic completion. Notes, bookmarks, mock attempts, company preparation and detailed goals belong to one owner and reference valid learning resources. |
| Study and rewards | Unique qualifying study events feed one overall preparation streak, daily missions, XP, milestones, rewards and native achievements with evidence. No per-subject streaks. Coding history stays separate. Clients cannot assert derived results or issue awards. |

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** For each of two students, 20 simultaneous first visits across the three destinations followed by five retries yield exactly one private profile, no duplicate errors and no overwritten edits.
- **SC-002** Across two accounts and two sessions per account, every confirmed profile change survives reload and appears consistently in each applicable view. A simultaneous name claim has exactly one winner. Invalid, cancelled and stale edits cause zero unintended changes.
- **SC-003** Zero unauthorized reads, disclosures, creations or modifications across the complete access matrix. No other student's data appears after switching accounts, returning through browser history or retrying a failed request.
- **SC-004** All tested missing, partial, failed and empty states preserve known information without invented values. After service restoration, one explicit retry recovers the affected section without another registration or duplicate profile.
- **SC-005** In every installation, upgrade and recovery rehearsal, 100% of expected records, ownership, privacy settings and access restrictions match the approved baseline. No production records or secrets enter verification artifacts.
- **SC-006** A keyboard user can edit, correct, save and cancel without a pointer. All three private views retain usable navigation, readable feedback and no horizontal page overflow at 320, 390, 768, 1024, 1440 and 1920 pixels in both themes, including reduced motion.

## Required Verification

Require the following tests during delivery under constitution VIII. Record expected and actual results separately. Blocked or skipped checks remain open.

| Coverage | Required evidence |
| --- | --- |
| US1 · FR-001–004, 017 · SC-001/002 | New and returning identities, concurrent initialization, direct entry, repeat reads, lost responses, contact changes and missing identity fields. Check owner strings, creation time and edit preservation. |
| US2 · FR-005, 011–015 · SC-003 | Test owner A, owner B, anonymous, unverified, expired, revoked, wrong issuer and switched sessions through application and direct data access. Exercise read, list, insert, update, owner reassignment, delete and restricted fields. Test fabricated awards, coding measures, visibility and privilege claims. Confirm no public or indirect bypass and no private cache, log or demo leakage. |
| US3 · FR-006–011, 017 · SC-002/004/006 | Test field boundaries, username races, unsafe links, edit conflicts, retry, partial results, time zones and inactive sources. Regress both sign-in methods, session recovery, sign-out, responsive sidebar, Portfolio, Card download and Home demo isolation. |
| US4 · FR-012–018 · SC-003/005 | Verify environment separation, missing settings, secret exclusion, schema constraints, RLS and grants, migration history, type regeneration, clean setup, upgrade and recovery. Check that no deferred domain has a writable surface. Require lint, strict type checking, applicable automated suites and the default production build before merge. |

### Dependencies and documentation review

- Existing [authentication requirements](../002-authentication/spec.md), [workspace requirements](../003-dashboard-shell/spec.md), Clerk instance and approved isolated test identities. Each environment needs its own compatible Clerk and Supabase pairing.
- Existing `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` retain their roles. Document the Supabase project URL and publishable key using placeholder names `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Only public configuration may reach the browser. Any migration credentials remain restricted to trusted operator environments. No privileged key is required for ordinary student access.
- Reviewed 2026-12-21. [Clerk integration guide](https://clerk.com/docs/guides/development/integrations/databases/supabase) distinguishes session authorization from user synchronization. [Supabase Clerk guide](https://supabase.com/docs/guides/auth/third-party/clerk) supports standalone Clerk and deprecates the template approach. [RLS guidance](https://supabase.com/docs/guides/database/postgres/row-level-security) and [key guidance](https://supabase.com/docs/guides/api/api-keys) inform the access boundary.
- **Feature 003 carryover** — At `826ea45` the [task register](../003-dashboard-shell/tasks.md) leaves T015 visual approval, T016 student and live-account checks, T022 Portfolio verification, T026 Card verification and T027 dashboard refinement checks open. Default build evidence remains outstanding. Preserve these as separate acceptance work. Feature 004 approval does not close them.

## Assumptions

- Existing verified accounts initialize lazily. There is no historical application data to import. Confirm this before rollout. An unexpected existing schema or records require preservation review.
- Profile editing is limited to the private profile area. No new onboarding gate, avatar upload, account deletion workflow, background identity synchronization or global settings redesign.
- Future coding synchronization belongs to Feature 005 after feasibility and permission review. No external platform requests, password collection, background jobs, reward issuance, full learning modules, payment services, AI features, public sharing or unrelated UI work.
- Only the local application and the isolated hosted development target are in scope. Approval to implement excludes remote database mutations and release.
