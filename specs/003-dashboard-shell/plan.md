# Implementation Plan: PrepRocket Dashboard and Application Shell

**Branch** `003-dashboard` · **Base** `5706236` · **Date** 2026-12-21 · [Approved specification](spec.md)

## Summary

Replace the authenticated welcome body with one protected workspace. Lead with a useful study action, keep the header and grouped navigation accessible and expose only verified identity and honest availability. The private dashboard summary is available through My Profile. Full preparation modules, public profiles, notifications and integrations remain deferred.

## Technical Context

| Area | Decision |
| --- | --- |
| Language and project | Strict TypeScript, Next.js 16.5.1 App Router modular monolith, React 19.3.1 |
| Primary dependencies | Existing Clerk Next.js 7, Tailwind 4.3.3, shadcn/ui patterns, radix-ui 1.8.4, Magic UI, Lucide, next-themes. No new packages |
| Storage | Existing theme preference and a non-sensitive desktop sidebar preference only. No preparation persistence, migrations, synchronization or Supabase client |
| Testing | pnpm, Vitest, Testing Library, Playwright Chromium, manual two-account and student checks |
| Target platform | Responsive browsers from 320 CSS pixels, keyboard and touch, both themes, reduced motion |
| Performance goals | No new application data requests, artificial waits or shell displacement during section loading. Compare route scripts and layout with the baseline |
| Constraints and scale | Two protected routes, six groups, 17 entries, seven subject measures, three future coding platforms. No edits to Home outside the preview, authentication policy, credentials, OAuth or DNS |

## Constitution Check

The [constitution](../../.specify/memory/constitution.md) applies before research and after design. Both reviews pass for planning. Execution evidence remains outstanding.

| Principles | Before research | After design |
| --- | --- | --- |
| I, III, XIV | Existing stack and single application | Server-first sections and small interactive controls. Existing MIT shadcn/ui, Magic UI and Radix notices and ISC Lucide notices retained. No new component registry payload. See [license review](research.md#shell-foundation) |
| II, X, XI, XIII | Owner approved the corrected scope on a feature branch | Spec, decisions, contracts and verification linked. Await review, task breakdown and Spec Kit analysis before coding. No Git publication actions |
| IV, IX, XII | Accessible, useful first visit without fabricated records | One primary action, grouped empty summaries, responsive focus contract and reduced motion. No bundled sample histories or chart library |
| V, VI, VII | Existing Clerk and server protection remain authoritative | Owner gate covers the entire shell. No database, ownership policy change, credential changes or public sharing. Future storage requires separate review |
| VIII | Require tests for private entry and visible states | [Validation guide](quickstart.md) maps all six outcomes to automated and manual evidence including recovery and two owners |

## Project Structure

### Documentation (this feature)

Within `specs/003-dashboard-shell/`, [research](research.md) records Phase 0 decisions. Phase 1 defines the [data model](data-model.md), [UI contract](contracts/dashboard.md) and [validation guide](quickstart.md). The [specification checklist](checklists/requirements.md) records the verified authentication baseline.

### Source Code (repository root)

Proposed boundaries only.

| Location | Responsibility |
| --- | --- |
| app/(protected)/dashboard/page.tsx | Keep metadata, Suspense and dashboardUser verification. Replace the temporary welcome and avoid a second header. Place the full private shell inside SessionView |
| app/(protected)/dashboard/session-view.tsx and error.tsx | Preserve existing owner comparison, loading, mismatch and recovery paths. Keep proxy.ts and lib/dashboard-user.ts unchanged |
| features/dashboard/shell/ | Header, profile menu, preference controller and a single typed navigation inventory shared by desktop and mobile |
| features/dashboard/ | Server-rendered overview, progress, activity, recognition, coding and private summary. Shared readonly types and pure measure selectors isolated from display |
| components/ui/ | Reuse Button and Sheet. Add only the needed Sidebar, Tooltip and DropdownMenu composition. Keep dashboard-specific behavior local |
| tests/unit/, tests/components/, tests/e2e/ | Measure and state fixtures, shell interactions, dashboard.spec.ts and existing authentication and Home regression suites |

### Implementation sequence

1. **Preserve entry and identity.** Git ancestry and the application diff confirm the authentication polish from c99e034 at the planning base. Maintain the single existing verification call. Render AuthLoading in the public-safe frame during server and client checks. Within the owner gate use matching Clerk identity for header and profile, with a neutral fallback. No private data in shared layouts or caches.
2. **Compose the shell.** Use a viewport-height flex column with an auto-sized persistent header and a remaining-height row. Size navigation to that row, retaining overflow access only when minimum targets cannot fit and give main a shrinkable, independently scrolling column. Use RocketMark and a dashboard-specific brand link so the public Brand destination stays intact. Preserve the visible name on narrow screens by wrapping the header groups. Apply the [interaction contract](contracts/dashboard.md) including in-page focus and menu dismissal.
3. **Restore preferences without a flash.** Read an allowlisted expanded or compact cookie inside the existing dynamic boundary. Scope it to /dashboard with SameSite=Lax and Secure on HTTPS. Fall back to expanded on missing or invalid values and keep in-memory selection if writes fail. Use the drawer below the desktop breakpoint, initially 1024 CSS pixels, without writing desktop state. Reuse ThemeToggle and existing motion-safe utilities.
4. **Compose the dashboard.** Render the mission and primary action first. Keep optional groups visually lighter using shared typography, subtle dividers and restrained surfaces. Adapt information hierarchy only from Codolio. Use the same owner-scoped inputs in all summaries. Render known unavailable sections immediately and keep populated examples under isolated test and preview tooling. Defer real data adapters, reward issuance and provider calls.
5. **Verify.** Follow the validation guide. Compare both themes and responsive states, inspect delivered client cost and record actual evidence before acceptance. Keep all existing authentication assertions except those tied to superseded welcome presentation.

## Complexity Tracking

No constitution exceptions. No new service, schema, authentication mechanism or dependency is proposed.

## Approved T015 portfolio extension

Share a server Workspace across all three protected pages. Verify each entry rather than relying on a cached layout. Keep identity inside SessionView. Reuse the shell, preferences, state model and platform identifiers. Use Plus Jakarta Sans via next/font for workspace headings, Geist for labels and tabular numbers, Geist Mono for technical text. Keep public fonts unchanged.

Use native SVG, CSS, Radix and Lucide. No chart dependency is installed or required. Simple Icons 14.15.0 is CC0 with third-party trademark reservations. Use three local marks for identification and retain notices. Plus Jakarta Sans is OFL 1.1. No externally sourced badge artwork without documented permission.

Render the real components with a fixed fictional fixture in development tooling. Publish only the optimized WebP under public. Feature 004 owns persistence. Feature 005 must review official APIs, GraphQL permission, terms, permitted public access, rate limits, reliability and artwork rights before any retrieval.

Constitution review before and after design — original visual work, current dependencies, protected ownership, isolated demo, no secrets or persistence. No exceptions. Evidence and T015 remain separate.

### Private Card extension
Reuse verified Workspace and SessionView for the third page. Keep one high-resolution Canvas 2D drawing for screen and PNG, with a semantic text equivalent. Resolve workspace fonts and decode approved images with anonymous CORS. Gate download on successful drawing and current ownership. No image proxy, server export, storage, extra dependency or public destination. Use responsive CSS container queries for Portfolio and Card. Retain T015 visual review.
