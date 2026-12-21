# Feature Specification: PrepRocket Dashboard and Application Shell

**Feature Branch**: `003-dashboard`  
**Created**: 2026-12-21  
**Status**: Draft awaiting owner approval  
**Input**: Feature 003 replaces the temporary welcome screen with a private preparation workspace for students targeting TCS NQT, Infosys and similar placement opportunities.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Decide what to do today (Priority: P1)

As a student opening my dashboard, I want to recognise my account, see my preparation priorities and understand what I can do today even before tracking is available.

**Why this priority** — The first visit must offer something useful without inventing a study history.

**Independent Test** — Sign in with a new account and follow the first suggestion without connecting another service.

**Acceptance Scenarios**

1. **Given** a verified student with no preparation records, **when** the dashboard opens, **then** it greets them, identifies the missing goal and target companies, and offers a clearly labelled study suggestion such as “Choose one aptitude topic and practise five questions.” It makes no claim that work was assigned or recorded.
2. **Given** no resumable lesson, **when** the student selects “Review subjects”, **then** they reach the subject overview on the same page and can distinguish available guidance from future lessons.
3. **Given** an owned goal, mission and valid resume destination in a controlled test, **when** the overview opens, **then** it shows those priorities and the exact resumable item. An unavailable destination never produces a broken action.

### User Story 2 - Navigate and manage my account (Priority: P1)

As a returning student, I want navigation, account controls and theme preferences to remain easy to reach on any device.

**Why this priority** — Every future preparation area depends on a predictable, accessible workspace.

**Independent Test** — Use only the keyboard to collapse navigation, identify a destination, open account management and sign out. Repeat with touch on a phone.

**Acceptance Scenarios**

1. **Given** expanded navigation, **when** I collapse it, focus icons, revisit Dashboard and reload, **then** labels remain discoverable and the compact preference survives.
2. **Given** a phone, **when** I open the drawer, **then** focus stays inside until I dismiss it or select a working destination. Dismissal returns focus to the opener and navigation moves focus to the destination.
3. **Given** a long page, **when** I scroll the content, **then** navigation and the topbar remain reachable. Changing theme retains my position and selection.
4. **Given** my account menu, **when** I manage my account or sign out, **then** existing account controls work and successful sign-out removes private content. A failed sign-out explains that access may remain active and offers retry.

### User Story 3 - Understand my preparation progress (Priority: P2)

As a student, I want to distinguish genuine progress from missing data and understand which subject needs attention.

**Why this priority** — Honest summaries establish trust before tracking launches.

**Independent Test** — Compare empty, partial and populated histories in isolated review examples, including two subjects studied on the same day.

**Acceptance Scenarios**

1. **Given** no history, **when** I inspect progress, **then** I see a concise explanation of what will be tracked, without invented totals, charts, dates or streaks.
2. **Given** recorded activity, **when** I compare the heatmap, recent activity and subject details, **then** they agree on dates and work completed. Multiple subjects on one day count once towards consistency.
3. **Given** a verified zero score and an unknown accuracy, **when** results display, **then** zero remains visible and accuracy is marked unavailable.

### User Story 4 - Review my private preparation profile (Priority: P3)

As a student, I want a private summary of my identity, coding activity and achievements that makes future capabilities clear.

**Why this priority** — The summary can be reviewed independently while connections and rewards remain deferred.

**Independent Test** — Inspect the profile, coding and reward sections with an unconnected account and isolated examples of partial or stale data.

**Acceptance Scenarios**

1. **Given** no integrations, **when** I view coding profiles, **then** each supported design names its platform and explains that connection is coming later. There is no working-looking connect or sync control.
2. **Given** a partial coding record, **when** I inspect it, **then** only known values appear, alongside source and freshness. Failed refreshes cannot appear current.
3. **Given** a student who only visits, **when** they refresh or return, **then** no XP, streak day or badge appears. The profile has no public link or sharing action.

### Edge Cases

- Missing name or broken photo uses a neutral greeting and initials or a generic avatar. Never substitute an email address. Long and multilingual names wrap or have an accessible full label.
- Expiry, revocation, account switching, Back and cross-tab sign-out hide stale identity and records immediately. Existing verification and recovery take precedence over the shell.
- If preference storage is unavailable, retain changes for the current view. Switching to mobile closes desktop overlays without overwriting the desktop choice.
- An empty, failed or slow section cannot block unrelated content. Distinguish failure from no records, offer retry for recoverable failures and exclude private details from messages.
- Unknown totals, zero attempts, missing dates and a single mock attempt cannot yield invented percentages, streaks or improvement. Missing days differ from confirmed inactivity.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001** Replace only the temporary protected dashboard content. Preserve existing sign-in, verification, server-side protection, return destinations, account management, timeout recovery and secure sign-out. Keep public pages, credentials, provider settings and DNS unchanged.
- **FR-002** Provide a fixed left sidebar, persistent topbar and independently scrolling main region. Expanded desktop navigation is the default. Remember the expanded or icon-only preference across navigation and reloads on that browser. Keep short-screen navigation scrollable.
- **FR-003** Give collapsed items accessible names and tooltips on hover and focus, including availability. Use a labelled, dismissible mobile drawer when space is limited, with Escape, visible close control, background isolation and focus restoration.
- **FR-004** Place the authenticated avatar and name at the sidebar’s upper left. Provide a keyboard-accessible profile menu for account management and sign-out, including in collapsed mode. Place the theme toggle beside the PrepRocket logo at the right of the topbar.
- **FR-005** Use the following order and groups. Mark Dashboard as current. Settings opens existing account management. Sign Out uses the existing flow. Mark every other destination “Coming soon” visibly and accessibly, with no navigation or simulated success.

| Group | Entries in order |
| --- | --- |
| Overview | Dashboard |
| Preparation | DSA Sheet, Aptitude, Reasoning, Verbal, Core CS, SQL |
| Assessments | Mock Tests, Company Preparation |
| Personal Workspace | My Goals, My Notes, Bookmarks, My Progress |
| Achievements | Coding Profiles, Rewards, PrepRocket Profile |
| Account | Settings, Sign Out |

- **FR-006** Lead with a personalized welcome, placement goal, target companies, daily mission and one primary next step. Prefer valid unfinished work, then an available daily task, then a general suggestion with an in-page route to subjects. Label general guidance explicitly. Never infer a target employer or preselect a goal.
- **FR-007** Follow with Continue learning, preparation statistics, one overall daily study streak, a dated activity heatmap, subject progress and recent activity newest first. Group related empty summaries under shared explanations. Keep coding, achievements, rewards and the private profile below immediate study priorities.
- **FR-008** Apply the following measures wherever a subject appears. Show units, periods and denominators where relevant. Compare only like-scored attempts. Do not combine unlike measures into a single readiness score.

| Area | Measures when known |
| --- | --- |
| DSA | Distinct problems solved, difficulty breakdown, topic completion |
| Aptitude | Questions attempted, accuracy among graded attempts, time per timed question |
| Reasoning | Completion against known scope and accuracy |
| Verbal | Topics completed and accuracy |
| Core CS | Topics completed and revision status |
| SQL | Exercises solved and topics completed |
| Mock Tests | Scores with scale and change from previous comparable attempt |

- **FR-009** Provide a text equivalent and date legend for activity. Count distinct consecutive study days using a consistent student-local calendar, ending today or yesterday if today has no work yet. A confirmed missed day breaks the run. Only recorded practice, completed lessons, revision or assessments qualify. Exclude visits, navigation and duplicate events.
- **FR-010** Provide reusable coding summaries for LeetCode, GeeksforGeeks and CodeChef. Support username, profile link, solved count, difficulty, activity, contest rating, connection state, synchronization state and last successful sync time independently. Distinguish unavailable, disconnected, updating, current, stale and failed states. No live connections, username collection or external data retrieval.
- **FR-011** Provide reusable summaries for streaks, XP, badges, weekly challenges, personal records, milestones and goal rewards. Show the qualifying activity for earned items. Future celebrations must be dismissible, respect reduced motion and never repeat on refresh. No award engine, challenge enrollment or simulated unlocks.
- **FR-012** Include a private PrepRocket-branded profile card with avatar, name, goal, coding statistics, achievements and consistency where available. No public access, indexing or sharing. Any future sharing requires explicit opt-in.
- **FR-013** Define reusable information requirements for every entity below. Separate account identity from preparation records, scope all records to their owner and distinguish unavailable, empty, partial, known zero and failed data. Production displays only verified information. Keep illustrative data confined to tests.
- **FR-014** Preserve the branded rocket loading experience during authentication, including “Preparing your workspace” and “Your career journey is about to begin.” Reserve space with skeletons only for pending content. Announce status changes, avoid blank frames and artificial delays, and replace placeholders promptly on success or failure.
- **FR-015** Use the existing neutral dark default, remembered light theme, typography, spacing, subtle borders and restrained motion. Maintain visible focus, logical reading order, keyboard and touch access, readable contrast and non-colour status cues. Keep all content usable without motion or horizontal page scrolling.

### Key Entities *(include if feature involves data)*

These describe information the workspace must be able to present or accommodate later. They do not authorize collection or storage.

| Entity | Meaning and relationships |
| --- | --- |
| Student profile | Stable account owner, display name, avatar, optional placement goal and target companies, private visibility |
| Coding profile and statistics | Owner, platform, username, link, connection and sync history, dated measures with independent availability |
| Preparation goal and mission | Owner, intended outcome, target, optional deadline, daily tasks, completion and next eligible activity |
| Question and topic progress | Owner, subject, topic, item, difficulty, attempts, outcome, duration, completion, revision and last position |
| Daily activity | Owner, unique qualifying event, local study date, time, subject and related item, supporting history and consistency |
| Achievement and reward | Owner, criterion, qualifying evidence, progress, award date and recognition type |
| Note and bookmark | Owner, related resource, private note or saved reference and relevant dates |
| Mock attempt | Owner, assessment, completion date, score, scale and comparable history |

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** At least four of five representative students can identify a useful next step and explain whether progress is being saved within 30 seconds of first viewing the empty dashboard, without assistance.
- **SC-002** Every one of the 18 navigation entries has the specified group, label and availability. Account management and sign-out are each reachable in at most two selections from the visible desktop shell or closed mobile drawer.
- **SC-003** At 320, 390, 768, 1024 and 1440 pixels wide in both themes, no page overflows horizontally or obscures focused controls. Desktop preference survives navigation and reload. All primary actions work by keyboard and touch where applicable.
- **SC-004** Across empty, partial, zero, populated, stale and failed examples, every displayed figure agrees with its source. No visit-only rewards, unsupported connections, misleading resume links or fabricated activity appear.
- **SC-005** No private identity or preparation content appears in any anonymous, expired, revoked or wrong-account check. All tested recovery paths remain usable.
- **SC-006** In recorded slow-loading and reduced-motion journeys, no blank intermediate screen or displaced shell control appears as content resolves, and no nonessential motion runs with reduced motion enabled.

## Required Verification

| Coverage | Evidence required before feature acceptance |
| --- | --- |
| Stories 1 and 2, FR-001–007, SC-001–003/005 | Observe first-use tasks, verify the navigation inventory, exercise keyboard, touch, focus, drawer, tooltips, reload, account controls and sign-out. Repeat protected entry and recovery checks with isolated accounts, including cross-tab changes. Confirm public Home and sign-in behavior remain unchanged. |
| Stories 3 and 4, FR-008–013, SC-004/005 | Compare isolated examples against expected measures, including duplicate events, midnight, missed days, incomparable scores and partial sync. Verify no live connections, private sharing or saved preparation claims. |
| All stories, FR-014–015, SC-003/006 | Review both themes at the stated widths, short screens and 200% zoom. Record loading, empty, error and recovered states. Check contrast, announcements, keyboard order, animation preferences and layout stability. |

## Assumptions

- [Feature 002](../002-authentication/spec.md) supplies identity and protection. Its temporary welcome copy and layout are superseded here. The loading polish in `c99e034` is absent from the starting dashboard branch. Reconcile that baseline with owner approval before implementation.
- The owner’s current brief defers application data integration to the next feature, superseding the earlier Feature 002 assumption. Only identity, existing account actions, presentation preferences and in-page navigation are live. Goals, lessons, tracking, assessments, editing, notes, bookmarks and reward issuance remain future work.
- Include read-only dashboard summaries and reusable information definitions now. Validate populated and failure states in isolation. No database changes, migrations, synchronization, external platform integrations or public profiles. Platform availability and permissions require separate investigation.
- The existing public site supplies visual conventions. Public examples never seed student history. Codolio informs information grouping only. Preserve PrepRocket branding and avoid duplicating another product’s design.
