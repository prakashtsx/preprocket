# Phase 0 — Supabase foundation research

Reviewed 2026-12-21 for [Feature 004](spec.md). Confirmed means documented by the provider or observed in this checkout. Proposed decisions require plan approval. No instance, credential or deployed runtime was inspected. No package was installed.

## 1. Identity and the revocation interval

**Confirmed.** [Clerk's guide](https://clerk.com/docs/guides/development/integrations/databases/supabase) describes the authenticated role claim, string subject and session-token callback. [Supabase's Clerk guide](https://supabase.com/docs/guides/auth/third-party/clerk) supports standalone Clerk and deprecates the old template integration. These features authenticate requests without copying user records. [Clerk's session guidance](https://clerk.com/articles/how-to-secure-monitor-and-revoke-user-sessions-with-clerk) explains why a locally valid token can outlast revocation.

**Decision and rationale.** Keep the existing live session and verified primary email checks, then pass the ordinary Clerk session token through Supabase JS `accessToken`. Require verified issuer, `sid`, `sub` and authenticated role. Bind each dispatch to that same checked session. Use the verified subject as exact text throughout. Clerk owns identity metadata. The application owns education, goals and other preferences.

**Alternatives considered.** A custom JWT template, parallel Supabase login or matching UUID identity violates the requirements. A second browser client would allow requests outside the existing server guard. Signed tokens and ownership checks alone cannot prove current session status.

## 2. Enforcing server mediation without bypassing RLS

**Confirmed.** [Supabase API security](https://supabase.com/docs/guides/api/securing-your-api) documents checking an additional request key. [Supabase JS initialization](https://supabase.com/docs/reference/javascript/initializing) supports custom headers. [PostgREST request settings](https://docs.postgrest.org/en/stable/references/transactions.html) expose lowercased header names in the request transaction. [Supabase API keys](https://supabase.com/docs/guides/api/api-keys) distinguish publishable and elevated credentials. [PostgreSQL row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) and [policy composition](https://www.postgresql.org/docs/current/sql-createpolicy.html) distinguish ownership, bypass roles and restrictive versus permissive policies.

**Decision and rationale.** Add a high-entropy, environment-specific server credential to the existing session-authorized request. Check its verifier and exact issuer in a private invoker helper, both at RPC entry and as a restrictive policy alongside permissive owner rules. Store only a digest in a small, operator-controlled configuration relation. The extra credential grants no standalone identity and cannot turn off RLS. This combines documented primitives into a PrepRocket design. It is not a provider feature that checks revocation automatically.

**Alternatives considered.** Client-set flags and origin checks offer no secret. A service key or table-owner connection would undermine isolation. A Vault reader with broad decrypted-secret access introduces unnecessary privileges. A database callback to Clerk would add outbound infrastructure and require handling a second sensitive credential in PostgreSQL. See the [access contract](contracts/access.md) for the specific trust assumptions and mandatory stop conditions.

## 3. Database contract and concurrency

**Decision.** Expose only three security-invoker functions via a dedicated Data API schema. Keep relations in a non-exposed schema. Use explicit grants and forced RLS. Make owner initialization conflict-safe, serialize conditional changes and reject outdated versions. Use one normalized username with a database uniqueness guarantee. Keep bounded lists on the profile. Separate platform and study history later.

**Rationale.** [Custom schemas](https://supabase.com/docs/guides/api/using-custom-schemas) limit exposure. [Database functions](https://supabase.com/docs/guides/database/functions) require careful default execute permissions. [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) and [PostgreSQL conflict handling](https://www.postgresql.org/docs/current/sql-insert.html) support ownership and race-safe creation. Do not copy broad example grants. The subject is the only lookup needed for ordinary reads.

**Alternatives considered.** A read-then-insert check races. Blind upserts could erase preferences. Exposing mutable tables makes field restrictions harder to review. Separate preference, platform, achievement and event tables have no current independent lifecycle.

## 4. Next.js integration

**Decision.** Use a request-scoped server-only data layer, a read-only dynamic render behind existing Suspense and explicit POST Server Actions. After the verified workspace mounts, reconcile a confirmed absent profile or changed verified identity. Recheck live identity inside every action. Never use a GET, prefetch or render to write.

**Rationale.** [App Router data security](https://nextjs.org/docs/app/guides/data-security), [mutation guidance](https://nextjs.org/docs/app/getting-started/mutating-data) and [authentication with Cache Components](https://nextjs.org/docs/app/guides/authentication-with-cache-components) agree with the installed `next/dist/docs/app` guides. The repository enables Cache Components and partial prefetch. Keep private data out of shared caches and expose only view-specific fields.

**Alternatives considered.** Initializing in a layout can miss subsequent access checks. A signup webhook misses pre-existing accounts and adds retry and signature handling. A general browser data endpoint creates an unnecessary authorization surface.

## 5. Compatibility and operations

| Observed or proposed | Evidence and decision |
| --- | --- |
| Installed Node 26.13.1, pnpm 12.16.1, Next 16.5.1, React and React DOM 19.3.1, Clerk Next.js 7.15.1, Clerk UI 1.47.6 | Installed Next and Clerk require Node 20.9 or newer. Clerk's Next peer range includes 16.5.1. Retain the installed stack. Verify the actual [Vercel Node runtime](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) before release. Target 26.x. |
| Proposed `@supabase/supabase-js` 2.120.1 | [Tagged MIT manifest](https://github.com/supabase/supabase-js/blob/v2.120.1/packages/core/supabase-js/package.json) requires Node 22 or newer. Use server-side JS only. No Supabase cookie/session helper. |
| Proposed Zod 4 | [Official requirements](https://zod.dev/) cover strict TypeScript 5.5+. Installed TS 5.9.3 is strict. Pin the resolved stable 4.x patch and retain MIT notices. |
| Proposed dev-only Supabase CLI 3.7.0 | [Tagged CLI manifest](https://github.com/supabase/cli/blob/v3.7.0/apps/cli/package.json), [CLI setup](https://supabase.com/docs/guides/local-development/cli/getting-started), [configuration formats](https://supabase.com/docs/guides/local-development/cli/config-formats). MIT. Use the project-local package and platform binary. Docker executable exists. Daemon, image access and resources remain unverified. |
| Existing Vitest 5.1.2 and Playwright 1.66.0 | Keep both. Add database behavior checks via [Supabase pgTAP](https://supabase.com/docs/guides/database/testing). Run an actual App Router and hosted integration exercise alongside fixtures. |

**Decision and rationale.** Use [CLI v3 targeting](https://supabase.com/docs/reference/cli/introduction), [reviewed migrations](https://supabase.com/docs/guides/deployment/database-migrations), [generated types](https://supabase.com/docs/guides/api/rest/generating-types) and [verified recovery](https://supabase.com/docs/guides/platform/backups). Match the actual hosted PostgreSQL major locally. Keep environment credentials separate using [Vercel configuration](https://vercel.com/docs/environment-variables/managing-environment-variables) and [secret controls](https://vercel.com/docs/environment-variables/sensitive-environment-variables).

**Alternatives considered.** Global CLI installs, database changes made only in Studio, floating CI versions and shared production preview keys defeat repeatability or isolation. The three proposed packages are absent as direct dependencies. Compatibility is a manifest review only. Validate the resolved lockfile, licenses, engines, CLI help and runtime behavior during implementation.

## Remaining evidence

Provider setup, real claims, header forwarding and redaction, the hosting region, PostgreSQL major, existing objects, backup entitlement, human test identities and recovery objectives are environment facts to confirm. None requires a different user-facing requirement today. If the server gate cannot be proven, stop before real student access and return for a new design. Never relax FR-014 to token expiry.
