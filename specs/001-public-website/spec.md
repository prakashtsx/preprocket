# Feature Specification: PrepRocket Public Website and Design Foundation

**Feature Branch**: Unassigned. Feature 001 is tracked by directory.

**Created**: 2026-12-16

**Status**: Approved by the product owner on 2026-12-16

**Input**: Feature 001 public website brief and [PrepRocket Constitution v1.1.0](../../.specify/memory/constitution.md).

College students and fresh graduates preparing for service-based companies and other
multinationals need to understand PrepRocket, try useful material without an account
and decide whether to register. The public pages establish a shared visual language
for future learning experiences. All stories are in scope. Priority reflects user impact.

## Clarifications

### Session 2026-12-16

The owner confirmed the routes, stories and access boundaries. The design constraints
below refine existing surfaces. Performance thresholds and visual comparisons are
approved acceptance conditions.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Decide whether PrepRocket fits my goals (Priority: P1)

As a first-time visitor, I want to understand what I can study today and what is coming.

**Why this priority**: An accurate first impression makes browsing and registration meaningful.

**Independent Test**: Visit Home signed out and identify the audience, study areas,
current offer and next actions without leaving the page.

**Acceptance Scenarios**

1. **Given** a first visit, **when** Home opens, **then** the slogan, short explanation
   and both hero actions are readable without waiting for animation.
2. **Given** any public page, **when** I choose Features, **then** the Home feature
   heading is visible below the sticky navigation and the ten examples are clearly labeled illustrative.
3. **Given** the preview and company showcase, **when** I read them, **then** the
   dashboard is labeled illustrative, the nine named companies are preparation examples
   and no sample figures appear as student results.
4. **Given** the journey section, **when** I read the four stages, **then** I can
   distinguish planned account and progress capabilities from public access today.

### User Story 2 - Try a preparation resource (Priority: P1)

As a prospective learner, I want to judge a resource by reading a useful sample for free.

**Why this priority**: A visitor can experience the product before sharing personal details.

**Independent Test**: Open Explore directly in a fresh session and read a sample.

**Acceptance Scenarios**

1. **Given** a signed-out visitor, **when** I choose Explore in the navigation,
   **then** I can select a labeled topic and read substantive content without signing in.
2. **Given** a preview, **when** I return to the selection, **then** I can choose
   another sample without creating an account or saving personal progress.
3. **Given** no published items or a failed load, **when** I open Explore, **then**
   an empty state or recoverable error explains what happened and offers a way back.

### User Story 3 - Start or resume preparation (Priority: P1)

As a visitor, I want a clear path to register, sign in or return to my dashboard.

**Why this priority**: Registration is a primary goal and must reflect actual availability.

**Independent Test**: Follow each entry action with account access unavailable, then
repeat with the available and signed-in states when their dependencies ship.

**Acceptance Scenarios**

1. **Given** a signed-out visitor, **when** I select Sign in, **then** I reach
   /sign-in. **When** I select Get started or the hero Start Preparing action, **then**
   I reach /sign-up.
2. **Given** unavailable account access, **when** I encounter these actions, **then**
   advance notice explains the limitation. Both destinations offer Explore without
   collecting credentials, claiming success or showing a simulated account.
3. **Given** live account access, **when** I follow an account link, **then** the
   corresponding approved flow opens. **Given** a confirmed session and an available
   dashboard, **when** I choose Dashboard, **then** I reach it directly.
4. **Given** an expired session or unavailable dashboard, **when** I revisit a public
   page, **then** I see no private information or broken dashboard action.

### User Story 4 - Browse comfortably on my device (Priority: P1)

As a visitor using a phone, keyboard or reduced motion, I need equal access to every action.

**Why this priority**: The shared design affects every public journey.

**Independent Test**: Navigate a narrow page using only the keyboard, change theme,
reload, then repeat with reduced motion enabled.

**Acceptance Scenarios**

1. **Given** no saved preference, **when** I visit any route, **then** it starts dark.
   **When** I switch to light, navigate and reopen the site, **then** light persists
   where storage is allowed. Switching back works identically.
2. **Given** collapsed navigation, **when** I open it by keyboard, **then** all links
   are reachable in order. Escape closes it and returns focus to the trigger.
   Choosing a destination closes it and reveals the destination.
3. **Given** a narrow screen or enlarged text, **when** I browse the full page,
   **then** headings, cards, wordmark, navigation and controls fit without sideways scrolling.
4. **Given** reduced motion, **when** I visit Home, **then** decorations are static,
   all company names remain readable and all actions work without hover or animation.
5. **Given** an unavailable transition or reduced motion, **when** I switch themes,
   **then** colors change immediately, focus stays on the control, its accessible state
   updates and the same preference rules apply.

### User Story 5 - Check details before joining (Priority: P2)

As a cautious visitor, I want answers, contact options and policies before registering.

**Why this priority**: Visitors can assess the offer and who provides it independently.

**Independent Test**: Use the FAQ and footer without signing in or using a pointer.

**Acceptance Scenarios**

1. **Given** a focused FAQ question, **when** I use Enter or Space twice, **then** the
   matching answer opens and closes, its state is announced and focus stays on the question.
2. **Given** any footer, **when** I follow Privacy Policy or Terms of Service, **then**
   the matching page opens with an identifiable heading and a route home.
3. **Given** no verified contact or social channel, **when** I inspect Contact, **then** I see an honest availability message and no invented links.

### Edge Cases

- A slow preview request shows loading feedback. A failed item offers retry and return
  to the list. A removed item reveals no restricted content. Successful retry clears the error.
- If preference storage is blocked, switching still works for the current view. A fresh
  visit may revert to dark. No permission prompt or account is required.
- If an illustration or enhancement fails, labels, steps, resources and links remain usable.
  Resizing with the menu open must leave focus reachable and the page scrollable.
- Unknown account state exposes only public content. If an account service is temporarily
  unavailable, provide an explanation, retry and Explore without a redirect loop.

## Requirements *(mandatory)*

### Functional Requirements

Each requirement below is mandatory. Account and dashboard handoffs apply only when
their respective destinations are available.

| ID | Route | Visitor outcome |
| --- | --- | --- |
| FR-001 | / | Present the nine Home sections in the sequence below, from navigation through footer. |
| FR-002 | /explore | List approved samples by title and topic. Open a readable excerpt or worked example, show attribution where required and offer return to the list. No account gate. |
| FR-003 | /about | Explain who PrepRocket serves, its placement preparation goals, current offer and limitations. Link to Explore. |
| FR-004 | /contact | Show verified contact methods when supplied. Otherwise state that no channel is published yet and link to the FAQ. |
| FR-005 | /sign-in | Identify the returning-user path, offer registration and respect the availability rules below. |
| FR-006 | /sign-up | Identify the free registration path, offer sign-in and respect the availability rules below. |
| FR-007 | /privacy | Present owner-approved privacy information matching current data practices, including theme persistence. |
| FR-008 | /terms | Present owner-approved terms matching current access, permitted content use and service limitations. |

#### Home and shared navigation

- **FR-009 — Navigation.** Every page has fixed navigation with a linked PrepRocket logo
  returning Home, a dedicated Home link, Features linking to /#features, Explore, About, a labeled theme switcher,
  Sign in and Get started. Compact navigation exposes equivalent destinations and announces
  its open state. Provide a keyboard shortcut link to skip repeated navigation.
- **FR-010 — Hero.** Show “Your future starts here.” above “Launch your career. Rise with PrepRocket.”
  Underline “PrepRocket.” in orange, then mark “first offer letter” in sky blue in the description
  “From your first line of code to your first offer letter. One platform for your entire placement journey.”
  Offer Start Preparing and Explore Features (#features). Show “Currently in preview · Learning features coming soon”.
- **FR-011 — Product preview.** Show a representative student dashboard in a browser frame
  with a persistent preview label and text description. Use illustrative content only.
  Avoid controls that appear to perform unavailable actions.
- **FR-012 — Companies.** Include TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech, Tech Mahindra and IBM.
  Use “Prepare for your next opportunity.” and “Build the skills needed for leading service-based companies and MNCs.”
  Preview the nine credited SVGs locally. Confirm brand usage rights before public release. Otherwise use text wordmarks.
  Keep the row compact with soft edge fades, balanced spacing, a seamless linear loop, hover pause
  and a wrapping static list for reduced motion.
  Additional relevant names require review. Explain that these are preparation examples,
  with no implied partnership, endorsement, hiring guarantee or placement promise.
- **FR-013 — Feature explorer.** At #features show “YOUR COMPLETE PREPARATION WORKSPACE”,
  “One platform. Endless possibilities.” and “Everything you need to prepare, practice and improve.”
  State “Illustrative product previews · Includes planned capabilities.” These are local
  examples only. Retain the five underlying roadmap areas and publication checks.
  Use categorized Lucide navigation and one stable Safari-style window. At desktop
  use approximately 30/70 columns. On phones scroll the labeled options horizontally.
  - Learn & Practice starts with replayable DSA Practice. Search [2, 4, 8, 12, 16]
    for 12 via indices 2 and 3. Show bounds, O(log n) and the zero-based result.
    Core CS offers DBMS, OS, networks, SQL and OOP concepts. Aptitude, Logical
    Reasoning and Verbal Ability give feedback for 25% of 240, the next number
    after 2, 6, 12, 20 and subject–verb agreement respectively.
  - Get Placement Ready shows an illustrative four-stage Company Prep roadmap,
    Mock Tests with a pausable/resettable sample timer, answers and question progress,
    and scripted technical and HR Interview Prep exchanges without live chat.
  - Your Workspace includes illustrative Progress Analytics with weekly activity,
    topic completion and streak, plus Notes & Revision with a typed Binary Search
    example, temporary bookmark and checklist.
  - Acceptance requires all ten selectors to work by keyboard and pointer, visible
    focus and active state, announced feedback, no page overflow or window resizing
    on selection, and no persistent writes. The Ripple must keep its animation
    across selections, pause offscreen, and remain still under reduced
    motion. Check both themes and all four supported widths.
- **FR-014 — How it works.** Under “From preparation to possibility.” present an
  ordered four-stage journey. Start your journey covers goals and planning, Learn &
  practice covers technical and general subjects, Assess & improve covers assessment
  and revision, and Become placement-ready covers assessment and interview preparation.
  Keep expectations about upcoming capabilities in the explorer and FAQ. Do not
  promise a job or repeat a disclosure beneath the roadmap.
- **FR-015 — FAQ.** At /#faq present “Good questions, honest answers.” and eight
  keyboard-operable questions covering purpose, initial pricing, companies, beginners,
  aptitude/reasoning/verbal, progress, mock tests/interviews and account-free previews.
  Begin collapsed. Open at most one answer with a plus-to-minus indicator. Distinguish
  public examples from planned learning, assessment and account features.
- **FR-016 — Contributors.** Replace the final invitation with “THE PEOPLE BEHIND
  PREPROCKET”, “Built by students, for students.” and the approved resource introduction.
  Show exactly Kaish (Core CS), Ravi Kishan (DSA), Vishnukant (aptitude, reasoning and
  verbal) and Sonu (SQL and mock tests) in that order. Show the supplied labels below each name
  in order, “GATE 2026 (1000 RANK)”, “TCS NQT Prime Selected”, “Placed in inTimeTec”
  and “Startup Founder”. Do not imply endorsement or add a creator profile.
  Omit unverified links. Before release obtain owner and individual approval for
  photographs, copy, achievements and links. Keep both earlier registration actions.
- **FR-017 — Footer.** Show noninteractive oversized Geist PrepRocket text, a divider,
  current-year copyright and only Privacy Policy (/privacy) and Terms of Service (/terms).
  No Dock, duplicate navigation or manual celebration. Magic UI Meteors run continuously
  behind the visible wordmark on every visit and return. Pause offscreen and in hidden tabs. Hide effects with reduced motion. Preserve legal link focus,
  unclipped text and comfortable stacking at 320, 390, 768 and 1440px in both themes.

#### Access, content and experience

- **FR-018.** Apply Story 3 to every account action. Until account access launches, mark
  actions “Coming soon” and provide informational destinations. Use a shared hover and
  focus tooltip for single-line desktop account links, a visible notice in the compact
  menu and inline notices on the preparation CTAs.
  Once authenticated, replace registration and sign-in prompts with Dashboard when live,
  otherwise offer Explore with a dashboard availability notice. Require authentication
  for personalization. Never display private progress, notes or bookmarks on public pages.
- **FR-019.** Public browsing and samples are free. Avoid lifetime pricing promises,
  paid offers, invented testimonials, usage counts or success rates. Publish only accurate,
  original or licensed resources with required credit and source links.
- **FR-020.** Default to dark, allow switching both ways and retain an explicit preference
  across routes and visits on the same browser when permitted. Apply the same theme,
  typography, spacing, borders, surfaces and interaction cues to all eight pages.
  Shared design tokens, typography, theme preferences and reusable controls must be
  usable in future student and admin workspaces without copying definitions or requiring
  public navigation, marketing content or an account. Keep page decorations local.
- **FR-021.** Use a descriptive, unique page title and summary for each route, a clear
  main heading, logical heading order and identifiable navigation, main and footer regions.
  All published links and section targets must work on direct visit and after navigation.
- **FR-022.** Support keyboard, touch and pointer input with visible, unobscured focus,
  no traps, meaningful control names and announced state changes. Meet contrast targets
  in SC-005. Keep every supported width free of page-level horizontal scrolling.
- **FR-023.** Respect reduced motion throughout. Provide an accessible static equivalent for every
  animation. Omit per-section playback buttons on Home. Do not hide content behind
  animation, hover or decorative layers. Preserve the recovery paths in Edge Cases.

### Key Entities

- **Public resource preview** — title, topic, approved sample, source and attribution
  where required, publication status. Only published samples are public.
- **Capability** — visitor-facing name, description, availability and any working destination.
- **Theme preference** — the visitor's dark or light choice for this browser, independent
  of account status.

### Approved design constraints

These choices guide visual review separately from the functional requirements.

| Surface | Approved treatment |
| --- | --- |
| Shared foundation | Premium, restrained SaaS styling with neutral Zinc tones, Geist Sans and Geist Mono, Lucide icons, reusable design tokens and shared components. Use shadcn/ui for functional controls and Magic UI for enhancements. |
| Navigation | Floating fixed bar with an opaque full-width backdrop. Spring-expand the current Home, Features, Explore or About pill. Label inactive Lucide icons with accessible names and tooltips. Use compact navigation on narrow screens. Use Magic UI Animated Theme Toggler if compatible. Otherwise retain an accessible instant switch. Use Magic UI Shimmer Button for Get started, including compact navigation. |
| Hero | Show planned scope separately from available public content. Illustrate six sample milestones around original student artwork with pausable dashed SVG paths flowing toward the rocket. Keep all examples readable without motion. Use Magic UI Highlighter on the brand, Dot Pattern with a soft radial fade only inside the hero and Magic UI Shimmer Button for Start preparing. |
| Dashboard illustration | Magic UI Safari frame with Border Beam. Use Magic UI Blur Fade for selected entrances on the dashboard preview, explorer heading and contributor portraits. |
| Companies and features | Magic UI Marquee with original colors in light mode and light monochrome logos on a transparent background in dark mode, interactive feature explorer with Magic UI Ripple. |
| Journey | Four alternating icon positions on a dotted wave, vertical on phones. Animated Beam and synchronized icon light. Caveat Brush on the four stage titles and highlighted “to possibility.”, Geist descriptions and mono numerals. |
| FAQ | 40/60 desktop layout, stacked on mobile. Handwritten highlighted “honest answers.”, transparent astronaut, gentle floating reaction and shadcn Accordion. |
| Contributors and footer | Handwritten highlighted “for students.”, four pastel masked portraits with staggered Blur Fade and restrained hover. Four columns on desktop, two on tablet and one on narrow phones. Keep the oversized wordmark and decorative Meteors. |

Keep Dot Pattern within the hero and Ripple within the explorer. The final CTA
and Retro Grid have been retired. Do not add animated backgrounds to the journey,
FAQ or team. Preserve automatic motion safeguards without visible Pause or Resume controls.
Pause the journey and mascot when the document is hidden.
With reduced motion or unavailable effects, show complete text and cards immediately,
use still highlights, buttons, frames and backgrounds, and show the company list, journey
and footer without movement. Keep labels, reading order, focus and actions equivalent.
Motion must serve comprehension or emphasis. Preserve
readability, performance and the static experience across both themes. During planning,
verify availability, compatibility, licensing and attribution for each selected component.
Use Motion only when required. Avoid unnecessary dependencies and seek approval for
material substitutions. No component availability or license is assumed verified here.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001.** At least four of five representative first-time students or graduates
  can describe the offer, identify a current resource and distinguish an upcoming
  capability after one minute on Home without guidance.
- **SC-002.** From Home, a signed-out visitor can read a sample in at most two actions.
  Every published sample opens without registration. Launch includes at least two samples.
- **SC-003.** All eight routes open directly and through navigation. A full link review
  finds zero broken destinations, missing section targets or misleading account actions.
  All eight routes have distinct titles and summaries.
- **SC-004.** Across the 64 route, theme and width combinations below, no page scrolls
  horizontally or clips required content. Both theme choices survive navigation and
  reopening in every supported persistence test. Visual review must find zero unapproved
  layout changes across the baseline set. All eight pages share the same design rules.
  A reviewer can trace a heading, surface, button and theme change to shared definitions
  usable independently of the public page layout.
- **SC-005.** All actions work by keyboard with zero focus traps. Normal text reaches
  4.5:1 contrast, large text and essential control boundaries reach 3:1. All eight FAQ
  topics open and close correctly. Reduced motion removes all nonessential movement.
  For each public route on mobile and desktop, target the following Core Web Vitals at
  the 75th percentile of real visits, separately for each metric and device class over
  a rolling 28 days. Largest Contentful Paint (LCP) must be ≤ 2.5 seconds, Interaction
  to Next Paint (INP) ≤ 200 ms and Cumulative Layout Shift (CLS) ≤ 0.10. Apply the
  pre-release checks below while field data is unavailable.
- **SC-006.** Review finds all nine Home sections, all nine required company names,
  all ten demonstration labels and all four stages and exactly four approved contributor profiles. No unsupported claims, private student
  data, unapproved public resources or unverified contact links appear.

## Required Verification

Explicitly request test tasks for each acceptance scenario and applicable edge case.
Record observed results during implementation. These checks are required.

| Coverage | Verification | Outcomes |
| --- | --- | --- |
| FR-001, FR-010–016, FR-019 | Review Home against the approved treatments, claims and availability. Run the first-visit comprehension exercise. | SC-001, SC-006 |
| FR-002, FR-019, FR-023 | Open each sample signed out. Exercise return, loading, empty, removed, failure and successful retry states. | SC-002, SC-006 |
| FR-003–009, FR-017–018, FR-021 | Visit every direct address, logo, anchor, menu, footer and external link. Check metadata, approved copy and contact fallbacks. Test account states separately. | SC-003, SC-006 |
| FR-009, FR-015, FR-020–023 | Check all routes at 320, 390, 768 and 1440 CSS pixels in both themes. Resize between widths, enlarge text to 200%, test saved and blocked preferences, keyboard order, mobile menu, FAQ announcements, contrast, pause and reduced motion. | SC-004, SC-005 |

**Performance checks (SC-005).** Before release, run three cold-cache Lighthouse
navigation audits per route per device profile against the same production build
(48 audits). Use a clean browser without extensions, signed out, default dark theme,
normal motion and fixed content. Use the standard mobile and desktop presets with
their default simulated throttling. Keep the test machine and location fixed. Record
build, URL, date, browser and Lighthouse versions, device settings, CPU and network
throttling, and individual reports. For each route and profile independently, require
median Performance ≥ 90/100, median LCP ≤ 2.5 seconds and median CLS ≤ 0.10.
Repeat the affected set after fixes. Never average away a failing route.

Use the [Core Web Vitals guidance](https://web.dev/articles/vitals) for field assessment.
Navigation audits do not establish INP. Exercise menu, theme, FAQ and preview interactions
separately before release. Where real-user samples are insufficient, record “insufficient
data” and reassess when available. Missing field data alone does not block launch.
No new visitor tracking is required.

**Visual regression and reuse (FR-020–023, SC-004–005).** Compare full-page captures
of all eight routes at 390 and 1440 CSS pixels in light and dark themes (32 baselines).
Include additional captures of the open mobile menu, expanded FAQ and open resource
preview at 390 pixels in both themes. Use the same browser version, operating system,
pixel density, settled fonts, fixed sample content and reduced motion. Review the first
baseline set manually. Compare subsequent captures against approved references and
resolve or explicitly approve every visible change before replacing a baseline.
Inspect background boundaries, footer scale, Meteors, legibility and clipping. Separately
exercise normal motion and each static alternative. Confirm the shared typography,
theme and control definitions work without the landing page shell by reviewing their
use on Explore and About. No workspace prototype is required.

Verify the unavailable account experience as part of Feature 001 delivery. Repeat
handoff tests when authentication and dashboard destinations become available. Record
deferred checks separately. No private records or writes are needed for public previews.

## Assumptions

- Approved minimum launch selection is one DSA and one core CS sample. Reading a
  worked example counts as a preview. Full lessons and saved activity are separate.
- The approved screen sizes, contrast targets and five-person comprehension exercise
  are acceptance targets. English is the initial content language.
- Contact is informational. A contact form, mailing list and social accounts are outside
  scope. Missing channels do not prevent an honest Contact page.

### Dependencies and outstanding decisions

- The product owner must select or approve the actual samples, credits and publication
  rights, and approve privacy and terms copy before public release. No placeholder
  policies may be published. Verified contact details and social destinations are optional.
- Separate authentication and dashboard features own live access, session behavior
  and the dashboard destination. Their launch dates are unknown. Neither blocks the
  public preview. Confirm availability before changing status labels or activating links.
- Planning must review fonts, icons, component rights and compatibility, including any
  company artwork. Use company names as text when artwork rights are unconfirmed.

### Scope exclusions

No student dashboard implementation, admin workspace, DSA or core CS module, personal study tools, admin panel,
live Clerk authentication integration, payments, subscriptions, pricing page, AI features or
mock tests. Future premium features may be specified independently. Keep the current
free offer distinct from future entitlements without building billing infrastructure.
