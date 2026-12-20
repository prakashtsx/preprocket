# Feature Specification: PrepRocket authentication and user management

**Feature Branch** `002-authentication`
**Created** 2026-12-17
**Status** Requirements reviewed · Ready for planning · Implementation pending
**Input** Feature 002 — Students need a verified account, reliable access across visits and control over their identity before learning tools launch.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create a verified account (Priority: P1)

**Why this priority** A new student must be able to establish an identity before accessing private content.

**Independent Test** From Home, exercise registration once per method with approved development identities. Check access before and after verification. Creating any test user requires prior owner approval.

**Acceptance Scenarios**

1. **Given** a signed-out visitor, **when** they choose Get Started or Start Preparing, **then** registration opens with Google and email choices and a link for existing students.
2. **Given** a new student, **when** Google confirms their identity or they complete email verification, **then** they reach their own dashboard and see account controls.
3. **Given** incomplete verification, **when** a student enters invalid or expired proof, **then** they see how to retry or request fresh verification and cannot access the dashboard.
4. **Given** an existing account, **when** registration cannot proceed, **then** the student can switch to sign-in without creating a duplicate or exposing another person's details.

### User Story 2 - Return to a private workspace (Priority: P1)

**Why this priority** Students need predictable access and protection on shared devices.

**Independent Test** Open the dashboard in a fresh browser, sign in with each supported method separately, refresh, then repeat after expiry.

**Acceptance Scenarios**

1. **Given** a signed-out visitor, **when** they open /dashboard directly, **then** sign-in opens without displaying private content. Successful sign-in returns them to /dashboard.
2. **Given** an existing student, **when** they sign in from Home, **then** they reach /dashboard. Refreshing with a valid session keeps the same account active.
3. **Given** an expired session, **when** the student requests private content or attempts an account change, **then** access stops, the change is refused and a clear sign-in path appears.
4. **Given** a cancelled Google prompt or failed email check, **when** the student returns, **then** they can retry, change method or return Home without gaining access.
5. **Given** a signed-in student, **when** they revisit sign-in or registration, **then** they reach their dashboard without a repeated prompt or redirect loop.

### User Story 3 - Manage an account and sign out (Priority: P1)

**Why this priority** A student must be able to identify the active account and end access before leaving a shared computer.

**Independent Test** Use two isolated student accounts. Change one profile, reload both and sign out of the first.

**Acceptance Scenarios**

1. **Given** an active session, **when** a student opens account controls, **then** they can review their name, avatar and email, update their name or avatar and manage email verification.
2. **Given** two students, **when** one changes their profile, **then** the saved change survives refresh, the other profile stays unchanged and neither student can read or change the other's private details.
3. **Given** a signed-in student, **when** they sign out, **then** Home shows public navigation, Back and refresh reveal no private content and another dashboard visit requires sign-in.

### Edge Cases

- Interrupted verification, too many attempts or an unavailable identity service must leave a safe retry or exit. Repeated submissions must not create extra accounts.
- Reject off-site, disguised, malformed, nested and circular return destinations. Use the dashboard after success.
- Missing names or photos must leave an accessible account label and neutral avatar. Long emails must fit narrow screens.
- During account changes or loading, never show the previous student's identity. If sign-out fails, state that access may remain active and offer retry.
- A password, phone number or other social identity must never appear as an alternative entry or recovery method.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001** Keep Home and its public content accessible without an account. On desktop and mobile, Sign In opens /sign-in. Get Started and Start Preparing open /sign-up. Retire account-specific coming-soon notices when access becomes available. Retain truthful learning-preview disclosures.
- **FR-002** Both entry pages must offer Google and email, reciprocal navigation and a route Home. Registration requires confirmed identity. Unverified email cannot grant private access.
- **FR-003** Offer only Google and passwordless email verification for registration and sign-in. Allow fresh verification after expiry. Exclude passwords, password recovery, phone authentication and all other providers, including in account settings.
- **FR-004** Show progress during submission, prevent duplicate actions, identify correctable errors near the relevant field and announce failures. Avoid revealing account existence to unauthenticated visitors or displaying sensitive diagnostics.
- **FR-005** Completed registration opens /dashboard. Successful sign-in restores only a recognized, permitted PrepRocket destination. The sole protected destination in scope is /dashboard, also the fallback.
- **FR-006** Require a current verified session for every private view and account action. Deny missing, invalid, expired or revoked sessions before releasing data. A student may only read or modify their own account, regardless of any supplied identity.
- **FR-007** Preserve sessions across refreshes. In the existing floating navbar and compact menu, replace signed-out prompts with Dashboard and an avatar menu offering account management and sign-out. Direct signed-in hero actions for registration to Dashboard. Preserve navigation animations, theme switching and keyboard access.
- **FR-008** Show PrepRocket branding, the current student’s real name and avatar, “Welcome back, [First Name]!” and “Your preparation journey starts here.” Provide Home, account management and sign-out. If the name is absent, use “Welcome back!” Never invent profile details, progress, problem counts, streaks or assessment results.
- **FR-009** Use the existing identity service's account controls for avatar, name, email and sign-out. Require verification before a replacement email becomes trusted. Show saved changes after refresh. Keep the previous verified address usable if verification fails.
- **FR-010** Successful sign-out ends the current session, returns to Home and prevents renewed private access through history, reload or another tab using that session. Other students' sessions remain unaffected.
- **FR-011** Sign-in must show “Welcome back.” and “Continue your preparation journey.” Registration must show “Your next chapter starts here.” and “Start building the skills for your future career.”
- **FR-012** At desktop width, place the rocket, brand, lightweight illustration and “Big dreams. Small steps. Real progress.” on the left, with the form on the right. On phones, prioritize the form in one column with compact branding and hide nonessential artwork.
- **FR-013** Match Home's neutral palette, typography, spacing and rounded controls. Preserve the selected light or dark theme through verification and account management. Keep handwriting and decorative movement restrained. Reduced motion must preserve all information.
- **FR-014** Provide labeled controls, visible focus, logical keyboard order, readable contrast, accessible feedback and touch targets at least 24 by 24 CSS pixels. No horizontal scrolling, clipping or obscured actions at supported widths.
- **FR-015** Use the designated identity service alone for accounts and sessions. Retain its stable student identifier across name and email changes. Never store passwords, duplicate sessions, reuse private content across students or expose secrets in public content, logs, evidence or version history.
- **FR-016** Keep public content available while account state resolves. Reserve space for controls, display no stale identity and avoid shifting the page. Preserve Home’s loading performance, section links, theme preference, artwork and learning disclosures.

### Key Entities

- **Student account** — One stable identity with verified contact information and optional display name and avatar. Changing contact details must preserve account ownership.
- **Session** — Time-limited access for one account, ending on expiry, revocation or successful sign-out.
- **Verification attempt** — A pending identity check that can succeed, expire, fail or be cancelled. A pending attempt grants no access.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** All four journeys (new and returning students using each of Google and email) finish at the correct dashboard with the correct account after refresh.
- **SC-002** Zero private disclosures or unauthorized changes across signed-out, expired, revoked, signed-out history and second-student tests. All unsafe return attempts stay within PrepRocket.
- **SC-003** On a phone and desktop, both themes support the complete journey without clipped content or horizontal scrolling. All actions work by keyboard with visible focus, and reduced motion hides no information.
- **SC-004** In every checked Home state (signed out, pending, signed in and expired), account controls match the session, public navigation remains usable and resolving identity causes zero visible layout shifts. After sign-out, no private details remain accessible.
- **SC-005** Every tested cancellation, invalid entry, expiry and service failure offers an understandable next step. No failed attempt creates an additional account or grants unintended access.

## Required Verification

Request focused tests under [Constitution VIII](../../.specify/memory/constitution.md). Use approved development identities only. Obtain approval before creating any test user, including through registration. Report blocked live checks separately from simulations.

| Coverage | Acceptance evidence |
| --- | --- |
| FR-001–005, SC-001/005 | Check both entry pages and reciprocal links. Exercise new and returning students with each method, cancellation, invalid and expired verification, resend, duplicate submission, provider failure and safe return handling. Confirm only two methods appear. |
| FR-006–010, FR-015, SC-002/004 | Check direct dashboard visits and private actions with anonymous, expired, revoked and two distinct signed-in sessions. Verify profile changes, stable ownership, refresh, account switching, Back, cross-tab sign-out and failed sign-out. Check that no private content crosses sessions or secrets enter version history. |
| FR-011–014, FR-016, SC-003/004 | Sample phone and desktop with both themes across the journeys. Check exact copy, empty profile, long email, semantic labels, announced errors, contrast, keyboard, touch, reduced motion and loading. Compare Home with approved main under the same conditions for loading, layout stability and navigation. Investigate repeatable regressions. |

Use targeted evidence for failures and visual changes. No exhaustive permutation matrix, duplicate screenshots or separate usability study is required.

## Assumptions

- [Feature 001](../001-public-website/spec.md) Story 3 and FR-005/006/018 anticipate live access. Keep notices wherever access is unavailable. Once working, replace account notices and their assertions with real entry and dashboard checks. Keep free registration and learning availability messaging accurate.
- [Feature 001 tasks](../001-public-website/tasks.md) T031 remains open for visual review. T039–T043 remain unchecked. Retain destination, reciprocal link and mobile checks, but do not build parallel notice pages or require absent credential fields in live flows. Reuse relevant T044–T049 accessibility checks. No prior task is declared complete.
- The owner selected Google and passwordless email. The precise email verification interaction follows the approved service configuration. Only /dashboard is an eligible private return destination.
- Local development only. Production activation is separately authorized. See the [review handoff](checklists/requirements.md#planning-handoff) for owner-supplied constraints.
- Exclude the full dashboard, learning and company preparation modules, assessments, analytics, administration, organizations, multi-tenancy, payments, subscriptions, AI and additional providers. Feature 003 owns application data integration. No database, schema, migration, webhook or user synchronization work belongs here.
