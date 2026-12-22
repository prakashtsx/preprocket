# Phase 0 decisions — dashboard and shell

## Identity and account actions

**Decision.** Keep the complete private shell inside the existing server verification and SessionView owner check. Read the matching Clerk user's display name and image only in small identity components. Close overlays before invoking the installed Clerk account manager via openUserProfile or using the existing sign-out flow.

**Rationale.** The verified server result in lib/dashboard-user.ts contains ID and first name. The client can supply the matching avatar without extending that result or fetching a second profile. The installed Clerk types support opening the account manager. Both Settings and Manage Account share that destination. My Profile is a private in-page jump.

**Alternatives considered.** A separate settings route would expand the protected surface. Experimental account-tab targeting and modifying Clerk's built-in menu to simulate the requested order add avoidable coupling.

## Shell foundation

**Decision.** Use a focused adaptation of the shadcn/ui Sidebar pattern in the existing New York style. Reuse Button and Sheet. Compose Tooltip and DropdownMenu from the installed radix-ui 1.8.4 primitives, using existing Lucide icons, tokens and focus styles.

**Rationale.** The repository contains no Sidebar, Tooltip or DropdownMenu wrappers. Installed Radix exports those two interaction primitives and supports React 19. The [existing notices](../../THIRD_PARTY_NOTICES.md) cover MIT shadcn/ui, Radix and Magic UI sources and ISC Lucide. Retain license and copyright notices. No new dependency or copied registry source is required. If a new snapshot is proposed later, inspect its imports, license, attribution and compatibility and record its exact source before adoption.

**Alternatives considered.** Installing an entire registry example risks overwriting shared styles. A bespoke drawer and menu would duplicate keyboard and focus behavior.

## Layout and persistence

**Decision.** Keep the header above both columns. Use a two-row header when controls and name cannot fit. A desktop preference cookie stores only expanded or compact. Read it during the existing dynamic dashboard render, pass the initial value to the navigation controller and update only on explicit desktop changes.

**Rationale.** Rendering the preferred width initially avoids a hydration shift. A browser preference is independent of account data. CSS handles responsive layout. A transient drawer never writes the preference.

**Alternatives considered.** Reading local storage after mount can move the main content. A stored mobile drawer state can obscure the next visit.

## Information hierarchy and future data

**Decision.** Put the study decision first, then evidence of progress, then optional summaries. Render server-owned empty states now and exercise full records only through isolated fixtures. Use a semantic grid with a text alternative for dated activity and the existing Magic UI ripple for authentication.

**Rationale.** This gives students a useful next action without suggesting that a lesson, connected account or reward exists. The [specification](spec.md) defines separate subject measures.

**Alternatives considered.** Sample dashboards, a universal score, animated counters and a chart package would add misleading signals or cost. Public landing-page examples stay isolated.

No unresolved design questions. External coding platform permissions and database integration are separate future investigations.
