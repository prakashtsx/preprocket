# Feature 004 setup and validation guide

### T001 baseline

Branch `004-supabase` started at `826ea45` with only the Feature 004 documents
untracked. Node 26.13.1 and pnpm 12.16.1. ESLint and strict TypeScript passed.
Vitest passed 51 tests in 14 files. Existing protection includes the dashboard
route matcher and active session, owner and verified primary email checks.
Feature 003 T015, T016, T022, T026 and T027 remain open, including outstanding
visual, live-account and default build evidence. No hosted checks were run.

## 1. Hosted development only

Run Next.js at http://localhost:3000. Use the isolated **preprocket-dev** project `cnpohqjrcsawcsgrwskv` exclusively. The pinned CLI is already initialized. Never start a database, reset the project, push CLI config or use production. On 2026-12-22 the project settings check returned 200 and the expected reference. This verifies routing and the publishable key only.

1. Use the existing Clerk development instance with [native Supabase integration](https://dashboard.clerk.com/setup/supabase). Activate it, copy the development domain and add Clerk in [Third-Party Auth](https://supabase.com/dashboard/project/cnpohqjrcsawcsgrwskv/auth/third-party). Renew a synthetic session and verify issuer, subject, session and authenticated role. Preserve Google, email and existing login behavior. No JWT template or Supabase login.
2. Use ignored `.env.local`. Keep NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY unchanged. Set NEXT_PUBLIC_SUPABASE_URL to https://cnpohqjrcsawcsgrwskv.supabase.co and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to its publishable key. Set PREPROCKET_DATA_ENV to development and PREPROCKET_CLERK_ISSUER to the exact HTTPS issuer. Keep the secret Clerk key and PREPROCKET_PROFILE_GATE server-only. Generate the latter once after T002 from 32 random bytes in lowercase hexadecimal. Leave PREPROCKET_PROFILE_ENABLED unset until verification. Never send credentials in chat or include them in reports.
3. Authenticate in your terminal using the browser flow. Keep codes in the terminal. The optional read-only project MCP uses separate OAuth. Check project name, reference, operator, region, database major, existing consumers, schema, grants, backups and recovery objectives. Stop on drift or unexpected data.

## 2. Link and preview only

```sh
pnpm exec supabase config validate
pnpm exec supabase login
pnpm exec supabase link cnpohqjrcsawcsgrwskv
pnpm exec supabase migration list --remote=cnpohqjrcsawcsgrwskv
pnpm exec supabase db push --remote=cnpohqjrcsawcsgrwskv --dry-run --skip-vault
```

Stop here. Compare the pending files and request explicit approval before applying the reviewed change set. Never include seed data, roles or unrelated migrations. After approved application repeat history and dry run, require zero pending migrations and inspect actual policies, grants and functions. Generate types twice with `pnpm exec supabase gen types --remote=cnpohqjrcsawcsgrwskv --lang typescript --schema api,private`. Review nonempty matching output before adopting it in lib/supabase/database.types.ts.

## 3. Provisioning and recovery

Require separate approval for exposing only api and provisioning the private verifier. Keep private off all exposure and search lists. As operator store only the SHA-256 digest of the exact UTF-8 encoded gate text without a newline, the expected issuer and development environment. Verify denial before provisioning and prove isolation with synthetic identities before enabling profile traffic. Inspect logs for header redaction. On leakage disable access, rotate both sides and repeat verification.

Rehearse fresh setup, upgrade, interruption and restore on a separately approved hosted copy with synthetic records. Never reset development. Stop writes on failure, verify backups, compare history and counts and review a forward correction. Restore only with authorization, re-pair and retest restrictions before resuming.

## 4. Acceptance exercise

Use two approved test identities A and B with two sessions each. Keep credentials, auth state, traces, screenshots, videos, browser downloads and test identities out of Git. Disable Playwright tracing for private tests even on failure. Run these checks after implementation against isolated data only.

```sh
pnpm lint
pnpm typecheck
pnpm exec vitest run
pnpm build
pnpm exec next start --hostname localhost --port 3000
```

In a separate terminal against the local production server at port 3000 run `pnpm exec playwright test --project=chromium`. Use the complete suite because the existing `test:e2e` shortcut does not include all workspace tests. Run the hosted policy checks under approved synthetic roles. Use no screenshots, traces, videos or saved login state.

After explicit approval to perform synthetic writes, use two distinct, verified Clerk development accounts whose operator-controlled private metadata contains `preprocketSynthetic: true`. Supply their IDs only in ignored settings as PREPROCKET_SYNTHETIC_A and PREPROCKET_SYNTHETIC_B. The tests create short-lived sign-in tickets or development sessions. Never use real accounts. Keep the server restricted to localhost. During this rehearsal only, set PREPROCKET_PROFILE_ENABLED=true in the test processes and the isolated app. Disable again before general use until all access checks pass.

Start with fresh synthetic owners for concurrency. Choose other synthetic owners for access and edits. The concurrency check intentionally requires absent rows. Never delete records to rerun it.

```sh
PREPROCKET_TEST_TARGET=development pnpm test:integration profile-concurrency
PREPROCKET_TEST_TARGET=development pnpm test:integration profile-access profile-edits
PREPROCKET_TEST_TARGET=development pnpm test:profile
```

Review the rollback-only SQL scripts in supabase/tests/database before any authorized execution. The ownership rehearsal requires empty tables before provisioning. The grants and denial tests inspect the final schema. The SQL scripts and session fixtures do not replace the full live matrix below. Check executed counts, never count missing suites or skipped tests as passing. Follow the [access contract](contracts/access.md) for revocation before expiry.

| Scenario | Exercise and required result |
| --- | --- |
| First access | Issue 20 concurrent first visits per owner across all three routes, then five retries. Exactly one row each. Repeating reads preserves timestamps and preferences. Prefetch alone creates none. |
| Identity and editing | Change trusted identity, clear optional fields and reload from a second session. Verify focus, cancel, consistent projections and no leakage to Home or Card. Claim the same normalized name simultaneously. One owner wins, no partial change for the other. |
| Independent policy proof | As real non-bypass database roles, exercise authenticated A and B and anonymous callers with controlled test claims. Check independent RLS denial for foreign read, insert, update, reassignment, deletion and mass changes even with a valid test gate. Confirm all restricted columns and alternate paths are closed. |
| Live access | In the isolated hosted development project use the native integration. Compare mediated owner success with direct Data API denial using the same valid token, missing or incorrect gate, wrong environment and spoofed owner. Revoke a session and repeat before token expiry. No data or mutation. Check unverified email, expired token, Back, account switch and delayed responses. |
| Recovery | Fail profile reads, delay writes, lose an acknowledgement and submit stale drafts. No accidental initialization, incorrect confirmation or overwrite. One retry after restoration reconciles state. Account controls remain usable when only profile storage fails. |
| Regression | Exercise Google and email, loading and timeout recovery, sign-out, shell, keyboard editing, focus, reduced motion, PNG export, blocked avatar and public demo separation. Review 320, 390, 768, 1024, 1440 and 1920 widths in both themes. |
| Rollout | Verify invalid configuration fails closed, inspect build output and logs for leakage, repeat fresh and upgrade rehearsals, recovery and drift checks. Record actual evidence and blocked tests separately. |

## Implementation evidence · 2026-12-22

- The pinned CLI validated config.jsonc. The development URL accepted the supplied publishable key and returned the expected reference. Initial CLI attempts required account login. See the subsequent link and dry run below. The read-only project MCP entry still needs OAuth.
- Lint, strict TypeScript, git diff whitespace checks and 96 offline tests in 22 files passed. Three hosted integration checks and two profile browser checks were discovered only. The security approval, native pairing, synthetic identities, SQL execution, type generation and hosted acceptance matrix remain open.
- The sandboxed Next build stalled. The default production build passed outside that sandbox. Starting the server with the numeric loopback hostname caused HTTP 500 responses. The first browser run was interrupted after 16 failures. Starting with localhost returned HTTP 200, and all 57 existing Chromium regression tests passed with profile traffic disabled. This does not establish signed-in profile behavior.

### Connection follow-up · 2026-12-22

The owner reported completing CLI sign-in and Clerk setup. The project settings returned HTTP 200 with the expected project reference. Clerk discovery returned HTTP 200 with the exact configured issuer, and signing keys were available. Anonymous API schema discovery returned HTTP 401. These checks do not prove the native trust pairing or RLS. No user records were requested.

After the operator completed CLI authentication, the pinned CLI linked the approved reference to preprocket-dev. The ignored link metadata matches the project name and reference. The [CLI base project label](https://github.com/supabase/cli/blob/v3.7.0/apps/cli/src/command-internal/target/target-identity.ts) is production for this standalone development project. The owner designated this exact reference for development only. No other target was used.

### T057 hosted inventory and preview · 2026-12-22

- Read-only inventory confirmed PostgreSQL 17 in eu-west-1, the three expected roles and the JSONB identity helper. Found zero conflicting schemas, public relations, public routines, public publication entries or elevated anonymous/authenticated roles. No remote migration versions were present.
- The Data API exposes public and graphql_public. Neither api nor private is exposed. Do not push CLI configuration. The configuration diff did not confirm the third-party provider. Live token acceptance and owner isolation remain open.
- The CLI reported WAL backups enabled, no listed backups, no confirmed restore point and point-in-time recovery disabled. Do not assume a restorable backup. Confirm this is an isolated development project with no existing consumers before applying the baseline. Recheck target, inventory and pending versions at application time. On failure keep traffic disabled, preserve history and review a forward correction. Never reset.
- The explicit remote dry run with Vault changes skipped returned exactly the three files below, zero seed files and zero role files. It did not execute SQL. Fifteen focused offline checks passed. No application, exposure, provisioning or live user test is authorized by the preview.

| Version | File | Proposed change |
| --- | --- | --- |
| 20261221000100 | profile_foundation.sql | Create the private and api schemas, two private tables, constraints, trigger and default denial |
| 20261221000200 | profile_authorization.sql | Add the server check, owner policies and limited grants |
| 20261221000300 | profile_operations.sql | Add the private projection and three invoker routines |

### Hosted development handoff

The owner approved T002 and the three migrations above for preprocket-dev. All three were applied and the repeat dry run showed zero pending migrations. The API schema is exposed, the private schema remains hidden and the server verifier is provisioned. Profiles are enabled in local development with Clerk authentication and owner RLS.

Three hosted integration checks passed. The owner manually confirmed that a saved placement goal persists after navigating away and reopening the Portfolio editor. Automated verification of the updated locator remains pending because the browser run did not complete. The webpack production build passed. The latest Turbopack attempt was blocked by local port permissions.

Comprehensive security and recovery checks remain pending before production release.
