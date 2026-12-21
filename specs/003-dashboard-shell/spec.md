# Feature Specification: PrepRocket Dashboard and Application Shell

**Feature Branch**: `003-dashboard`  
**Created**: 2026-12-21  
**Status**: Approved with the owner’s revised header and navigation layout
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
5. **Given** either sidebar mode or a closed drawer, **when** I follow the header brand, **then** I return to Dashboard. The right-hand profile menu offers all four actions, My Profile focuses my private summary and there is no focusable notification placeholder.
6. **Given** a narrow screen, **when** I inspect the header, **then** the brand, toggle, theme, avatar and readable name remain available without overlap. The sidebar contains navigation only.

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

### User Story 5 - Inspect a private coding portfolio (Priority: P1)

A signed-in student can inspect coding activity and achievements without confusing them with study progress. Independently test a direct protected entry, a new account and an isolated partial history.

1. An anonymous visitor must sign in. A verified owner sees their own identity and no invented connections, scores or achievements.
2. Selecting Portfolio from either navigation mode highlights it. Dashboard returns to the preparation workspace with preferences intact.
3. A keyboard user can inspect dated activity, filter awards, open details and return focus. Locked milestones never count as earned.
4. A public visitor sees a labelled fictional example in the existing product preview. The private workspace never loads it.

### Edge Cases

- Missing name or broken photo uses a neutral greeting and initials or a generic avatar. Never substitute an email address. Long and multilingual names wrap or have an accessible full label.
- Expiry, revocation, account switching, Back and cross-tab sign-out hide stale identity and records immediately. Existing verification and recovery take precedence over the shell.
- If preference storage is unavailable, retain changes for the current view. Switching to mobile closes desktop overlays without overwriting the desktop choice.
- An empty, failed or slow section cannot block unrelated content. Distinguish failure from no records, offer retry for recoverable failures and exclude private details from messages.
- Unknown totals, zero attempts, missing dates and a single mock attempt cannot yield invented percentages, streaks or improvement. Missing days differ from confirmed inactivity.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001** Provide Dashboard and Portfolio inside the protected workspace. Preserve existing sign-in, verification, server-side protection, return destinations, account management, timeout recovery and secure sign-out. Except for the approved product preview, keep public pages, credentials, provider settings and DNS unchanged.
- **FR-002** Provide a fixed left sidebar, persistent topbar and independently scrolling main region. Expanded desktop navigation is the default. Remember the expanded or icon-only preference across navigation and reloads on that browser. Fit all 17 entries without scrolling at reviewed screen sizes. Preserve access at extreme zoom. Transition subtly between modes and switch instantly with reduced motion.
- **FR-003** Give collapsed items accessible names and tooltips on hover and focus, including availability. Use a labelled, dismissible mobile drawer when space is limited, with Escape, visible close control, background isolation and focus restoration.
- **FR-004** Place the PrepRocket rocket and brand name (icon only in compact desktop mode) linking to Dashboard on the header left, followed by the sidebar toggle (drawer opener on small screens). On the right, show the theme toggle, reserve room for future notifications without a control or badge, then show the authenticated avatar and name as a single accessible profile trigger. Its menu lists My Profile, Settings, Manage Account and Sign Out in that order. My Profile focuses the private profile card. Settings and Manage Account both open the existing account manager. Keep identity out of the navigation-only sidebar.
- **FR-005** Use the following order and groups. Visually highlight the active route and announce it as current. Highlight only the current Dashboard or Portfolio route. Settings opens existing account management. Sign Out uses the existing flow. Mark unavailable groups “Coming soon” visibly and announce availability per entry, with no navigation or simulated success.

| Group | Entries in order |
| --- | --- |
| Overview | Dashboard, Portfolio |
| Preparation | DSA Sheet, “Aptitude, Reasoning & Verbal”, Core CS, SQL |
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
- **FR-013** Define reusable information requirements for every entity below. Separate account identity from preparation records, scope all records to their owner and distinguish unavailable, empty, partial, known zero and failed data. Production displays only verified information. Keep illustrative records confined to isolated tests and the offline FR-019 renderer.
- **FR-014** Preserve the branded rocket loading experience during authentication, including “Preparing your workspace” and “Your career journey is about to begin.” Reserve space with skeletons only for pending content. Announce status changes, avoid blank frames and artificial delays, and replace placeholders promptly on success or failure.
- **FR-015** Use the existing neutral dark default, remembered light theme, typography, spacing, subtle borders and restrained motion. Maintain visible focus, logical reading order, keyboard and touch access, readable contrast and non-colour status cues. Keep all content usable without motion or horizontal page scrolling.

- **FR-016** Add a private coding portfolio with identity, placement goal, education, biography, location, optional social links, platform status and a branded personal card. No editing or public sharing. Allow own-card local PNG under FR-022.
- **FR-017** Present reported solves, active days, contributions, coding streaks, difficulty, topics, platform counts and available contest measures. Distinguish missing data, partial coverage, zero and stale readings. Do not infer unique solves.
- **FR-018** Separate verified external awards from 14 native milestone designs. Offer accessible filters, details and collection expansion. No issuance, unsupported imagery or fabricated dates.
- **FR-019** Replace only Home’s product illustration and caption with a deterministic rendered Portfolio preview clearly identified as demo data. Never use private records.
- **FR-020** Apply scoped workspace typography and responsive analytics, preserving both themes, reduced motion, drawer behavior and independent scrolling.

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
- **SC-002** Every one of the 17 navigation entries has the specified group, label and availability. Account management and sign-out are each reachable in at most two selections from the visible desktop shell or closed mobile drawer.
- **SC-003** At 320, 390, 768, 1024 and 1440 pixels wide in both themes, no page overflows horizontally or obscures focused controls. Desktop preference survives navigation and reload. All primary actions work by keyboard and touch where applicable.
- **SC-004** Across empty, partial, zero, populated, stale and failed examples, every displayed figure agrees with its source. No visit-only rewards, unsupported connections, misleading resume links or fabricated activity appear.
- **SC-005** No private identity or preparation content appears in any anonymous, expired, revoked or wrong-account check. All tested recovery paths remain usable.
- **SC-006** In recorded slow-loading and reduced-motion journeys, no blank intermediate screen or displaced shell control appears as content resolves, and no nonessential motion runs with reduced motion enabled.

- **SC-007** In each theme at 320, 390, 768, 1024, 1440 and 1920 pixels, the three protected pages and the demo fit the viewport width. Every interactive award and calendar action is keyboard accessible.
- **SC-008** No demo identity or data appears in protected output. Every earned record has provenance. Missing measures never read as zero.

## Required Verification

| Coverage | Evidence required before feature acceptance |
| --- | --- |
| Stories 1 and 2, FR-001–007, SC-001–003/005 | Observe first-use tasks, verify the navigation inventory, exercise keyboard, touch, focus, drawer, tooltips, reload, account controls and sign-out. Repeat protected entry and recovery checks with isolated accounts, including cross-tab changes. Confirm the demo disclosure and unchanged sign-in behavior. |
| Stories 3 and 4, FR-008–013, SC-004/005 | Compare isolated examples against expected measures, including duplicate events, midnight, missed days, incomparable scores and partial sync. Verify no live connections, private sharing or saved preparation claims. |
| All stories, FR-014–015, SC-003/006 | Review both themes at the stated widths, short screens and 200% zoom. Record loading, empty, error and recovered states. Check contrast, announcements, keyboard order, animation preferences and layout stability. |

## Assumptions

- [Feature 002](../002-authentication/spec.md) supplies identity and protection. Its temporary welcome copy and layout are superseded here. The current branch includes the branded loading polish from `c99e034`.
- The owner’s current brief defers application data integration to the next feature, superseding the earlier Feature 002 assumption. Only identity, existing account actions, presentation preferences and workspace navigation are live. Goals, lessons, tracking, assessments, editing, notes, bookmarks and reward issuance remain future work.
- Include read-only dashboard summaries and reusable information definitions now. Validate populated and failure states in isolation. No database changes, migrations, synchronization, external platform integrations or public profiles. Platform availability and permissions require separate investigation.
- The existing public site supplies visual conventions. Public examples never seed student history. Codolio informs information grouping only. Preserve PrepRocket branding and avoid duplicating another product’s design.

### Story 6 · View and save a private PrepRocket Card (P1, T015)

- FR-021 Profile leads to /dashboard/portfolio/card in the same protected workspace. Portfolio remains current. Show a portrait before the sharing panel on narrow screens. Use prominent tabular totals, compact legends, labeled descending expandable topic bars and separate awards by source on Portfolio.
- FR-022 Choose Problem Solving or Placement Preparation. Use the verified identity and only supported statistics, skills, companies and achievements. Offer local PNG download only for the current preview with reliably decoded assets. Keep public link, open and LinkedIn disabled.
- SC-009 Anonymous requests redirect. Both choices update the same card without changing routes. At the six review widths neither variant overflows. Downloaded PNG is at least 1200px wide, includes no shell and matches the preview. Denied cross-origin access must prevent incomplete exports. Verify keyboard use, both themes and demo isolation.
