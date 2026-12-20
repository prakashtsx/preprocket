# Implementation Plan — Authentication and user management

**Branch** `002-authentication` · **Base** `9e65433` · **Date** 2026-12-17 · [Approved specification](spec.md)

## Summary

Give students Google and passwordless email code access through the existing Clerk development application. Keep Home publicly renderable, make its account controls reflect the session and limit private content to one personalized welcome page. This is a design for review. Complete task breakdown and Spec Kit analysis before coding.

## Technical Context

- Single App Router application on Node 26.8.2, pnpm 12.16.1, Next 16.5.1, React/DOM 19.3.1 and strict TypeScript 5.9.3. Local development first. No production configuration.
- Tailwind 4.3.3 via Turbopack, next-themes 0.4.6, shadcn/ui, Magic UI, Geist and Caveat Brush remain. Two new runtime packages are proposed in [research](research.md).
- Clerk owns persistence and account mutations. No local account records, additional backend, migrations, webhooks or role model. Stable user IDs are the future Feature 003 boundary.
- Vitest and Playwright cover three journeys, two methods and one protected destination. Compare Home shell, browser JS and layout stability against main. Require zero auth-induced layout shift and investigate repeatable loading regressions.
- Preserve cacheComponents, partialPrefetching, pnpm workspace settings and existing test coverage.

## Constitution Check

| Principles | Before design | After design |
| --- | --- | --- |
| I–III, XIV | Approved identity provider and specification, one application | Two reviewed runtime candidates, narrow changes, no stack exception. Dependency installation awaits approval. |
| IV, IX, XII | Preserve Home, accessible controls and truthful preview | Local Suspense, reserved controls, existing assets, no fictional dashboard metrics. Measure in browser. |
| V–VII | Private access requires verified ownership | Proxy plus fresh server checks, fixed redirects, isolated development secrets. No database changes. |
| VIII, X–XI, XIII | Separate branch, evidence and owner review required | Verification mapped below. No deployment or history changes. Tasks and analysis follow planning. |

Both design checks pass. They do not certify runtime behavior. No constitution amendment or complexity exception is proposed.

## Project Structure

### Documentation (this feature)

[Research](research.md) · [Identity model](data-model.md) · [Route and UI contract](contracts/authentication.md) · [Local validation](quickstart.md). Generate tasks separately.

### Source Code (repository root)

The current app has a root layout and one public route group. No auth pages, Clerk provider, proxy or middleware were found. Keep the existing public header, skip link, main and footer scoped to that group.

| Planned path | Responsibility |
| --- | --- |
| `app/layout.tsx`, `app/globals.css` | Root providers, theme import and minimal token mapping |
| `proxy.ts` | Clerk request context and explicit dashboard protection |
| `app/(auth)/layout.tsx` | Shared split layout with Brand and ThemeToggle |
| `app/(auth)/sign-in/[[...sign-in]]/page.tsx`, `app/(auth)/sign-up/[[...sign-up]]/page.tsx` | Localized headings and official flow including nested verification steps |
| `app/(protected)/dashboard/page.tsx` | Suspense around the private welcome and account controls |
| `components/public/account-links.tsx`, `components/public/start-link.tsx` | Session-aware desktop, Sheet and hero entry points |
| `tests/e2e/accounts.spec.ts`, `tests/e2e/home.spec.ts`, `tests/components/`, `tests/unit/` | Journeys, Home regression and focused state and policy tests |

### Implementation sequence

1. **Baseline and setup.** Record public route output and Home measurements on the approved base. Follow [quickstart](quickstart.md) for approval, scoped initialization, dependency review and development settings. Review generated changes before continuing. Do not replace the root layout or use starter pages.
2. **Provider and styling.** In the existing body keep ThemeProvider around a non-dynamic ClerkProvider and its children. Preserve fonts, metadata, dark default, class switch and preprocket-theme storage. Pass `appearance={{ theme: shadcn }}` using the named import from `@clerk/ui/themes`. Import `@clerk/ui/themes/shadcn.css` after Tailwind and before local overrides. Inspect CSS precedence against the existing :root.light and dark tokens. Scope any missing aliases to Clerk surfaces. Avoid another theme store.
3. **Access boundary.** In root proxy.ts adapt the installed SDK matcher to cover application requests, nested auth paths, dashboard descendants and any API requests while excluding framework internals and static assets. Use clerkMiddleware with createRouteMatcher and await auth.protect() for dashboard only. Match the route segment exactly including descendants. Keep /sign-in and /sign-up public. Protect any dashboard path with an extension as well. Set the local sign-in URL. Enforce the [server contract](contracts/authentication.md) independently at private reads. No client guard, route group or shared layout grants access.
4. **Branded entry.** Desktop uses a neutral Zinc split with Brand, RocketMark, restrained DotPattern and “Big dreams. Small steps. Real progress.” in the existing brush style on the left. Reuse features/home/brush.ts. Keep the official form right aligned within a centered column. Use FR-011 copy and a single accessible page heading. Avoid duplicate Clerk titles and custom verification forms. On phones show compact branding and the form first. Keep reciprocal links, Home, focus, error recovery and reduced motion. Reserve form space. Place Suspense immediately around each async entry check and catch-all SignIn or SignUp component. Preserve Clerk callback state and incomplete verification routes.
5. **Private welcome.** Render an unpersonalized loading fallback. Read identity only inside the request boundary. Show the real first name or FR-008 fallback, avatar, Brand, Home and UserButton with managed profile and sign-out. Show no statistics. On provider failure present retry and Home, with no stale profile. Avoid caching private HTML, account objects or request-derived promises across requests.
6. **Public handoff.** Keep header.tsx and hero.tsx server-rendered. AccountLinks already serves both desktop and MobileMenu with onSelect. Use Clerk client session state only in the account controls and StartLink, preserving ShimmerButton, arrow, Sheet focus handling and Explore Features. Keep functional signed-out links in static markup for no-JS access. While resolving, avoid displaying a previous identity and reserve equal dimensions. Use local Suspense for any server Show or request reader. Keep the account menu accessible above the Sheet and restore focus on dismissal. Remove account notices and update old assertions only once both routes work. Keep learning disclosures. Leave Feature 001 T031 and T039–043 statuses untouched.
7. **Acceptance.** Run the local evidence guide, review package and credential hygiene and update README and notices. Prepare the separate production checklist only after local verification. No changes to DNS, Vercel, production Clerk or deployment.

## Complexity Tracking

No parallel auth stack or generic auth framework. Keep the private check adjacent to the protected read. Extract a server-only helper only when multiple reads need the same policy. If the SDK or CLI cannot preserve these boundaries, stop and report the concrete incompatibility before changing scope.
