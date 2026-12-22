# Tasks — Feature 004 · Supabase Integration and Data Foundation

**Branch** `004-supabase` · Hosted development approved 2026-12-22 for preprocket-dev only. T002 covers the extra server credential.

**Inputs** [Specification](spec.md) · [Plan](plan.md) · [Research](research.md) · [Data model](data-model.md) · [Access](contracts/access.md) · [Profile operations](contracts/profile.md) · [Runbook](quickstart.md) · [Constitution](../../.specify/memory/constitution.md)

### Implementation checkpoint · 2026-12-22

Profiles are enabled on preprocket-dev after T002 approval and application of the three approved migrations. The owner manually verified Portfolio editor persistence. Automated editor verification and comprehensive production security checks remain pending. See the [hosted development handoff](quickstart.md#hosted-development-handoff).

## Security architecture review before task approval

**Decision.** Retain native Clerk third-party authentication, a request-scoped server client using the publishable key and ordinary session token, live Clerk verification and owner RLS. Require a separate restriction on which requests can reach profile data. Retain the proposed server credential only for this restriction, subject to T002, T029 and T061. It has no subject, signs no token and cannot authorize any student on its own. No second identity provider, custom JWT, privileged runtime or browser database client.

**Why the restriction is necessary.** FR-014 and Feature 002 FR-006 require a current session even during the lifetime of a previously issued token. [Clerk documents](https://clerk.com/articles/how-to-secure-monitor-and-revoke-user-sessions-with-clerk) that revocation stops renewal while an issued token can still verify locally until expiry, up to 60 seconds by default. Actual lifetime must be measured. [Native Supabase trust](https://supabase.com/docs/guides/auth/third-party/clerk) authenticates that token. An owner policy can still match its subject. A direct Data API caller skips the Next.js check. Neither a shorter lifetime nor removing browser SDK code closes that interval. Direct calls could also bypass profile validation or claim Clerk mirror fields. No reviewed native option guarantees a live Clerk check on every such request.

**Authorization instant.** Every new operation, including retries, requires a fresh successful Clerk session and verified-owner check immediately before dispatch. Once Clerk reports revocation, no subsequent authorization may succeed. A direct request without the server credential fails even before revocation. Requests already authorized and in flight can finish. Discard late results after identity change. This does not cancel committed writes, erase downloaded PNGs or promise instantaneous erasure of offline content. If commit-time cancellation is required, stop and revisit the specification.

| Threat or alternative | Control, trade-off and proof |
| --- | --- |
| Stolen, expired, revoked or wrong-instance session | Verify session, issuer, role, verified primary email, subject and session binding. Fail closed on uncertainty. Check revoked-but-unexpired access through both paths. A stolen still-active session remains a Clerk account risk. |
| Forged owner, stale tab, cross-account row or unsupported fields | Bind form context, derive owner from trusted claims, use invoker operations and both old/new RLS checks. Attempt foreign access with the mediation check satisfied in isolated database tests. |
| Direct SDK, RPC, GraphQL, view, publication or generic proxy | Limit exposure to three named invokers and require mediation at entry and in restrictive RLS. Reject all other paths. An API key intended for publication, CORS or a caller-set boolean cannot establish server mediation. |
| Server credential disclosure | A static credential can be replayed alongside an accepted token. A leak could bypass live checks and protected field validation even though owner RLS remains. Pin destination, reject redirects, strip caller headers, avoid credential logging, store only an operator-provisioned verifier, isolate environments and rehearse disable/rotate/retest. Any leakage blocks use. |
| Provider alternatives | Prefer a supported platform restriction if it can prove equivalent denial on every interface while preserving user RLS. Reconcile the design before changing it. Webhook-only revocation can lag. A database call to Clerk adds network and credential handling. A service-role client can bypass RLS. Neither a second login nor custom session tokens are justified. |
| Operational cost | One server secret and one protected configuration row per environment, coordinated rotation, additional live-check latency, fail-closed outages and hosted redaction tests. Reconsider only with equivalent verified mediation or explicit revision of the access requirements. |

[Supabase request headers](https://supabase.com/docs/guides/api/securing-your-api) document a building block. Applying it to authenticated student requests is a PrepRocket design requiring proof. [PostgreSQL RLS](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) requires testing with actual non-bypass roles. This review establishes necessary conditions, not runtime evidence.

### Ownership invariant for every database operation

| Operation | Required authority and result |
| --- | --- |
| Read | Mediated authenticated subject only. No owner parameter. Return own projection or confirmed absence. A failed policy check never triggers creation. |
| Ensure and mirror refresh | Same subject on insert, conflict, lock, update and return. Derive owner in the database and identity values from freshly verified Clerk data. Never reset preferences. |
| Update application fields | Match current subject and revision, validate permitted fields, enforce existing and resulting owner and return only that owner's projection. No upsert, foreign probe or identity edits. |
| Lists, deletions, ownership transfers, visibility, client achievements and metrics | Deny or leave absent across all interfaces. No generic database operation exposed. |
| Verifier, migrations and recovery | Operator-only maintenance separate from user traffic. No per-student impersonation. Preserve existing owner bindings, policies and counts. No privileged credentials in application paths or behavioral tests. |

## Format and path conventions

Paths are repository-relative. Each task names a file to work on or an evidence destination. `[P]` tasks can run together on separate files **after** their listed prerequisites. `Manual` requires the owner or authorized operator. `Approval` means stop until the exact action and environment are approved. Record only sanitized results, never credentials, identifiers, tokens, real profile content or private screenshots.

The hosted decision supersedes the original local execution order. Offline preparation and mock tests can proceed while pairing is pending. Require T002 before enabling mediation. T056 and T057 precede T058 and any SQL application. Obtain approval for the specific dry run first. Stage checks at each migration boundary where available, otherwise rehearse them on an independently authorized hosted copy. Never reset development. T034 type generation, T038 and T061 live proofs remain required before enabling ordinary traffic. Write tests before the behavior they cover.

## Phase 1 — Repository and dependency setup

**Goal and exit.** Establish the baseline and approve the security design before introducing dependencies. A fresh checkout can reproduce the tool versions without changing authentication behavior.

- [X] T001 Verify branch, worktree, `package.json`, `pnpm-lock.yaml`, `proxy.ts` and `lib/dashboard-user.ts`. Record baseline tests and outstanding Feature 003 T015, T016, T022, T026 and T027 in `specs/004-supabase-foundation/quickstart.md` without changing their status.
- [X] T002 Manual approval — The owner approved the additional server credential for preprocket-dev. Rotation and residual risk checks remain pending under T061.
- [X] T003 Under the local setup authorization verify Node, pnpm, package provenance against `specs/004-supabase-foundation/research.md`. Add only the reviewed Supabase JS and Zod runtime packages and project-local CLI with exact resolved versions in `package.json` and `pnpm-lock.yaml`. Verify frozen installation, peer ranges, CLI version and licenses.
- [X] T004 [P] After T003 initialize CLI configuration once in `supabase/config.jsonc` and ignore generated local state in `.gitignore`. Verify no environment secrets, linked state, dumps or test sessions are tracked and no blanket install-script permission is introduced.
- [X] T005 [P] After T003 document tool prerequisites, account restrictions, test evidence conventions and package notices in `README.md`, `AGENTS.md` and `THIRD_PARTY_NOTICES.md`. Confirm no alternate login or browser Supabase dependency.

## Phase 2 — Manual Clerk and Supabase configuration checkpoint

**Goal and exit.** Isolated trust pairings exist and can be identified without exposing credentials. No production configuration, schema exposure or remote migration.

- [ ] T006 Manual approval — Inventory the isolated hosted development project using `specs/004-supabase-foundation/quickstart.md`. Confirm team, regions, existing consumers, database major, backups, restore objectives and permission to configure only nonproduction resources. Stop on unexpected schema or data.
- [ ] T007 Manual — After T006 activate the native Clerk integration on approved nonproduction instances following `specs/004-supabase-foundation/quickstart.md`. Confirm the domain, issuer and authenticated claim on a renewed session. Keep Google, email, OAuth, DNS and signing settings unchanged.
- [ ] T008 Manual — After T007 register each paired Clerk domain under Supabase Third-Party Auth and record the confirmed hosted database major and pairing in the runbook. Verify project URL and publishable key provenance. No JWT template, secondary account flow, remote DDL or private-schema exposure.
- [ ] T009 Manual — After T008 authorize two isolated identities, independent sessions, test revocation and an isolated hosted recovery rehearsal in `specs/004-supabase-foundation/quickstart.md`. Identify the secret custodian and approved development pairing. No production account or data may be used.

## Phase 3 — Environment configuration and database client foundation

**US2 · P1.** A server operation can dispatch only for the currently verified student. **Independent test:** simulate configuration, identity, redirect and account-switch failures. Observe zero unauthorized outbound calls.

- [X] T010 [P] [US2] Add `tests/unit/profile-env.test.ts` for missing variables, wrong deployment pair, mismatched origin or issuer, malformed gate, secret exposure and HTTP rejection.
- [X] T011 [P] [US2] Add `tests/unit/profile-client.test.ts` for per-request isolation, mismatched email verification, session/subject mismatch, expired or revoked status, token acquisition failure, redirect refusal, header substitution and fresh checks on retries.
- [X] T012 [US2] After T010 define the development runbook placeholders in `.env.example` and validate them in `lib/supabase/env.ts`. Use an approved environment-to-origin and issuer allowlist independent of incoming requests. Fail closed without exposing values.
- [X] T013 [US2] After T011 reuse the protections in `lib/dashboard-user.ts` for every server operation. Return a minimal verified context with identity source version and session binding. Keep account controls and existing denial and recovery flows working.
- [X] T014 [US2] After T012–T013 create `lib/supabase/server.ts` using the native request token callback, publishable key, fixed API schema and approved server-only headers. Constrain origin and operation names. Forbid redirects, shared caches, user-provided headers, background token management and implicit replay.
- [ ] T015 [US2] Manual — After T012 provision separate nonproduction gate credentials through approved secret storage and ignored `.env.local`. Follow `specs/004-supabase-foundation/quickstart.md`. Keep only non-secret setup status in evidence. Do not provision database rows yet.
- [ ] T016 [US2] After T014–T015 run `tests/unit/profile-env.test.ts` and `tests/unit/profile-client.test.ts`. Check that mismatches suppress dispatch, successful calls use the matching session and no server configuration crosses the client boundary.

## Phase 4 — Version-controlled database migrations, constraints and indexes

**US1/US2 · P1 and US4 · P2.** A minimal empty schema can be created safely. **Independent test:** approved hosted replay, constraint and catalog assertions. Application access stays denied until Phase 5.

The entity names below are schema-qualified. For the operational fields in [data-model.md](data-model.md), `private.profile_access.id` denotes the fixed singleton key, `environment` the environment label, `issuer` the exact expected Clerk issuer and `verifier` the binary credential verifier. The canonical definitions apply if T002 approves the gate.

- [ ] T017 [P] [US1] Write `supabase/tests/database/profiles.test.sql` covering every profile field, defaults, username normalization and uniqueness, array boundaries, time zones, private visibility, immutable creation time, revision, index inventory and no-op updates. Separate catalog checks from user-role behavior.
- [ ] T018 [P] [US2] Write `supabase/tests/database/access_config.test.sql` covering the singleton, malformed verifier, missing configuration, denied operator writes by students, forced RLS and initial default denial.
- [X] T019 [US1] After T017–T018 create `supabase/migrations/20261221000100_profile_foundation.sql`. Create private and API schema boundaries with no default access and forced RLS from creation. Implement [data-model.md](data-model.md) `private.profiles.clerk_user_id`, `private.profiles.display_name`, `private.profiles.avatar_url`, `private.profiles.identity_updated_at`, `private.profiles.username`, `private.profiles.visibility`, `private.profiles.revision`, `private.profiles.created_at` and `private.profiles.updated_at` including owner and canonical username indexes. No duplicate account or artificial foreign key.
- [X] T020 [US1] After T019 complete `supabase/migrations/20261221000100_profile_foundation.sql` for [data-model.md](data-model.md) `private.profiles.bio`, `private.profiles.location`, `private.profiles.institution`, `private.profiles.education`, `private.profiles.github_url`, `private.profiles.linkedin_url`, `private.profiles.website_url`, `private.profiles.skills`, `private.profiles.target_companies`, `private.profiles.placement_goal` and `private.profiles.time_zone`. Add trusted checks, normalization boundaries and material-change timestamp handling. No future domain tables.
- [X] T021 [US2] After T020 finish `supabase/migrations/20261221000100_profile_foundation.sql` for [data-model.md](data-model.md) `private.profile_access.id`, `private.profile_access.environment`, `private.profile_access.issuer` and `private.profile_access.verifier`. Force RLS, revoke default privileges and leave configuration empty. Never embed a real verifier or credential.
- [ ] T022 [US4] After T021 replay `supabase/migrations/20261221000100_profile_foundation.sql` in the separately authorized hosted copy. Run T017–T018 including separate foundation-only no-grant assertions, CLI lint and repeated migration checks. Confirm zero pending reapplications and no student grants. Record migration history in `specs/004-supabase-foundation/quickstart.md`.

## Phase 5 — Row Level Security and authorization

**US2 · P1.** Database enforcement is independent of UI behavior. **Independent test:** with the gate satisfied, B cannot access A. Without it, even A cannot access A. No elevated credentials for student operations.

- [ ] T023 [P] [US2] Define the allow/deny matrix in `supabase/tests/database/profile_rls.test.sql` for anonymous, A, B, malformed claims, role, issuer, subject, session, gate and environment. Include old/new row checks and denied transfer, delete and list paths.
- [ ] T024 [P] [US2] Define `supabase/tests/database/profile_grants.test.sql` for role membership, ownership, default privileges, schema usage, column grants, forced RLS, function execution, verifier isolation and absence of alternative elevated paths.
- [X] T025 [US2] After T023–T024 implement the private no-argument invoker check in `supabase/migrations/20261221000200_profile_authorization.sql` per `specs/004-supabase-foundation/contracts/access.md`. Deny null, duplicate, missing, malformed or inconsistent inputs. Use fixed search paths and narrowly permitted verifier reads with no policy recursion.
- [X] T026 [US2] After T025 add the mandatory restrictive mediation policy and permissive owner SELECT, INSERT and UPDATE policies to `supabase/migrations/20261221000200_profile_authorization.sql`. Require both existing and resulting ownership where applicable. Allow only invoker-required column rights. No owner change, delete, general execution, elevated role or schema creation.
- [ ] T027 [US2] Manual — After applying T026 to the approved hosted project and confirming default denial, provision only the development verifier record as an operator using `specs/004-supabase-foundation/quickstart.md`. Confirm exactly one matching configuration and deny mismatched or absent configuration. Keep maintenance credentials outside the app.
- [ ] T028 [US2] After T027 run `supabase/tests/database/profile_rls.test.sql` and `supabase/tests/database/profile_grants.test.sql` under real non-bypass roles. Verify owners can access only permitted rows and grants are minimal. Inspect catalog coverage and reject any indirect alternate user-data path.
- [ ] T029 [US2] After T028 record the hosted policy decision in `specs/004-supabase-foundation/contracts/access.md`. Require independent owner isolation and gate denial before enabling calls. Mark actual gateway and hosted revocation proof outstanding until T038 and T061.

## Phase 6 — Persistent user profile initialization and management

**US1/US3/US2 · P1 and US4 · P2.** One private profile survives concurrent first visits, authorized edits and recovery. **Independent test:** exercise the three operations without a UI, verify one owner per result, one winning handle claim and zero partial writes.

- [ ] T030 [P] [US1] Add `supabase/tests/database/profile_initialization.test.sql` and `tests/unit/profile-initialization.test.ts` for absent versus denied reads, identity refresh ordering (newer equal values, delayed intermediate values, equal-version conflict and avatar removal), owner-only return projections, duplicate calls and preference preservation.
- [ ] T031 [P] [US3] Add `supabase/tests/database/profile_update.test.sql` and `tests/unit/profile-validation.test.ts` for strict input boundaries, canonical name races, unsafe links, Unicode, duplicate lists, invalid time zones, stale revisions, rollback, no-op edits and uncertain save reconciliation.
- [X] T032 [US1] After T030 implement `api.read_my_profile` and `api.ensure_my_profile` in `supabase/migrations/20261221000300_profile_operations.sql`. Check mediation explicitly before absence, derive the owner, use the conflict and subsequent locked read rules in `specs/004-supabase-foundation/data-model.md`, preserve preferences and return only the authorized projection. Deny execution by default.
- [X] T033 [US3] After T031–T032 complete `supabase/migrations/20261221000300_profile_operations.sql` with `api.update_my_profile`. Check caller, revision, editable fields and ownership atomically. Return safe conflict outcomes. Grant authenticated execution only for the three approved API invokers. Audit function overloads, fixed search paths and column grants.
- [ ] T034 [US1] After T033 and approved hosted application, run the final-schema database suite without foundation-only assertions and generate `lib/supabase/database.types.ts` from the API and private schemas. Verify function arguments and results, reject empty output, require repeat generation to match, and keep generated types behind the server boundary.
- [ ] T035 [P] [US1] Use read and ensure operations in `lib/supabase/server.ts` and `features/profile/actions.ts`, then verify against T034 generated types. Return explicit state, allow identity reconciliation only from fresh Clerk data, and never interpret a failure as absence.
- [ ] T036 [P] [US3] Implement strict Zod input and output validation in `features/profile/validation.ts` following `specs/004-supabase-foundation/data-model.md`. Reject unrecognized fields, invalid normalization, unsafe URLs and oversized inputs. Verify parity against T031 after approval to run database checks.
- [ ] T037 [US3] After T035–T036 implement authorized mutations in `features/profile/actions.ts` using `specs/004-supabase-foundation/contracts/profile.md`. Recheck session and bound form context, reject cross-origin or stale submissions, limit repeated conflict attempts, reconcile unknown outcomes and return only safe statuses and field errors.
- [ ] T038 [US2] After T037 confirm only `api` is exposed for profiles in the hosted Data API settings and run all T030–T031 tests. Exercise the hosted gateway in `tests/integration/profile-access.test.ts` with actual isolated Clerk sessions. Require mediated owner success and direct denial with the same active token, forged headers and a revoked unexpired token. Apply the independent revocation and duplicate-header checks in contracts/access.md. Assert no identity leakage or elevated fallback. Keep ordinary traffic disabled if the proof fails.
- [ ] T039 [P] [US4] After T034 verify all three migration files through fresh setup and repeat application in a separately authorized hosted copy. Document verifier reprovisioning, type drift checks and safe recovery steps in `supabase/README.md`. Ensure no secret appears in schema history.

## Phase 7 — Dashboard, Portfolio and PrepRocket Card integration

**US1/US3/US2 · P1.** Existing private views show consistent owner data without redesign. **Independent test:** save a goal, change skills and reopen each destination in another session. Verify known empty states, cancellation and account switching.

- [ ] T040 [P] [US1] Add `tests/components/profile-workspace.test.tsx` for all three direct entries, real pending, confirmed absence, partial, failed and recovered states, preload with no write, interrupted hydration, deduplicated mount, safe next-mount recovery and current Clerk identity.
- [ ] T041 [P] [US3] Add `tests/components/profile-editor.test.tsx` for editing, clearing, keyboard focus, accessible errors, cancel, success, stale drafts, concurrent claim conflicts and retry behavior.
- [X] T042 [US1] After T040 implement minimal projection mapping in `features/profile/projections.ts`. Adapt existing `features/dashboard/model.ts` and `features/portfolio/model.ts` contracts without exposing raw records or fabricating preparation, coding or reward data.
- [ ] T043 [US1] After T042 wire `app/(protected)/dashboard/workspace.tsx` and `features/profile/reconcile.tsx`. Preserve Suspense and the session guard. Render read-only, reconcile only on verified mount, pass goal and companies to the existing Dashboard and fresh identity to all routes. Verify one normal profile read and no render-time write.
- [ ] T044 [US3] After T041 and T043 connect `features/portfolio/private.tsx`, `features/portfolio/profile.tsx` and `features/profile/editor.tsx` to owner projections and actions. Provide the focused edit/save/cancel interaction only, preserve Clerk-managed controls and discard drafts after an identity change.
- [ ] T045 [US3] After T044 adapt `features/portfolio/draw-card.ts` and `features/portfolio/card.tsx` to the permitted projection. Verify both variants, skill limit, target companies, approved avatar behavior, private PNG export and error fallback. No personal links, private text, account IDs or new sharing controls in exports.
- [ ] T046 [US2] After T045 verify `app/(protected)/dashboard/session-view.tsx` and `tests/e2e/dashboard.spec.ts` clear old results, draft, pending export and object URLs on owner change, sign-out or recovery. Reject late responses. Check `features/home/preview.tsx` receives only the offline fixture image and performs no profile access.

## Phase 8 — Security testing, two-account isolation and regression testing

**US1–US3 · P1 and US4 · P2.** Reproduce every hosted development acceptance scenario with isolated records. **Independent test:** run the [acceptance exercise](quickstart.md) from a verified hosted development environment using a nonprivileged application client. Record the expected and actual results separately.

- [ ] T047 [P] [US1] Run independent concurrent requests in `tests/integration/profile-concurrency.test.ts`. Confirm absence for fresh test owners separate from T038. For each of two owners issue 20 simultaneous first visits across all three routes and five retries. Require exactly one private profile per owner, consistent returned identity, no duplicate errors or overwritten edits, unchanged timestamps on repeat and zero prefetch writes.
- [ ] T048 [P] [US3] In `tests/integration/profile-edits.test.ts` test two sessions per account, simultaneous normalized username claims, stale updates, invalid mixed changes, clearing and lost responses. Require exactly one claim winner, no partial saves, safe conflict messages, and confirmed changes visible in each applicable view after reload.
- [ ] T049 [US2] After T047–T048 extend `tests/integration/profile-access.test.ts` with anonymous, unverified, expired, wrong-issuer, wrong-environment, owner A, B and role failures. Exercise reads, lists, insert, mirror spoofing, update, reassignment, deletion, privilege, visibility, statistic, XP and award attempts through direct and mediated paths. Require no disclosure or unauthorized change.
- [ ] T050 [US2] After T049 exercise `tests/e2e/profile-session.spec.ts`. Revoke after obtaining a valid token and prove denial before expiry, including forced retries. Check the documented limits of still-active sessions, account switches, Back, cross-tab sign-out, stale forms, delayed responses, recovery and Clerk outages. Use isolated sessions and disable private traces, videos and screenshots.
- [ ] T051 [US3] After T050 run `tests/e2e/profile-workspace.spec.ts` for save, cancel, keyboard correction, focus, private profile updates, disconnected profile service and partial data. Require one retry to reconcile after restoration, no false success or re-registration, and usable account controls during profile-only failures.
- [ ] T052 [US4] After T051 rehearse disposable clean setup, earlier synthetic baseline, interrupted upgrade, forward correction and authorized isolated restore per `supabase/README.md`. Verify every expected owner, row, preference, UTC instant, local-date interpretation, index, grant, RLS rule, verifier pairing and type projection. No production input.
- [ ] T053 [US4] After T052 run `pnpm lint`, `pnpm typecheck`, `pnpm exec vitest run`, CLI lint and database tests, generation comparison, `pnpm build` the complete Chromium suite from `playwright.config.ts`, `pnpm test:integration` and `pnpm test:profile` with the expected file and test counts from the runbook. Record actual results in `specs/004-supabase-foundation/quickstart.md`. A substitute build cannot close a failed default build gate.
- [ ] T054 [US3] After T053 review `tests/e2e/dashboard-shell.spec.ts`, `tests/e2e/accounts.spec.ts` and `tests/e2e/home.spec.ts` at 320, 390, 768, 1024, 1440 and 1920 pixels in both themes with reduced motion. Verify sign-in, recovery, independent scroll, drawer, branding, profile menu, keyboard, both card exports and unchanged public demo. Compare requests, bundle size and latency to T001. Keep Feature 003 approvals separate.

## Phase 9 — Hosted environment validation and production readiness

**US4 · P2 with US2 · P1 security proof.** Demonstrate isolated hosted parity before any production decision. **Independent test:** an authorized operator can identify the exact target, reproduce dry runs, prove denial outside the server path, recover safely and present a release decision with no production mutation.

- [ ] T055 [US4] After Phase 8 reconcile permission inventory, migrations, generated types, hosted development evidence and outstanding release gates in `supabase/README.md`. Do not proceed with unresolved security, build or migration failures.
- [X] T056 [US4] Owner approved linking and inspecting preprocket-dev only. Reference and supplied key verified against the project endpoint. No permission to mutate the database.
- [X] T057 [US4] Verified CLI link, inspected hosted catalogs and migration history and previewed all three development migrations. See [inventory and preview](quickstart.md#t057-hosted-inventory-and-preview--2026-12-22). No applied migrations or conflicting objects. Restore point unconfirmed.
- [X] T058 [US4] The owner approved the three previewed migrations for preprocket-dev only.
- [X] T059 [US4] Applied the approved migrations. The repeat dry run showed zero pending migrations. Grants and owner RLS checks passed. The private schema remains hidden.
- [ ] T060 [US4] Obtain separate approval for development verifier provisioning and API exposure. No Preview deployment or production access.
- [ ] T061 [US2] After T060 repeat T038, T049 and T050 against the approved hosted environment via `tests/integration/profile-access.test.ts`. Verify header delivery, direct denial, independent ownership, revocation before expiry, alternate paths, missing verifier and authorized disable/rotate/retest. Require zero server secrets in the browser and no credentials retained in logs, monitoring or artifacts. Stop on any uncertainty.
- [ ] T062 [US4] After T061 repeat T047–T048 and T051 on isolated hosted data. Record hosted parity, recovery evidence, approved restore time and data-loss limits, CLI and runtime versions and remaining issues in `supabase/README.md`. Confirm all six acceptance outcomes before recommending production.
- [ ] T063 Manual approval — After T062 prepare a production-only decision record in `specs/004-supabase-foundation/quickstart.md`. Require explicit owner approval before changing Clerk, Supabase, trust credentials or Vercel production configuration. Require separate authorization before remote connection and again after reviewing a fresh production-target dry run before any production migration. No production action in this task.
- [ ] T064 After documenting the T063 decision assemble the final evidence and handoff in `README.md` and `specs/004-supabase-foundation/quickstart.md`. Recheck the constitution, documentation, privacy review and open Feature 003 evidence. Record any pending approvals and stop. Production operations, destructive repair, commit, push, merge and deployment each remain outside this task list without explicit permission.

## Dependencies & execution order

**Phase graph.** Setup → parallel hosted pairing and offline implementation → inventory and dry run → approval → hosted schema checks and provisioning → synthetic verification → normal development use. Preview and production are outside this authorization.

**Story graph.** US2 authorization foundation → US1 private profile → US3 personal edits. US4 establishes recovery evidence alongside each database increment. US1, US2 and US3 converge on US4 hosted readiness, with T061 independently required. The requested nine phases split stories into verifiable increments. No lower-priority operational work waives a P1 security condition.

| Story | Independent completion evidence | Parallel examples once prerequisites pass |
| --- | --- | --- |
| US1 — Return to one workspace | T030, T040, T047. One profile each and repeatable safe initialization. | T017 with T018, T035 with T036 |
| US2 — Control private access | T023–T029, T038, T049–T050, T061. Denial before expiry and independent owner enforcement. | T010 with T011, T023 with T024 |
| US3 — Personalize preparation | T031, T041, T048, T051, T054. Confirmed changes survive two sessions without identity leakage. | T030 with T031, T040 with T041 |
| US4 — Recover safely | T022, T039, T052, T055–T062. Recovery preserves data and permissions. | T039 with T035 on an independent stack. T004 and T005 prepare separate operational files. Serialize reset, restore and remote operations. |

## Implementation strategy

**MVP first.** Prove the private profile read and ensure path for US1 together with the mandatory US2 access controls. Use synthetic development data only. Do not ship a partial access boundary. Add US3 editing, integrate existing projections and complete US4 recovery and hosted validation before recommending release.

### Evidence mapping

| Requirement | Implementation and verification tasks |
| --- | --- |
| FR-001 | T013, T043, T046, T050, T054 |
| FR-002 | T011, T013, T019, T026, T049 |
| FR-003 | T030, T032, T035, T040, T043, T047 |
| FR-004 | T019, T030, T032, T035, T043 |
| FR-005 | T023–T028, T033, T049 |
| FR-006 | T037, T041, T044, T051 |
| FR-007 | T017, T020, T031, T036–T037 |
| FR-008 | T017, T019, T031, T048 |
| FR-009 | T040, T042–T045, T054 |
| FR-010 | T035, T037, T040–T041, T046, T050–T051 |
| FR-011 | T014, T046, T049, T054, T061 |
| FR-012 | T007–T008, T013–T014, T038, T061 |
| FR-013 | T019, T021, T023–T029, T033, T049 |
| FR-014 | T002, T011–T016, T025–T029, T038, T050, T061 |
| FR-015 | T004, T006–T016, T056–T063 |
| FR-016 | T017–T024, T034, T039, T052–T053 |
| FR-017 | T017, T019–T020, T031, T052 |
| FR-018 | T022, T039, T052, T055–T064 |
| SC-001 | T047, T062 |
| SC-002 | T048, T062 |
| SC-003 | T028, T038, T049, T050, T061 |
| SC-004 | T051, T062 |
| SC-005 | T052, T062 |
| SC-006 | T041, T051, T054 |

**No scope expansion.** Do not redesign public or private UI, configure a second identity system, create future platform or learning tables, synchronize coding accounts, issue rewards, collect external credentials or enable public sharing. Approval of these tasks alone authorizes none of the manual actions.
