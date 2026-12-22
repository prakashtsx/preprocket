# Implementation Plan — Supabase Integration and Data Foundation

**Branch** `004-supabase` · **Date** 2026-12-21 · **Spec** [Feature 004](spec.md) · **Status** Hosted development approved, T002 security approval outstanding

Spec Kit's directory identifier is `004-supabase-foundation`. Git remains on `004-supabase`. The [quality checklist](checklists/requirements.md) passed 16 specification checks. Review found no unresolved requirement or contradiction that prevents design. This document records decisions and future validation, not implementation results.

## Summary

Give each verified Clerk student one persistent, private profile on Dashboard, Portfolio and PrepRocket Card. Use the native third-party integration and the actual Clerk subject for database ownership. Keep the existing live account checks and add an independent database restriction requiring a verified server path. A valid session token alone must never expose a profile through direct requests. The only new user interaction is a focused Portfolio profile editor.

## Technical Context

| Area | Choice |
| --- | --- |
| Language and runtime | Strict TypeScript 5.9.3, Node 26.13.1 locally, pnpm 12.16.1. Target Vercel Node 26.x after project verification. |
| Application | Existing modular Next.js 16.5.1 App Router, React 19.3.1, Clerk Next.js 7.15.1 and Clerk UI 1.47.6. Preserve Cache Components, partial prefetch, existing themes and controls. |
| Proposed dependencies | Supabase JS 2.120.1, Zod 4 with exact resolved patch, dev-only CLI 3.7.0. See [evidence and alternatives](research.md). No package changes in planning. |
| Storage | Supabase PostgreSQL. One private student table and one deployment verifier record in a separate operational table. Three invoker functions. No uploads, buckets, events, sync, additional identities or speculative tables. |
| Testing | Vitest, Playwright Chromium, database assertions via Supabase CLI and pgTAP, two-account live tests in isolated environments, recovery rehearsal. |
| Target | Responsive authenticated web workspace, shared public Home unaffected. |
| Performance goals | At most one profile read for a normal verified workspace entry. No unconditional writes, polling or cross-user caching. A missing or changed identity permits one reconciliation per mounted visit, deduplicated locally. Measure cold/warm latency, added requests and client bundle cost against Feature 003. No artificial delay. |
| Scale | One row per owner, bounded fields, one current goal and no list endpoint. Test 20 concurrent first visits and five retries for each of two owners. |
| Hard constraints | No additional sign-in system, custom token template, bypass key, public sharing, domain changes, production configuration or real migration during planning. |

## Constitution Check

Reviewed [constitution 1.1.0](../../.specify/memory/constitution.md) before design and again after the model, contracts and runbook. These are design gates. Runtime proof remains mandatory.

| Principles | Before design | After design |
| --- | --- | --- |
| I–III, XIII–XIV | Approved stack, approved requirements, existing modular app. No alternate auth, independent backend or premature modules. | Pass. Only required client, validation and operator tooling proposed. Reuse the current workspace and model boundaries. Additional deployment control directly addresses FR-014. |
| IV, XII | Preserve responsive design, public content and honest data. | Pass. Narrow editor and accessible feedback. No invented achievements, activity, learning content or platform calls. |
| V–VII | Sole verified Clerk identity, RLS, least privilege, privacy, migrations and trusted validation mandatory. | Design covers session status, subject, issuer, restrictive gate, input validation, permissions, secret handling and recovery. Approval to enable real traffic requires the independent direct-access proof below. No file policies needed without storage objects. |
| VIII–IX | Require critical behavior, regression and performance evidence. | Pass for planning. Real authorization tests complement isolated component fixtures. Bound reads and compare costs. No unrun test marked passed. |
| X–XI | Focused branch, approval and documentation. | Pass. Feature artifacts only. Later delivery updates README, AGENTS.md, placeholders and operator procedures. No commit, push, migration or rollout authorized. |

## Project Structure

### Documentation (this feature)

- [Research](research.md) records provider facts, versions, rationale and alternatives.
- [Data model](data-model.md) defines relationships, constraints, indexes, concurrency and future domains.
- [Access contract](contracts/access.md) defines authorization, RLS, roles, trust boundaries and failure gates.
- [Profile contract](contracts/profile.md) defines operations, data projections and UI behavior.
- [Quickstart](quickstart.md) contains manual Clerk, Supabase and Vercel checklists, validation commands and recovery drills.

### Source Code (repository root)

Proposed touch points for later implementation only.

| Area | Responsibility |
| --- | --- |
| `proxy.ts`, `lib/dashboard-user.ts`, `app/(protected)/dashboard/` | Preserve protection, verified email, live session match, owner gate and recovery. Reuse the same checks on all entries and actions. Keep writes out of rendering. |
| `lib/supabase/` | Server-only config validation, request-scoped session client, fixed operation dispatcher and generated database types. No credentials in client modules. |
| `features/profile/` | Validation, owner-scoped reads and actions, identity reconciliation, mapper and private editor. Keep presentation data independent of storage types. |
| `features/dashboard/` and `features/portfolio/` | Consume verified projections in existing components. Preserve navigation, independent scroll, typography and card behavior. Leave public demo tooling isolated. |
| `supabase/` | Reviewed CLI config, timestamped migrations, database tests, operator instructions. Exclude linked CLI state, credentials and real data. |
| `tests/unit/`, `tests/components/`, `tests/integration/`, `tests/e2e/` | Rules, application projections, protected interactions, real account isolation and non-regression. |
| `.env.example`, README, AGENTS.md | Document variable names, local setup, credential restrictions, test and recovery procedures in delivery. |

**Structure decision.** Keep a single deployable application. The server authorizes operations and validates user input. PostgreSQL independently enforces caller, ownership and integrity. Only the private Portfolio profile panel gains editing. No browser Supabase client is needed for this slice.

## Phase 0 — Research conclusions

1. Native Clerk integration establishes trusted session claims. It does not provision profiles. Use application-driven initialization on actual first access. Keep separate Clerk and PrepRocket field authority.
2. A revoked token can remain locally verifiable. RLS on `sub` alone cannot guarantee FR-014. Use an independent server credential, exact issuer pairing and a required live authorization before each database operation. This is an application-specific control requiring operator approval and proof.
3. The project stack satisfies the reviewed runtime and peer requirements. Availability of actual hosting resources, CLI binaries, configuration and recovery capability must be checked in the intended environments.

## Phase 1 — Design and evidence gates

### Proposed flow

1. Protected route checks the active session and current verified account. A request-scoped server client reads only that owner’s profile using the ordinary Clerk token and publishable key. Database policies separately require the deployment check.
2. Render the existing verified workspace without side effects. Only a confirmed missing record or newer verified identity version triggers an owner-bound POST after mount. Atomically converge on one profile, preserving application fields.
3. Validate edits in a reauthorized action. Compare revision, enforce canonical names and constraints, and return the current projection. Never infer success after a timeout. Reconcile on retry. Preserve only same-owner drafts.
4. Render current identity from Clerk and application fields from the private profile. Keep unsupported coding, study and reward states unavailable. Clear private state on sign-out or account change.

### Verification and traceability

| Coverage | Required proof before acceptance |
| --- | --- |
| FR-001–005, FR-012–014 · SC-001, SC-003 | Existing sign-in and recovery, two users and sessions, concurrent initialization, verified owner-only access. Separately test grants, restrictive policies, wrong issuers, missing gate, revoked unexpired credentials, direct and alternate surfaces. |
| FR-006–011 · SC-002, SC-004, SC-006 | Valid and invalid edits, same-name race, stale revision, no-op, failed saves, all three view projections, keyboard, reduced motion, six widths in both themes, card and demo isolation. |
| FR-015–018 · SC-005 | Environment validation and redaction, timestamp semantics, checked-in migrations and generated types, constraints, clean replay, earlier baseline, recovery and repeat dry run. |

**Test layers.** Vitest covers normalized field boundaries, optional clearing, strict unknown-key rejection, issuer and subject matching, revision handling, timeout reconciliation, DTO minimization and clock boundaries. Component tests cover profile error announcements, keyboard focus, draft lifetime and safe fallbacks. Database tests exercise primary and unique constraints, transaction rollback, effective grants, default denial and both old and new row checks under real non-bypass roles. Run parallel first visits and username races in independent transactions. Playwright verifies application flows with isolated identities. Repeat direct gateway denials with genuine Clerk sessions because simulated claims alone cannot prove external trust.

**First security gate.** Prove native session acceptance and header delivery in the hosted development project with synthetic profiles. Verify fail-closed behavior and absence of credentials from logs. Show both legitimate mediated access and independent database denials. Do this before connecting real student data. A failure blocks rollout and requires design review. No browser fallback or privileged workaround.

**Delivery gate.** Run the complete [validation guide](quickstart.md), including default production build, actual session recovery and relevant UI regressions. Completing this plan does not close [Feature 003](../003-dashboard-shell/tasks.md) T015, T016, T022, T026 or T027. Retain the existing default build restriction as an outstanding baseline issue until reverified.

### Assumptions and outstanding confirmations

- **Confirmed inputs:** native provider support, Clerk-only identity, current repository versions, existing protected routes and the approved profile-only functional scope.
- **Proposed for owner approval:** the extra server credential and independent verifier relation, three narrow invoker operations, post-mount initialization, normalized optional username and bounded preferences. The deployment credential adds a rotation responsibility.
- **Verify before implementation or rollout as applicable:** correct Clerk instances, Supabase project ownership, current schema and exposed resources, PostgreSQL major, server/header compatibility, approved test identities, Vercel scopes, operator access, acceptable backup age and restore time. Preserve unexpected data and return for review if inventory conflicts with this model.
- **Deferred:** historical imports, account retention/deletion policy, avatar uploads, platform sync, reward issuance, preparation records and public visibility. No destructive cleanup without a separately approved policy.

## Complexity Tracking

No constitutional exception requested. One extra operational record and a restrictive gate are proposed because a user-controlled client with an otherwise valid token could skip live verification. A separate preferences table, external service or second authentication system would add scope without resolving this requirement.

## Hosted development decision · 2026-12-22

Run Next.js on localhost against preprocket-dev (cnpohqjrcsawcsgrwskv) only. Pin this origin, the supplied publishable key and the Clerk development issuer independently of request data. No container runtime, local database, second login, Preview or production access. The checked-in CLI configuration is never pushed. Link the verified project with the pinned CLI after interactive operator login.

Prepare SQL, typed access, UI and synthetic tests offline in parallel with provider configuration. Do not enable application traffic until the hosted policies, native integration and header checks have passed. Use an explicit server-only enable switch for verified development. Preserve the existing workspace while disabled. Review migration history, grants, consumers and backups before applying any SQL. Require a target-specific dry run and separate owner approval for each remote change set. Provision the verifier separately. Generate database types against the approved hosted schema after application. Rehearse destructive scenarios only on a separately authorized disposable hosted copy, never by resetting development.

Spec Kit review covers 18 requirements, six outcomes and 24 constrained fields. The hosted decision changes execution order and target, preserving all ownership, revocation, privacy, concurrency and recovery checks. See the [runbook](quickstart.md).
