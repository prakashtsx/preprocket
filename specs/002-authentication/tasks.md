# Feature 002 — Authentication tasks

## Phase 1 — Setup

- [x] T001 Inspect package.json, pnpm-lock.yaml, app/layout.tsx, routes, proxy, .gitignore and available Clerk tools against research.md. Check branch and approved base.
- [x] T002 Follow quickstart.md setup checklist after explicit consent. Verify CLI identity and development app. Review scoped init changes, package.json, pnpm-lock.yaml, .gitignore and placeholder-only .env.example. Configure only approved methods.

## Phase 2 — Foundation

- [x] T003 Integrate the themed provider in app/layout.tsx and app/globals.css. Preserve next.config.ts caching and verify public build output (FR-013, FR-015, FR-016).
- [ ] T004 Apply contracts/authentication.md to proxy.ts and root redirect settings. Test dashboard matching and fixed redirects in tests/unit/auth.test.ts (FR-005, FR-006).

## Phase 3 — US1 verified registration (P1)

Independent check — Start on Home, register with each approved method and verify incomplete registration cannot reach private content.

- [ ] T005 [P] [US1] Cover registration, reciprocal links, duplicate entry, cancellation, code expiry and resend in tests/e2e/accounts.spec.ts (FR-001–004, SC-001, SC-005).
- [x] T006 [P] [US1] Build app/(auth)/layout.tsx and sign-up/[[...sign-up]]/page.tsx using FR-011–014 and data-model.md Verification attempt.method, purpose, status and validity.
- [x] T007 [US1] Wire signed-out components/public/account-links.tsx and start-link.tsx after T009. Replace notice assertions in tests/e2e/home.spec.ts only when both routes work (FR-001, FR-016).

## Phase 4 — US2 sign-in and protected access (P1)

Independent check — Open /dashboard signed out, sign in, refresh and repeat after expiry and revocation.

- [x] T008 [P] [US2] Test signed-out, invalid, expired, mismatched and revoked sessions in tests/unit/auth.test.ts and unsafe destinations in tests/e2e/accounts.spec.ts (FR-004–006, SC-002, SC-005).
- [x] T009 [P] [US2] Build app/(auth)/sign-in/[[...sign-in]]/page.tsx and signed-in entry handling per contracts/authentication.md (FR-002–005, FR-011).
- [x] T010 [US2] Verify data-model.md Session.ID, user ID, status and expiry in app/(protected)/dashboard/page.tsx. Render the owner-only welcome and handle unavailable service (FR-006, FR-008, FR-015).

## Phase 5 — US3 account control (P1)

Independent check — Use two approved isolated accounts, update one and verify sign-out, history and tab isolation.

- [ ] T011 [P] [US3] Cover profile changes, cross-user isolation and sign-out in tests/e2e/accounts.spec.ts and navbar states in tests/components/accounts.test.tsx (SC-002, SC-004).
- [x] T012 [P] [US3] Add UserButton and sign-out to components/public/account-links.tsx and app/(protected)/dashboard/page.tsx. Apply data-model.md Student.user ID, primary email, verification state, name and avatar rules (FR-007–010, FR-015).
- [ ] T013 [US3] Verify components/public/mobile-menu.tsx and start-link.tsx behavior across account changes and expiry (FR-007, FR-010, FR-016).

## Phase 6 — Validation

- [ ] T014 Run quickstart.md validation, Clerk Doctor, lint, types, Vitest, build and Playwright. Compare Home and check keyboard, phone, desktop, contrast, themes and motion (SC-001–005). Report blocked real journeys separately.
- [ ] T015 Update README.md and THIRD_PARTY_NOTICES.md. Check tracked paths and secrets. Prepare production checklist only after successful local validation.

## Dependencies and parallel work

T001 → T002 → T003 → T004. Pair T005 with T006, T008 with T009 and T011 with T012. Finish T005 before T008 and T008 before T011 for shared tests. T006 precedes T009. T009 enables T007 and T010. Both precede T012 then T013. Finish with T014 and T015. Deliver the three stories together.
