# Tasks: Feature 001 — PrepRocket Public Website and Design Foundation

**Status** Proposed for review. No implementation authorized by this file.

Use [specification](spec.md), [plan](plan.md), [research](research.md), [local model](data-model.md),
[validation guide](quickstart.md), [requirements review](checklists/requirements.md) and
[Constitution v1.1.0](../../.specify/memory/constitution.md). The specification and plan are approved inputs.

## Format and paths

Paths are repository-relative proposals. After lists direct prerequisites, including
human approvals. P marks disjoint work eligible together once prerequisites pass.
Unmarked work runs serially. Record each result or blocker against its ID in this file
during authorized execution. Keep raw evidence under ignored reports/. Stop on failed
gates, fix the cause and repeat dependent checks. Never count skipped tests as passed.

Field citations use the canonical identifiers in [data-model.md](data-model.md).

**Blocking approvals.** T005, T020, T031, T034, T049, T054, T065, T067 and T071
require an explicit owner decision for that checkpoint. Present evidence, limitations
and the requested decision. Leave the task open and stop all dependent work until
approved. Silence, submitted evidence and revision requests do not constitute approval.
Record the decision, date and candidate identifier beside the task. After revisions,
rerun affected checks and obtain fresh approval for changed evidence. Only independently
authorized work with satisfied prerequisites may continue. See [evidence rules](quickstart.md#evidence-and-revalidation).

## Phase 1 — Setup and decision gate

- [X] T001 Confirm owner authorization, completed Spec Kit analysis and resolution of blockers against `specs/001-public-website/tasks.md` and `AGENTS.md`. Confirm a feature branch before edits. After none (Constitution II, X).
- [X] T002 [P] Check Node 26.8.2, pnpm 12.16.1, Next 16.5.1, React/DOM 19.3.1, strict TypeScript 5.9.3, ESLint 10 and Tailwind 4.3.3 against installed manifests, `package.json`, `pnpm-lock.yaml` and `tsconfig.json`. Record drift, engine ranges and Vercel pnpm selection risks. Compare Node 26 with @types/node 20.19.43 and assess stable 26.x types against TS 5.9.3 per research.md. After T001 (I).
- [X] T003 [P] Read `node_modules/next/dist/docs/app/getting-started/server-and-client-components.md`, route groups, metadata, caching and testing guides. Review agentFeedback, cacheComponents, partialPrefetching and the CSS loader in `next.config.ts` plus sharp permissions in `pnpm-workspace.yaml`. Record deprecations and preserve valid settings. After T001 (III).
- [X] T004 [P] Audit all 13 registry entries from `specs/001-public-website/research.md` against source imports and CSS. Prepare `THIRD_PARTY_NOTICES.md` with URLs, revisions, exact proposed versions, peer ranges, SPDX and full required notices for components, fonts, icons and tools. Resolve missing Motion/CVA metadata and avoid unused Bento icon dependencies. After T001 (I, IV).
- [X] T005 Obtain human approval of environment, dependency list, source rights and compatibility findings in `THIRD_PARTY_NOTICES.md`. Resolve unsupported peers, build restrictions or proposed substitutions explicitly before installing anything. Record the approved Node type baseline and obtain approval for the actual logo, favicon and preview illustration or their owner-reviewed designs and usage rights before inclusion. After T002, T003, T004 (I, XIV).
- [X] T006 Use pnpm only to add approved next-themes, Lucide React, Motion, rough-notation and required primitive utilities plus Vitest, jsdom, React Testing Library, Playwright and Lighthouse tooling to `package.json` and `pnpm-lock.yaml`. Verify frozen install in a clean validation checkout and no unresolved peers. Preserve existing starter. Apply only the T005-approved Node type decision and verify the selected declarations. After T005 (I, VIII).
- [X] T007 [P] Configure `vitest.config.mts` for unit and component suites only, DOM environment where needed and root alias. Verify discovery excludes browser specs. After T006 (VIII).
- [X] T008 [P] Configure `playwright.config.ts` for production localhost, pinned Chromium, deterministic projects and failure traces. Update `.gitignore` for reports, traces, coverage, results and diffs. Verify approved `tests/e2e/__screenshots__/` references remain trackable. After T006 (VIII).
- [X] T009 Add pnpm scripts in `package.json` for typecheck (`next typegen && tsc --noEmit`), test:unit, test:components, test:e2e restricted to core journeys per quickstart.md and check (lint, typecheck, Vitest and build). Keep dev/start/build/lint. Verify script listing and baseline lint, typecheck and production build. After T007, T008 (VIII).

### Phase 1 evidence · 2026-12-16 · 001-public-website · base ff1abfb

- T001 — Owner authorized implementation through the T005 stop after remediation and
  analysis. Requirements checklist 16/16. Confirmed feature branch before edits.
- T002 — Node 26.8.2, pnpm 12.16.1, Next 16.5.1 (Node >=20.9.0), React/DOM 19.3.1,
  TypeScript 5.9.3 strict (Node >=14.17), ESLint 10.17.0 (Node ^20.19.0 or ^22.13.0
  or >=24), Tailwind and its Turbopack loader 4.3.3 match the local baseline.
  All 12 direct manifest versions match the lockfile. Node 20.19.43 declarations
  fall outside Vitest 5.1.2's declared Node types peer range. Recommend @types/node
  26.6.12 for approval, compatible by published TS floor and proposed peer ranges.
  [Vercel](https://vercel.com/docs/package-managers) may infer pnpm 9 or 10 from
  lockfile 9.0. Retain packageManager pin and verify build logs on future authorization.
- T003 — Reviewed installed App Router guides for server/client boundaries, metadata,
  caching, route groups, typegen, Vitest and Playwright. Keep server metadata and
  unique group paths. Use production browser checks for async components. Keep
  agentFeedback, cacheComponents, partialPrefetching and Tailwind loader. Avoid
  deprecated edge runtime and route runtime exports with Cache Components. Handle
  time-dependent year explicitly. Preserve sharp and unrs-resolver build restrictions
  pending production checks. Git and ESLint ignore probes passed including source inclusion.
- T004 — [Source and notice inventory](../../THIRD_PARTY_NOTICES.md) verified against
  16 registry payload hashes, 18 proposed package manifests and their license files,
  and four upstream registry/font notices. Direct peer review includes Vite as a
  Vitest-only peer. No installs, compiled integration tests or substitutions.
- T005 — Owner approved 2026-12-16 at ff1abfb. Accept the reviewed inventory, @types/node
  26.6.12 and original brand direction pending visual review. Stop at T020.

## Phase 2 — Shared foundation

Blocking checkpoint for every story. Validate the shell on the existing Home route.

- [X] T010 Initialize reviewed shadcn settings once in `components.json`, configure `lib/utils.ts` and add only Button, Accordion and Sheet under `components/ui/`. Inspect generated diff, verify alias resolution, existing CSS pipeline and lockfile integrity. After T009 (FR-020).
- [X] T011 Import the 13 reviewed official sources into `components/magicui/` per research.md, reconcile imports, keyframes and scoped CSS in `app/globals.css`, update `THIRD_PARTY_NOTICES.md` and verify each file against its recorded revision. Typecheck all imports and investigate unexpected lockfile changes. After T010 (FR-020, FR-023).
- [X] T012 [P] Define Zinc semantic surface, text, accent, border and focus roles in `app/globals.css`. Replace Arial/system-only overrides with Geist Sans/Mono, dark fallback, explicit class variants, fluid type, spacing, gutters, radii and anchor offsets. Verify both palettes and 320px reflow. After T011 (FR-020, FR-022).
- [X] T013 [P] Create typed shared destinations in `content/public/links.ts` per data-model.md — `PublicLink.label`, `PublicLink.destination`, `PublicLink.kind`, `PublicLink.verified`. Validate intended route strings against the specification and filter unavailable channels. Check live destinations at T063. After T011 (FR-009, FR-017).
- [X] T014 [P] Write provider and switch tests in `tests/components/theme.test.tsx` for empty, invalid, saved and blocked storage, transition failure, focus and accessible state. Verify fixtures distinguish default from saved light. After T011 (FR-020, FR-023).
- [X] T015 Implement `components/theme/provider.tsx` and `components/theme/toggle.tsx` per data-model.md — `Theme.preference`. Use next-themes alone, scoped key, system off, controlled Animated Theme Toggler, no competing writes and instant reduced-motion fallback. Pass T014. After T012, T014 (FR-020).
- [X] T016 Wire provider and retained Geist variables in server `app/layout.tsx`. Apply pre-paint class, reserve switch dimensions and limit hydration suppression to root attribute. Replace starter metadata and `app/favicon.ico` with approved branding. Check pre-paint provider initialization and root attributes only. Verify mounted switching at T020 and T044. After T015 (FR-020, FR-021).
- [X] T017 Move `app/page.tsx` to `app/(public)/page.tsx`. Add server `app/(public)/layout.tsx` with skip link, main target and shared landmarks. Confirm one Home route, group-free URLs and no public shell imports in shared primitives. After T013, T016 (FR-001, FR-021).
- [X] T018 [P] Build `components/public/header.tsx` and `components/public/mobile-menu.tsx` with sticky glass, linked logo, Features, Explore, About, theme switch and compact Sheet. Check logical tab order, Escape, resize cleanup and anchor visibility. Account actions follow in US3. After T017 (FR-009, FR-022).
- [X] T019 [P] Build `components/public/footer.tsx` with oversized fluid wordmark, legal links, copyright year and Meteors (T031i). Keep static touch/keyboard links and no invented channels. Verify no clipping at both width extremes. After T017 (FR-017, FR-023).
- [X] T020 Compose header and footer in `app/(public)/layout.tsx`. Capture initial route JS, first paint and main-thread trace in `reports/shell/`. Obtain human approval of shared tokens, fonts, focus, reusable controls, layout and both themes. Confirm no client page boundary. Check interactive theme changes, first paint and hydration on the mounted shell. Verify destination strings only until their routes exist. After T018, T019 (SC-004, SC-005).

### T020 review evidence · 2026-12-16

- T006–T009 — Strict dependency resolution and isolated offline frozen install
  passed with the approved ESLint 9.39.5 pin. Vitest discovery separated both
  projects from browser tests. Playwright uses Chromium 160.0.8195.19. Report files
  are ignored and approved visual references are trackable.
- T010–T015 — Verified 16 source hashes, aliases and strict compilation. All eight
  unit/component tests passed including blocked storage, invalid choice, focus,
  transition failure, reduced motion and public targets.
- T016–T019 — Server layouts, original mark and favicon, typed navigation, Sheet,
  theme and footer composed. Chromium verified saved light on first paint, skip link,
  menu selection, Escape focus return, resize cleanup and both themes on reload.
  Both palettes passed width checks at 320, 390, 768 and 1440 px. No clipped
  controls, console errors or hydration warnings observed in the final shell run.
- T020 **approved by owner** — Build 81WHGEtImo6-c-1szlPsG passes pnpm check
  (lint, typegen, tsc, Vitest and production build). Local evidence under
  `reports/shell/` includes six PNGs, results.json and main-thread.json. First paint
  52 ms, FCP 108 ms and 214,416 bytes of JS transfer in one local desktop run.
  These are shell observations only. The temporary typography specimen replaces the
  starter page until US1. Destination pages and Home anchors are pending their tasks.
  Revisit disabled destination prefetch as those routes become available.

## Phase 3 — US1 (P1) Decide whether PrepRocket fits my goals

Goal and independent test: signed out on Home, identify the offer, ten illustrative demonstrations
and illustrative content without leaving the page. Check destination pages in their own stories.

- [X] T021 [P] [US1] Write `tests/unit/home-content.test.ts` for company uniqueness, five statuses, valid preview references, FAQ order and pricing consistency. Verify malformed fixtures fail. Own isolated records in `tests/unit/fixtures/home.ts`. Keep fixtures out of application imports and test production relationships separately at T038. After T020 (FR-012, FR-013, FR-015).
- [X] T022 [P] [US1] Write `tests/e2e/home.spec.ts` asserting nine sections in order, exact slogan, visible actions before motion, preview disclaimer, Features anchor and four stages. Include a failed illustration case. After T020 (FR-001, SC-006).
- [X] T023 [US1] Define `content/public/home.ts` per data-model.md — `Company.name`, `Company.order`, `Capability.key`, `Capability.label`, `Capability.description`, `Capability.status`, `Capability.destination`, `Capability.previewArea`, `FAQ.key`, `FAQ.question`, `FAQ.answer`, `FAQ.order`. Pass T021 with its isolated fixtures. Default to Upcoming until published content is available. Derive actual preview availability from published records at T038. After T021, T022 (FR-012, FR-013, FR-015).
- [X] T024 [P] [US1] Build `components/public/start-link.tsx` and `features/home/hero.tsx` with one accessible Shimmer Button link to /sign-up, advance availability notice, Explore Features (#features), immediate slogan, Highlighter on PrepRocket and first offer letter and radial Dot Pattern confined to hero. Verify no nested controls. After T023 (FR-010, FR-018).
- [X] T025 [P] [US1] Build `features/home/preview.tsx` using Safari, Border Beam and Blur Fade with local `public/dashboard-preview.svg`. Verify reserved dimensions, persistent illustrative label and text equivalent without live data or fake controls. After T023 (FR-011).
- [X] T026 [P] [US1] Build `features/home/companies.tsx` with theme-aware Marquee, nine required company names and disclaimer. Hide duplicate tracks from assistive technology and verify hover pause and static wrapping. After T023 (FR-012, FR-023).
- [X] T027 [P] [US1] Build the initial #features presentation (superseded by T031e). Verify each area has an accurate visible status and no unavailable links or hover-only information. After T023 (FR-013).
- [X] T028 [P] [US1] Build `features/home/journey.tsx` as an ordered journey (updated by T031f) and decorative Animated Beam. Verify readable order without animation or measurement. After T023 (FR-014).
- [X] T029 [P] [US1] Build `features/home/faq.tsx` using the shared Accordion at #faq. Check all eight answers, keyboard toggling and announced state. After T023 (FR-015).
- [X] T030 [US1] Initial final CTA reviewed and subsequently retired by T031h. After T024 (FR-016).
- [X] T031a [US1] Revise header and hero per plan. Verify active pills, compact menu, Coming soon links, six example milestones, SVG provenance, finite motion and both themes at all four widths before T031 review (FR-009, FR-010, FR-018, FR-023).
- [X] T031b [US1] Verify responsive hero connection alignment, seamless dash motion toward the rocket, viewport pause and static reduced-motion paths in features/home/study-scene.tsx and tests/e2e/home.spec.ts (FR-010, FR-023).
- [X] T031c [US1] Verify nine approved targets in content/public/home.ts and features/home/companies.tsx. Record logo permissions in research.md, test seamless spacing, hover pause, both themes and the static list, then capture review images (FR-012, FR-023, SC-006).
- [X] T031d [US1] Preview nine local SVGs with accessible names, original colors and source credits. Build phlORrj1THT_Pkr589DEH passed pnpm check and 10 Chromium tests. Review reports/logos/ and confirm brand clearance before publication (FR-012).
- [X] T031e [US1] Replace the grid in features/home/features.tsx with grouped icon navigation and ten local demos in features/home/explorer. Verify official components/magicui/ripple.tsx provenance, continuous identity, viewport pause, keyboard focus, feedback, stable dimensions, reduced motion and both themes at four widths in tests/e2e/home.spec.ts. Capture review evidence before T031 (FR-013, FR-022–023, SC-004–006).
- [X] T031f [US1] Verify four stages in features/home/roadmap, Caveat Brush headings, centered wave endpoints, unclipped text, vertical adaptation, synchronized icon timing, Highlighter and automatic motion safeguards. Profile the production build (FR-014, FR-023).
- [X] T031g [US1] Verify eight ordered FAQ records, shadcn single-answer keyboard interaction and transparent lazy-loaded public/image.png with controlled motion in features/home/faq (FR-015, FR-022–023).
- [X] T031h [US1] Replace the final CTA with features/home/contributors.tsx and contributor-profile.tsx. Verify four local portraits, metadata, masks, opt-in links, accessibility and responsive review images. Hold release for individual consent (FR-016, SC-004–006).
- [X] T031i [US5] Replace footer shortcuts and Dock with components/public/footer.tsx and components/magicui/meteors.tsx. Check continuous playback, visibility, absence of playback controls, reduced motion, legal destinations and unclipped wordmark across both themes and four widths in tests/e2e/home.spec.ts before T031 approval (FR-017).
- [ ] T031 [US1] Assemble server `app/(public)/page.tsx` with Home metadata and ordered sections. Run T021–T022 and review Home in both themes with owner for premium visual hierarchy, accurate claims, backgrounds and pacing. Obtain preliminary visual and structural approval only. Check intended link targets as attributes. T038 validates published records, T043 account destinations and T057–T063 all destinations. After T025, T026, T027, T028, T029, T030 (FR-001, SC-001, SC-006).

### T031 review evidence · 2026-12-16

Checkpoint build `oncpwUvc7zmA82WIZnqdm` passed lint, strict type checks, 14 Vitest
tests and 19 Home Chromium tests after removal of per-section playback controls.
Prior screenshots and audits predate that change. T031 stays open for human review.

Earlier production build DM_3FEDUI9MUeWoQxehck passed lint, strict type checks,
14 Vitest cases and 19 Chromium Home tests. Local reports under reports/footer
cover both themes, 320/390/768/1440px, zero scoped axe violations and meteors.mp4.
Earlier section captures remain under reports/{explorer,journey,faq,team}.
T031 visual approval remains pending. Confirm individual consent and all four
owner-supplied achievement claims before release. Policy routes await their own tasks.

Earlier evidence follows.

Build `aFe1eKPBRqdVQrw066BcU` passes pnpm check (12 Vitest tests) and 10 Chromium Home tests. See `reports/companies/` and `reports/connections/` for the current revisions. This earlier capture used the text fallback. T031 remains open for owner review.

The approved T031 navbar and hero revision supersedes the initial captures.
Build `aEEcapKHnfsaJGi2f64sO` passed pnpm check including 12 Vitest tests.
All six Chromium tests passed against production on port 3193. The four
review images in `reports/home/revision/` use reduced motion. Verified eight
theme/width combinations, keyboard navigation, active states, static paths,
normal beam rendering and account labels. T031 awaits human visual approval.

#### Initial assembly evidence

T020 approved. Home assembled. **Stop for T031 owner review.** Production build
`ONTzZ5L2rClpSoSlc6lsV` passed pnpm check (ESLint, route types, strict TypeScript,
12 Vitest tests and Next build). After local bind failures, a fresh Turbopack cache
and permitted local ports worked. Five Playwright tests passed in Chromium against
that build on port 3192. Covered server content without JS, failed image, anchors,
marquee control, keyboard FAQ and both themes at 320, 390, 768 and 1440 px.
See `reports/home/` for local captures. Review images use reduced motion.
Future page destinations were checked by attribute only. All capabilities remain
Upcoming until publication reconciliation. Leave T031 open pending owner approval.


## Phase 4 — US2 (P1) Try a preparation resource

Goal and independent test: open Explore signed out, read each published sample and
return to the list. Verify the two-action Home journey once Home is available.

- [ ] T032 [P] [US2] Write `tests/unit/previews.test.ts` for publication, unique references, credits and nonempty records. Verify draft and withdrawn fixtures cannot reach public output. After T020 (FR-002, FR-019).
- [ ] T033 [P] [US2] Write `tests/components/previews.test.tsx` and `tests/e2e/explore.spec.ts` for read/return, restored focus, empty, pending, removed, failure and successful retry. Isolate fault fixtures without public test switches. After T020 (FR-002, FR-023).
- [ ] T034 [US2] Prepare original binary search and library transaction walkthroughs for `content/public/previews.ts` in private review material. Verify worked results, missing-target case and rollback explanation. Obtain human approval of actual wording, credits and publication rights before inclusion. After T032, T033 (FR-019, SC-006).
- [ ] T035 [US2] Implement `content/public/previews.ts` per data-model.md — `Preview.slug`, `Preview.title`, `Preview.area`, `Preview.topic`, `Preview.summary`, `Preview.steps`, `Preview.rights`, `Preview.status`, `Rights.classification`, `Rights.owner`, `Rights.reviewEvidence`, `Rights.sourceUrl`, `Rights.attribution`. Pass T032 and keep private evidence outside client output. After T034 (FR-002, FR-019).
- [ ] T036 [US2] Implement inline disclosure in `features/explore/preview-list.tsx` with attribution, return focus, empty and unavailable messages. Pass T033 component cases. After T035 (FR-002, FR-022).
- [ ] T037 [US2] Render server `app/(public)/explore/page.tsx` with metadata and local published records. Handle real pending/error paths in `app/(public)/explore/loading.tsx` and `app/(public)/explore/error.tsx`. Verify retry clears stale errors without simulated latency. After T036 (FR-002, FR-023).
- [ ] T038 [US2] Reconcile live preview areas in `content/public/home.ts`. Run `tests/e2e/explore.spec.ts` and Home content tests. Verify both samples within two actions, no registration or progress writes and no stale claims. Run the same relationship assertions against production records without fixtures. After T031, T037 (FR-013, SC-002, SC-006).

## Phase 5 — US3 (P1) Start or resume preparation

Goal and independent test: follow every account entry to the correct informational
page. No credentials, session simulation or dashboard are involved.

- [ ] T039 [P] [US3] Write `tests/e2e/accounts.spec.ts` for desktop/mobile entry labels, navbar and hero Shimmer links, Sign in, reciprocal account links and return to Explore. Assert no credential fields or dashboard destination. After T031 (FR-005, FR-006, FR-018).
- [ ] T040 [US3] Build `components/public/account-notice.tsx` with distinct free registration and returning-user messages. Verify Coming soon, cross-link and public alternative for both cases. After T039 (FR-018).
- [ ] T041 [P] [US3] Add `app/(public)/sign-in/page.tsx` with returning-user notice and distinct metadata. Verify direct access shows the correct heading and links. After T040 (FR-005).
- [ ] T042 [P] [US3] Add `app/(public)/sign-up/page.tsx` with registration notice and distinct metadata. Verify initial free offer without lifetime claims. After T040 (FR-006, FR-019).
- [ ] T043 [US3] Verify the T031 Sign In and Get Started links in `components/public/header.tsx` and `components/public/mobile-menu.tsx` using the shared Shimmer link. Run T039 against both layouts and confirm advance notices and working destinations. Record live session scenarios as future dependencies. After T038, T041, T042 (FR-009, FR-010, FR-016, FR-018, SC-003).

## Phase 6 — US4 (P1) Browse comfortably on my device

Goal and independent test: complete a keyboard journey on Home and Explore at narrow
width, retain either theme, then repeat with blocked storage and reduced motion.

- [ ] T044 [P] [US4] Write `tests/e2e/theme.spec.ts` for first paint on light OS, both saved choices across navigation and reopening, invalid or denied storage, hydration console, focus and unsupported transitions. Fail on flash or competing class writes. After T043 (FR-020).
- [ ] T045 [P] [US4] Write `tests/e2e/responsive.spec.ts` with explicit eight-route × two-theme × four-width matrix (320, 390, 768, 1440). Assert 64 distinct cases, no page overflow, clipped actions or obscured headings. Author and enumerate only. Tag the 16 Home and Explore cases @early and defer all-route execution until T063. After T043 (FR-022, SC-004).
- [ ] T046 [P] [US4] Write `tests/e2e/motion.spec.ts` covering all active treatments in normal, reduced and failed-effect states. Assert immediate equivalent content, offscreen behavior, no hover requirement and usable transitions without animation. After T043 (FR-023).
- [ ] T047 [P] [US4] Add `tests/e2e/keyboard.spec.ts` for skip link, focus order, Sheet open/close, Escape, route selection, resize while open and keyboard-only Dock access. Verify no focus traps. After T043 (FR-009, FR-022).
- [ ] T048 [US4] Complete static variants and scoping in `app/globals.css`, `components/magicui/` and `features/home/`. Stop offscreen effects, clean up observers, bound dot count, disable pointer tracking on coarse inputs and end decorative loops except the pausable marquee. Pass T046. After T044, T045, T046, T047 (FR-023, SC-005).
- [ ] T049 [US4] Verify and resolve reflow, focus and theme issues in `components/theme/toggle.tsx`, `components/public/mobile-menu.tsx` and `app/globals.css`. Run T044, T046 and T047 on Home and Explore with 200% text and touch checks. Filter T045 to the 16 @early cases only. Require human mobile and desktop review. Full matrix follows US5. After T048 (FR-020, FR-022, SC-004).

## Phase 7 — US5 (P2) Check details before joining

Goal and independent test: use FAQ without a pointer and check informational routes directly
and legal pages from the footer, including when contact channels are absent.

- [ ] T050 [P] [US5] Write `tests/components/faq.test.tsx` for all five Enter/Space open-close pairs, retained focus and expanded state. Verify answers agree with published availability. After T038 (FR-015).
- [ ] T051 [P] [US5] Write `tests/e2e/footer.spec.ts` for both footer destinations, header return Home, direct anchors, legal headings and Contact fallback. Verify no dummy links. After T038 (FR-017, FR-021).
- [ ] T052 [P] [US5] Create server `app/(public)/about/page.tsx` with audience, goals, offer, limits, Explore link and unique metadata. Verify heading and shared controls work independently of Home. After T050, T051 (FR-003).
- [ ] T053 [P] [US5] Create `app/(public)/contact/page.tsx` using verified channels and unique metadata. Test fallback message and FAQ link with no supplied details or invented form. After T050, T051 (FR-004).
- [ ] T054 [P] [US5] Obtain owner review and approval of both actual policy texts for `content/public/policies.ts` against browser storage, data practices, permitted use and service limits. Record approved revisions privately. Block publication without both approvals. After T050, T051 (FR-007, FR-008).
- [ ] T055 [US5] Implement `content/public/policies.ts` per data-model.md — `PolicyPage.kind`, `PolicyPage.title`, `PolicyPage.content`, `PolicyPage.revision`, `PolicyPage.approved`. Verify only current approved text reaches public rendering. After T054 (FR-007, FR-008).
- [ ] T056 [US5] Render `app/(public)/privacy/page.tsx` and `app/(public)/terms/page.tsx` with distinct metadata, headings and reviewed copy. Verify against T054 revisions. After T055 (FR-007, FR-008).
- [ ] T057 [US5] Run T050–T051 and check `components/public/footer.tsx` and `features/home/faq.tsx` by keyboard on both layouts. Verify all links, announcements, current year, named social actions only where verified and return paths. After T049, T052, T053, T056 (FR-015, FR-017, SC-003).

## Phase 8 — Polish, verification and final acceptance

- [ ] T058 [P] Automate all eight direct visits, metadata uniqueness, main headings, semantic landmarks, anchors and link checks in `tests/e2e/routes.spec.ts`. Include all navigation paths. Require manual evidence for external targets automation cannot verify. After T057 (FR-021, SC-003).
- [ ] T059 [P] Implement `tests/e2e/visual.spec.ts` tagged @visual per quickstart.md. Pin Linux image, Chromium, fonts, DPR 1, en-US, UTC, clock and content. Set themes and reduced motion before navigation, await fonts/images/readiness, disable animation and hide caret. Assert 32 full pages (eight routes × both themes × 390×844 and 1440×900) plus six narrow states (open menu, first FAQ and first preview separately in each theme). After T057 (SC-004).
- [ ] T060 [P] Automate serial Lighthouse runs in `scripts/audit-public.mjs` with cold profiles and unique JSON under `reports/lighthouse/`. Verify 8 routes × 2 default profiles × 3 runs, missing-report failure and separate medians for each metric per group using fixtures. After T057 (SC-005).
- [ ] T061 Wire test:responsive, test:visual, test:accessibility and audit:public in `package.json` to the matching Playwright specs and local audit runner. Verify test listing and server prerequisites against `specs/001-public-website/quickstart.md`. Keep baseline updates explicit. Use the disjoint file groups in quickstart.md and verify by listing that each browser test belongs to exactly one group. After T058, T059, T060 (VIII).
- [ ] T062 Run pnpm check and pnpm start with `package.json`. Compare route scripts, main-thread work, LCP resource, layout shifts, image sizing and font requests against `reports/shell/`. Inspect Dock cost and policy bundles. Fix measured regressions in owning files and rebuild. Verify no Home-only chunks on policy routes. On the final rebuilt candidate capture and save the four successful performance recordings in `reports/interaction/` per quickstart.md. Block T067 if any are missing. After T061 (SC-005).
- [ ] T063 Run pnpm test:e2e, test:responsive and test:accessibility via `playwright.config.ts` against the production build. Record all 64 cases, eight direct routes and zero broken targets in `reports/browser/`. Confirm no private content, fake claims, session requests or credentials. Use no route filter for the responsive suite. Automate control names, state changes, keyboard order, focus and motion fallback. Reserve assistive technology and visual judgments for T064. After T062 (SC-002, SC-003, SC-004, SC-006).
- [ ] T064 Manually review keyboard, screen reader, touch, 200% text, both themes and translucent surfaces per `specs/001-public-website/quickstart.md`. Record contrast ≥4.5:1 normal and ≥3:1 large text and essential boundaries, visible focus and zero traps in `reports/accessibility/`. After T063 (FR-022, SC-005).
- [ ] T065 Generate 38 candidates from `tests/e2e/visual.spec.ts`. Obtain human approval of every initial image including mobile and desktop typography, spacing, wordmark, Dock, backgrounds, preview and focus. Keep only approved references in `tests/e2e/__screenshots__/`. Rerun pnpm test:visual with zero unexplained changes. After T064 (SC-004).
- [ ] T066 Run pnpm audit:public alone on an idle fixed host, signed out, dark default, normal motion and identical production content. Record versions, build, location, hardware, actual network/CPU settings and 48 reports in `reports/lighthouse/`. Require all 16 independent medians to meet Performance ≥90, LCP ≤2.5 s and CLS ≤0.10. After T065 (SC-005).
- [ ] T067 Obtain human animation and performance review using `reports/lighthouse/` and recorded menu, theme, FAQ and preview interaction traces in `reports/interaction/`. Verify normal pacing, reduced-motion parity, fallback readability and no obscured controls. Reject unapproved substitutions. Require all four T062 recordings for the reviewed build. After T066 (FR-023, SC-005).
- [ ] T068 Conduct the one-minute Home exercise from `specs/001-public-website/quickstart.md` with five representative first-time visitors. Record only aggregate counts in `reports/usability/`. Require at least four to independently explain the offer, current resource and upcoming capability. After T067 (SC-001).
- [ ] T069 Update `README.md` and `specs/001-public-website/quickstart.md` for verified commands, content review, approvals, visual environment and limitations. Document post-launch rolling 28-day real-visit p75 per route and device class (LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.10). Record insufficient data separately, no tracking or deployment. After T068 (XI, SC-005).
- [ ] T070 Reconcile `THIRD_PARTY_NOTICES.md`, `pnpm-lock.yaml`, `.gitignore` and actual diff. Verify lint, strict typecheck, all Vitest suites, production build and browser results on final candidate. Apply quickstart.md evidence invalidation rules and repeat affected checks and approvals before T071. Confirm generated reports excluded and approved baselines included. After T069 (I, VIII, X).
- [ ] T071 Confirm owner and contributor consent for photos, identity, copy and achievement before release. Present final evidence, known limitations, outstanding field checks and deferred account handoffs in `specs/001-public-website/tasks.md`. Obtain explicit human feature acceptance against Definition of Done. No push, merge or deployment implied. After T070 (SC-001, SC-002, SC-003, SC-004, SC-005, SC-006).

## Dependencies & Execution Order

Setup T001–T009 → foundation T010–T020 → story branches below → T057 → T058–T071.
The numeric order is a safe default. Only start work after all named dependencies pass.
Serialize shared file changes and test runs against the same build. Independent work may
use isolated fixtures. Never add public test routes to unblock a story.

| Story | Entry and join | Parallel example after prerequisites |
| --- | --- | --- |
| US1 | T020 → T031 | T024 and T026 after T023 |
| US2 | T020 → T037, join US1 at T038 | T032 and T033 |
| US3 | T031 → T042, join US2 at T043 | T041 and T042 |
| US4 | T043 → T049 | T044 and T046 |
| US5 | T038 → T056, join US4 at T057 | T052, T053 and T054 |

## Requirement traceability

| Requirement | Delivery tasks | Verification and outcomes |
| --- | --- | --- |
| FR-001 | T017–T031 | T022, T031, T068 · SC-001, SC-006 |
| FR-002 | T034–T038 | T032, T033, T038 · SC-002 |
| FR-003 | T052 | T051, T057 · SC-003 |
| FR-004 | T053 | T051, T057 · SC-003 |
| FR-005 | T040, T041, T043 | T039, T043 · SC-003 |
| FR-006 | T040, T042, T043 | T039, T043 · SC-003 |
| FR-007 | T054–T056 | T051, T057 · SC-003 |
| FR-008 | T054–T056 | T051, T057 · SC-003 |
| FR-009 | T013, T018, T043 | T047, T049 · SC-003, SC-005 |
| FR-010 | T024 | T022, T039 · SC-001 |
| FR-011 | T025 | T022, T065 · SC-006 |
| FR-012 | T023, T026 | T021, T046 · SC-006 |
| FR-013 | T023, T027, T038 | T021, T038, T068 · SC-001, SC-006 |
| FR-014 | T028, T031f | T022, T031 · SC-001 |
| FR-015 | T023, T029, T031g | T050, T057 · SC-005 |
| FR-016 | T031h | T031h, T068 · SC-004, SC-006 |
| FR-017 | T013, T019, T031i | T051, T057, T065 · SC-003, SC-004 |
| FR-018 | T024, T040–T043 | T039, T063 · SC-003, SC-006 |
| FR-019 | T023, T034, T035, T042 | T032, T038, T063 · SC-002, SC-006 |
| FR-020 | T010–T016 | T014, T044, T065 · SC-004 |
| FR-021 | T016, T017, T031, T037, T041, T042, T052, T053, T056 | T058, T063 · SC-003 |
| FR-022 | T012, T018, T036, T049 | T045, T047, T064 · SC-004, SC-005 |
| FR-023 | T011, T015, T026, T037, T048 | T033, T046, T067 · SC-005 |

## Implementation strategy and review dependencies

First internal MVP review is US1 on the shared shell. US2 adds the first complete
browse-and-read journey. Neither is a release cut. Finish all five stories before
acceptance. Policy copy, actual sample rights and brand assets require owner input
before publication. Missing contact channels use the approved fallback. If dependency
or browser compatibility fails, report evidence and obtain approval for any material
change. Keep content local and typed. No database, credentials, new analytics, live
Clerk, Supabase, dashboards, full learning modules, AI, mock tests or payments.

## Definition of Done

All applicable tasks and human gates have evidence on the same final candidate.
All 23 requirements and six outcomes are verified to the extent observable before
launch. Record unavailable field data and future session scenarios separately.
No open acceptance blocker, suppressed error, unauthorized content or unexplained
visual difference remains. Documentation and notices match delivery. Schema migration
and private-data checks have no applicable data path in this feature.
