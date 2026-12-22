# Feature 003 validation guide

For execution after implementation approval and delivery. These are expected outcomes, not test results.

## Setup

Use the project Node and pnpm versions, an isolated Clerk development instance configured per the repository README, two distinct test accounts and installed Playwright Chromium. Keep keys in the existing ignored environment file. Never use production identities or record authentication challenges. No Supabase account is needed.

Run from the repository root. Read the installed Next.js guides before code changes.

```sh
git merge-base --is-ancestor c99e034 HEAD
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm exec vitest run
pnpm build
pnpm start --hostname localhost
```

With the production server running on localhost port 3000, run in a second terminal after the proposed dashboard suite exists.

```sh
pnpm exec playwright test accounts.spec.ts dashboard.spec.ts home.spec.ts
```

Expect every command to succeed. Verify generated Tailwind styles visually using the default build. A blocked build or missing suite remains open. Use isolated component fixtures for synthetic histories and manual isolated sessions for cases without safe automation. Disable retained traces, video and screenshots for identity-bearing tests.

## Acceptance walkthrough

| Coverage | Exercise and expected result |
| --- | --- |
| SC-001 | Give five representative students the empty dashboard independently. Ask what they can do next and whether work is saved. At least four answer both correctly within 30 seconds unaided. Record anonymous outcomes |
| SC-002 | Compare all 17 entries against [FR-005](spec.md#functional-requirements). Verify the brand returns to Dashboard, the header menu order and all actions against the [contract](contracts/dashboard.md). Reach account management and sign-out within two selections including on phones. Confirm unavailable items do nothing |
| SC-003 | At 320, 390, 768, 1024 and 1440 CSS pixels in both themes, test long names, short height, 200% zoom, touch and keyboard. Check no overflow, hidden focus or overlap. Confirm all 17 entries remain visible while main content scrolls. Toggle, reload, resize through mobile, dismiss drawer and return to desktop. Verify preference retention and blocked-storage fallback |
| SC-004 | Check [model](data-model.md) examples in isolation. Two subjects today plus one event yesterday yield two streak days. A repeated ID adds nothing. Two correct among four graded plus one ungraded gives 50%. A valid zero score remains visible. Missing coverage, stale sync and incomparable attempts never imply current results. Verify no requests to future services |
| SC-005 | Exercise both sign-in methods, direct anonymous access, revoked and expired sessions, two owners, profile edits, broken avatar, account switch, failed then successful sign-out, Back and cross-tab. Confirm no stale identity, no protected content after sign-out and unchanged Home outside the demo preview. Review logs and retained artifacts for exposure |
| SC-006 | Slow verification and abort Clerk loading in isolated tests. Confirm branded progress and existing timeout recovery. Exercise section pending, failure and retry. Inspect layout shifts, header control positions, focus, contrast and status announcements. Repeat with reduced motion. Compare delivered scripts and requests with the prior dashboard |

Record actual results and limitations separately. Obtain visual approval using anonymized examples before release.

Include dashboard-shell.spec.ts in the Playwright run. Review /dashboard/portfolio alongside /dashboard at the six SC-007 widths. Verify the active links, keyboard calendar and gallery, empty and partial states and public demo isolation. Check anonymous direct entry and two isolated owners. Preserve T015 for owner approval.

Visit /dashboard/portfolio/card from Get your PrepRocket Card. Switch variants by keyboard, confirm unavailable fields do not turn into zeros and compare the downloaded PNG against the preview. Public controls must be disabled. Test both allowed and denied avatar access. Compare the Home image with the fictional fixture only. After a production build, regenerate with `pnpm exec node tools/portfolio/render.mjs` using installed Chromium, ImageMagick and fontconfig.
