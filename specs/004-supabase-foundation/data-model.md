# Feature 004 data model

## Relationships

One Clerk subject has zero profiles until the first successful verified reconciliation and one thereafter. A profile belongs to exactly one external subject. Clerk has no local parent row. No foreign key to `auth.users`, duplicate account, organization, artificial student identifier or email-based join is required.

One deployment has one active trust configuration. It is independent of student records. This is the only operational relation proposed. Preferences stay on the profile because their owner, lifetime, privacy and editing transaction are identical.

## Private student data — `private.profiles`

Use snake_case, explicit constraint names and an explicit projection for each operation. Optional scalar values are null when absent. Validate untrusted input with strict Zod schemas, then enforce ownership, protected columns, uniqueness and structural invariants in the database.

| Column | Type and default | Rule |
| --- | --- | --- |
| `clerk_user_id` | text primary key, case-sensitive | Nonempty exact verified subject. Derive at the database boundary. No owner argument or update grant. |
| `display_name`, `avatar_url` | nullable text | Clerk mirror only. Current verified values win. Accept safe HTTPS image references without credentials or token-bearing links. Use neutral fallback on removal or failure. |
| `identity_updated_at` | nullable timestamptz | Source Clerk user update instant for ordering. Skip older snapshots. Equal version with inconsistent identity requires a fresh authoritative read. |
| `username` | nullable text, unique | Store only canonical trimmed lowercase ASCII. 3–30 characters, initial letter, remaining letters, digits or underscore. Reject the `user_` prefix. Multiple unset names allowed. |
| `bio`, `location`, `institution`, `education` | nullable text | Maximum characters 500, 100, 150, 150 respectively. Plain text only. |
| `github_url`, `linkedin_url`, `website_url` | nullable text | Maximum 2,048 characters each. Parse and serialize HTTPS only, require a hostname, reject credentials, controls and unsafe schemes. For branded links match exactly github.com or linkedin.com or a dot-delimited subdomain. Never fetch user-entered URLs. |
| `skills`, `target_companies` | text arrays, empty | One-dimensional ordered lists. At most 20 skills of 50 characters and 10 companies of 100. Reject blank, null and case-insensitive duplicate elements after trimming. |
| `placement_goal` | nullable text | One current goal, up to 200 characters. No goal completion claims. |
| `time_zone` | text, UTC | UTC or valid IANA zone. Validate against approved zone names and PostgreSQL time-zone catalog. Reject abbreviations, offsets and invalid names. |
| `visibility` | text, private | Required. Check permits only private. No user mutation or public lookup. |
| `revision` | positive integer, 1 | Database-managed optimistic concurrency version. Increment exactly once per material change. |
| `created_at`, `updated_at` | required timestamptz | Database-set together at creation. Keep creation fixed. Advance update time only on a real committed change. Return UTC instants. |

Normalize blank optional fields to null and count Unicode code points consistently. Reject unexpected properties and out-of-range input before persistence. Require database constraints for canonical names, lengths, visibility, array bounds, nonempty ownership and positive revisions. Use a trusted database validation trigger for catalog and list checks unsuitable for simple constraints. Apply strict URL parsing and semantic rules at the mandatory server boundary with database checks for scheme, size and basic format. Test parity for all valid and invalid examples.

**Indexes.** The primary key covers owner reads, existence and conditional updates. The canonical username unique constraint provides the concurrency arbiter. No additional owner, revision, visibility, list or chronological indexes. Revisit with observed query plans. No student-to-student relationships in this slice.

## Deployment configuration — `private.profile_access`

The proposed gate uses these exact columns, subject to T002 approval.

| Column | Type | Constraint |
| --- | --- | --- |
| `id` | smallint primary key | Required, fixed to 1 |
| `environment` | text | Required, development for this approved target |
| `issuer` | text | Required, exact approved HTTPS Clerk issuer without credentials, path, query or fragment |
| `verifier` | bytea | Required, exactly 32 bytes, computed as specified in the access contract |

Singleton enforced by a fixed primary key and check. Store environment label, exact expected Clerk issuer and a 32-byte SHA-256 verifier of a random, server-only 256-bit credential. Never store the credential, JWT, Supabase secret key or Clerk secret in this relation. No student identifiers. No configuration row means all profile access fails closed. The operator provisions it separately from schema history. A cloned environment must be isolated and re-paired before accepting traffic. See [access contract](contracts/access.md).

## Transactions and state

1. **Read** checks authorization explicitly before interpreting an absent row. Absence permits initialization. Failure never does.
2. **Ensure** derives the owner and inserts only trusted identity and defaults. Use primary-key conflict handling that leaves the existing row intact. In the same transaction, re-read with a row lock using a subsequent statement under read committed isolation. Advance identity_updated_at for every newer verified source version, even when the visible values are unchanged. A version-only advance leaves revision and updated_at intact. Apply changed values including removals atomically. Reject missing versions on an existing versioned mirror. On equal-version disagreement request one fresh authoritative read, then fail safely on persistent conflict. Return the actual row. Retry a serialization failure only with a fresh live check. Never use a single snapshot that can miss a concurrent insert.
3. **Save** locks the current owner's row, compares expected revision, and applies only validated application fields atomically. Reject stale revisions. An identical current submission makes no update. Unique collisions roll back the whole change. Never reset fields on conflict. Map only the named handle constraint to an availability error.
4. **Uncertain result** re-read under a fresh check. Compare the authoritative editable projection with the intended values. Matching state confirms success. Otherwise offer conflict resolution or retry. Do not replay automatically.
5. **Identity loss** makes the row inaccessible. No deletion, transfer or email-based reclamation. An approved retention policy is required before destructive cleanup.

## Deferred relationships — no migrations or writers

| Future domain | Ownership, keys and boundaries |
| --- | --- |
| Coding accounts | One profile to many accounts, unique owner plus platform for LeetCode, GeeksforGeeks and CodeChef. Handle and platform URL are distinct from verified connection and sync status. |
| Coding history | Account to many observations and sync attempts with source, time, freshness, sanitized errors and last success. Child difficulty, topic, contest and daily activity records retain coverage. Derive coding streaks separately. No inferred unique totals. |
| External awards | Owner and account to many verified external identifiers with platform, provenance, authorized artwork and optional earned dates. Trusted synchronization only. |
| Preparation | Shared subjects, topics, questions and company resources. Owner-scoped attempts, notes, unique bookmarks, mock attempts, goals and topic completion. Core CS uses topic completion and revision. |
| Study and rewards | Deduplicated qualifying study events carry UTC instant, original zone and local day. One overall study streak, daily missions, XP ledger, native milestones and evidence-backed rewards. No visit credit or imported coding streak credit. |

Future children require foreign keys to existing parents, same-owner composite references where multiple owner-scoped parents coexist, explicit deletion behavior, RLS and query-driven indexes. Preserve [Feature 003 semantics](../003-dashboard-shell/data-model.md). No placeholder tables or fabricated history.
