# Tasks — Dashboard and application shell

Paths start at the repository root. P indicates independent files. Story labels follow spec.md. Use contracts/dashboard.md and quickstart.md for acceptance.

## Phase 1 — Setup
- [X] T001 Verify c99e034, installed guides, notices, .gitignore and eslint.config.mjs before changing the protected page (FR-001).

## Phase 2 — Foundation
- [X] T002 Cover owner, empty and loading boundaries in tests/components/dashboard.test.tsx (FR-013–014).
- [X] T003 Define readonly contracts and selectors in features/dashboard/model.ts per data-model.md fields below (FR-008–013).
  - data-model.md — `Student.Owner`, `Student.display name`, `Student.avatar`, `Student.placement goal reference`, `Student.target company labels`, `Student.time zone`, `Student.private visibility`
  - data-model.md — `Goal and daily mission.Goal ID`, `Goal and daily mission.desired outcome`, `Goal and daily mission.target with unit`, `Goal and daily mission.optional deadline`, `Goal and daily mission.local mission date`, `Goal and daily mission.task IDs`, `Goal and daily mission.labels`, `Goal and daily mission.status`, `Goal and daily mission.optional destination`
  - data-model.md — `Topic and item progress.Subject`, `Topic and item progress.topic ID`, `Topic and item progress.item ID`, `Topic and item progress.kind`, `Topic and item progress.optional difficulty`, `Topic and item progress.attempt IDs`, `Topic and item progress.correctness`, `Topic and item progress.duration`, `Topic and item progress.completion`, `Topic and item progress.revision`, `Topic and item progress.last activity`, `Topic and item progress.resume reference`
  - data-model.md — `Study event.Event ID`, `Study event.instant`, `Study event.local calendar date`, `Study event.time zone`, `Study event.activity kind`, `Study event.related item or assessment`
  - data-model.md — `Coding profile.Platform`, `Coding profile.username`, `Coding profile.validated platform profile URL`, `Coding profile.connection and sync state`, `Coding profile.last successful sync`
  - data-model.md — `Coding snapshot.Profile reference`, `Coding snapshot.observation time`, `Coding snapshot.solved total`, `Coding snapshot.difficulty counts`, `Coding snapshot.dated activity`, `Coding snapshot.contest rating`
  - data-model.md — `Recognition.ID`, `Recognition.type`, `Recognition.criterion`, `Recognition.evidence references`, `Recognition.progress`, `Recognition.optional award date`, `Recognition.XP`, `Recognition.acknowledgement`
  - data-model.md — `Note and bookmark.ID`, `Note and bookmark.resource reference`, `Note and bookmark.created and updated times`, `Note and bookmark.private text for notes`
  - data-model.md — `Mock attempt.Attempt ID`, `Mock attempt.assessment`, `Mock attempt.comparison group`, `Mock attempt.completion time`, `Mock attempt.score`, `Mock attempt.scale`, `Mock attempt.unit`
- [X] T004 Preserve SessionView, AuthLoading and recovery in app/(protected)/dashboard/page.tsx and add section skeletons in features/dashboard/section.tsx (FR-001, FR-014).

## Phase 3 — US1 P1 MVP
Independent check — new student can choose a study step without recorded progress.
- [X] T005 [P] [US1] Test priorities and unavailable lessons in tests/unit/dashboard.test.ts (FR-006).
- [X] T006 [US1] Build greeting, mission, goal, continue and subject jump in features/dashboard/overview.tsx (FR-006–007).

## Phase 4 — US2 P1
Independent check — navigate by keyboard and touch, change theme and open account controls.
- [X] T007 [P] [US2] Cover private entry, responsive shell and menu in tests/e2e/dashboard.spec.ts and tests/components/shell.test.tsx (FR-001–005).
- [X] T008 [US2] Implement desktop preference, mobile Sheet, active navigation and tooltips in components/ui/sidebar.tsx and features/dashboard/shell/navigation.tsx (FR-002–005).
- [X] T009 [US2] Compose responsive header, matching avatar, account and sign-out actions in features/dashboard/shell/index.tsx and app/(protected)/dashboard/page.tsx (FR-001–005, FR-015).

## Phase 5 — US3 P2
Independent check — compare subject measures, activity dates and streak with known inputs.
- [X] T010 [P] [US3] Exercise deduplication, gaps, comparable scores and unknown values in tests/unit/progress.test.ts (FR-008–009).
- [X] T011 [US3] Add selectors and accessible heatmap, activity, streak and subject views in features/dashboard/progress.tsx (FR-007–009).

## Phase 6 — US4 P3
Independent check — private summary has no fake connections, rewards or sharing.
- [X] T012 [P] [US4] Test unavailable and partial summaries in tests/components/profile.test.tsx (FR-010–012).
- [X] T013 [US4] Render platform, recognition and private card inputs in features/dashboard/profile.tsx and integrate in features/dashboard/overview.tsx (FR-010–013).

## Phase 7 — Polish and validation
- [X] T014 Run lint, types, Vitest, production build and Playwright per specs/003-dashboard-shell/quickstart.md. Record evidence and limitations in specs/003-dashboard-shell/tasks.md (SC-002–006).
- [ ] T015 Obtain dashboard, Portfolio, Card and Home preview visual approval after responsive and theme review (FR-015).
- [ ] T016 Complete student exercise and remaining isolated account checks in specs/003-dashboard-shell/quickstart.md (SC-001–006).

## Dependencies and implementation strategy
Setup → foundation → US1 → US2 → US3 → US4 → validation → visual checkpoint → remaining acceptance. Start with the US1 MVP, then integrate each section in order. Write tests first. Parallel examples after foundation are T005 with T007 and T010 with T012. Serialize shared page edits.

## Visual review checkpoint · 2026-12-21

T014 records execution. The default production build gate remains open.

- Verified c99e034 ancestry on 003-dashboard. No changes to the public site, Clerk configuration, proxy, server verification, session comparison or dependencies.
- ESLint and strict TypeScript passed. Vitest passed 40 tests across 13 files. Default pnpm build failed twice when the Turbopack CSS worker was denied a port bind.
- A separate temporary project copy using the installed Tailwind compiler and Webpack production build passed. Playwright passed 26/26 Home, account and anonymous dashboard tests on that copy at localhost:3000. No change to the repository bundler.
- A separate Chromium fixture using dashboard components, test identity and simulated account actions showed no horizontal overflow at 320, 390, 768, 1024 and 1440 CSS pixels in both themes with reduced motion. Checked drawer dismissal, profile focus, sidebar persistence, tooltips, subject jump, account handler and sign-out failure. No live identity was captured.
- Pending T015 visual approval and T016 student exercise, live two-account session and recovery checks, zoom, performance and remaining accessibility evidence. Repeat default build in an environment permitting worker ports before release.

### T015 review revisions · pending owner approval

- Reproduced document overflow from absolutely positioned hidden headings and six stale tooltip popups after hovering expanded entries. Group labels now belong to the navigation layout and only compact mode mounts tooltip triggers.
- Combined Aptitude, Reasoning & Verbal in the sidebar only. All 16 entries fit in the tested layouts. Preserve keyboard access via overflow at extreme zoom.
- ESLint, strict typecheck and 40 Vitest cases passed. Playwright passed 17 cases against the isolated Webpack preview including 11 shell cases with a test identity, five authentication cases and one anonymous entry check. Desktop sizes were 1024×540 and 1440×900. Drawer widths were 320, 390 and 768 at 600 pixels tall. Both themes and reduced motion were exercised.
- Default production build remains blocked by the Turbopack worker port restriction. No live authenticated visual approval or T016 sign-off recorded.

## T015 approved extension · US5

- [x] T017 [US5] Verify spec and contract alignment and add regression cases in tests/e2e/dashboard-shell.spec.ts and tests/components/portfolio.test.tsx (FR-016–020).
- [x] T018 [US5] Share server entry in app/(protected)/dashboard/workspace.tsx, add protected portfolio/page.tsx and update navigation and workspace typography (FR-016/020).
- [x] T019 [US5] Implement owner-scoped profiles, coding history and analytics in features/portfolio/model.ts, profile.tsx and analytics.tsx following data-model.md Portfolio read model (FR-016/017).
- [x] T020 [US5] Implement 14 milestone illustrations, external award provenance, filters and dialogs in features/portfolio/badges.tsx and gallery.tsx (FR-018).
- [x] T021 [US5] Render fictional preview tooling to public/portfolio-preview.webp and update features/home/preview.tsx only on Home (FR-019).
- [ ] T022 [US5] Run quickstart checks and responsive visual matrix in tests/e2e/dashboard-shell.spec.ts. Record failures separately. T015 and T016 remain pending (SC-007/008).

- [x] T023 [US6] Cover anonymous access, variants, local export, unavailable assets and sizing in tests/e2e and tests/unit/proxy.test.ts.
- [x] T024 [US6] Refine topics, distribution, typography and profile link in features/portfolio and navigation.
- [x] T025 [US6] Add protected portfolio/card/page.tsx, responsive private variants and local PNG renderer under features/portfolio.
- [ ] T026 [US6] Validate SC-009 and record environment limits. Leave visual approval open.

### T015 Portfolio and Card validation

- ESLint and strict type checking passed. Vitest passed 49 tests. Chromium passed 54 Playwright tests including anonymous redirects, shell sizing, drawer, keyboard gallery and calendar, variants, exported PNG bytes and both CORS outcomes.
- Reviewed real components with isolated identities at 320, 390, 768, 1024, 1440 and 1920 CSS pixels, dark and light. Checked a separate populated fixture and the offline Home WebP. No fictional identity in compiled application chunks or server page output.
- Default production build initially failed to fetch fonts. Retrying with network access reached a sandbox denial binding a Turbopack worker port. An isolated Webpack production build with precompiled Tailwind CSS passed and served the browser tests.
- Leave T022 and T026 open for live signed-in verification including actual Clerk avatar permissions and default build validation. No real account or external platform was connected. T015 awaits owner visual approval and T016 remains pending.

### T015 dashboard visual follow-up

- [ ] T027 Refine the greeting, daily mission, practice list and supporting panels. Share platform marks with Portfolio and keep motion optional. Verify both themes, compact sidebar, small screens, focus and scroll stability. Keep T015 open.
