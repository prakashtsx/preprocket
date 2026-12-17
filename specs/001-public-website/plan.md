# Implementation Plan: PrepRocket Public Website and Design Foundation

**Spec Kit feature** 001-public-website · **Date** 2026-12-16 · [Approved specification](spec.md)

**Status** Approved for task generation. Implementation requires separate authorization.
The [task register](tasks.md) defines the blocking owner reviews and evidence rules.
Create a feature branch for later implementation. No branch, commit or deployment here.

## Summary

Serve eight public routes from the existing Next.js app. Render public information and
approved previews on the server, then enhance small interactive regions. The student
can read a sample in two actions without a login. Establish shared design primitives
without building student or administrator workspaces.

## Technical Context

| Area | Decision |
| --- | --- |
| Runtime | Next.js 16.5.1 App Router, React and React DOM 19.3.1, strict TypeScript 5.9.3, pnpm 12.16.1. Vercel-compatible single application. |
| UI | Existing Tailwind 4.3.3 Turbopack pipeline and Geist fonts, targeted shadcn/ui and Magic UI sources, Lucide React, next-themes and Motion only where required. |
| Persistence | Typed local public content and browser theme preference. No tracking, credentials, API or database. Zod only if an untrusted runtime input appears. |
| Verification | Vitest, component tests, Playwright journeys and screenshots, manual accessibility and design review, Lighthouse and available field data. |
| Scale | Eight routes, nine Home sections, two launch previews, five capability areas, nine named companies, two themes. |
| Targets | All six specification outcomes. Per-profile median Lighthouse Performance ≥90, LCP ≤2.5 s and CLS ≤0.10. Field p75 INP ≤200 ms plus the same LCP and CLS targets. |

## Constitution Check

Reviewed against [v1.1.0](../../.specify/memory/constitution.md) before research and again
after design. Pass means the plan complies. Delivery evidence remains required.

| Principles | Before research | After design |
| --- | --- | --- |
| I, III, XIV | Pass. Existing modular monolith and approved stack. | Pass. Route groups, scoped client boundaries and typed records support later extensions. No speculative services. |
| II, X, XI, XIII | Pass. Owner approval and feature path recorded. | Pass. Planning only. Keep pnpm lockfile, focused Conventional Commits and docs current during delivery. Review tasks and run Spec Kit analysis before coding. |
| IV, IX | Pass. Both themes, accessibility and performance are explicit. | Pass. Component-level fallbacks, visual baselines, motion and measurement gates defined. |
| V, VI, VII | Pass. Only public records and local preference. | Pass. No account integration, secrets or private operations. RLS, ownership and migration checks have no applicable data path. Reassess if scope changes. |
| VIII, XII | Pass. Acceptance criteria and content review required. | Pass. Traceability below, publication controls, original sample outlines and manual acceptance evidence required. |

## Project Structure

### Documentation (this feature)

- [spec.md](spec.md) and [quality checklist](checklists/requirements.md) remain the approved
  behavioral reference. FR-001–023 already define the public routes and UI interactions.
- [research.md](research.md) records dependency decisions and all 13 component sources.
- [data-model.md](data-model.md) defines local records, proposed samples and state transitions.
- [quickstart.md](quickstart.md) defines reproducible validation after implementation.
- No separate contract document. There is no external API, shared service schema or
  independent consumer requiring a second copy of the existing route and UI requirements.

### Source Code (repository root)

Proposed paths only. Add a directory when its first consumer exists.

~~~text
app/
  layout.tsx                         shared document, metadata defaults and fonts
  globals.css                        Tailwind entry, semantic tokens and theme variants
  (public)/
    layout.tsx                       skip link, header, main, footer
    page.tsx                         Home, moved from app/page.tsx
    explore/page.tsx                 public sample list and disclosures
    about/page.tsx
    contact/page.tsx
    sign-in/page.tsx
    sign-up/page.tsx
    privacy/page.tsx
    terms/page.tsx
components/
  ui/                                shadcn primitives
  magicui/                           reviewed visual sources
  theme/                             provider and accessible theme control
  public/                            header, navigation, footer and account notices
features/
  home/                              section composition and local effects
  explore/                           preview presentation and recovery
content/public/                      typed records, public copy and rights references
lib/utils.ts                         class merging when required
public/                              reviewed local visual assets
tests/
  unit/                              content and availability checks
  components/                        synchronous interaction checks
  e2e/                               journeys and visual comparisons
~~~

**Structure decision.** Keep one root layout and retain the existing import alias.
Moving Home avoids a duplicate route. Later student and admin groups can be siblings
with separate shells. No reserved empty groups. Shared primitives consume semantic
tokens only. They must never import marketing sections or account assumptions.

## Rendering and interaction boundaries

- Root remains a Server Component. Pass server children through a small client theme
  provider. Use static per-route metadata, one main heading, semantic landmarks,
  descriptive links and direct section anchors with fixed-header scroll offsets.
  Verify starter favicon and metadata are replaced with approved branding.
- Public layout composes server-rendered navigation links and footer. Isolate mobile
  Sheet behavior, toggle, FAQ accordion, preview disclosure and measured
  effects. Keep text and links visible on initial render. Use server children instead
  of importing entire pages into client modules. Do not use a client-wide icon registry.
- Home order is navigation, hero, preview, companies, capabilities, journey, FAQ,
  contributors and footer. Bind both remaining Shimmer entry points to /sign-up, Sign in to /sign-in,
  Features to /#features and Explore to /explore. Repeat accurate availability notices.
  Dot Pattern is masked within the hero. The final CTA and Retro Grid are retired.
  Keep the oversized wordmark, copyright and two legal links server-rendered.
  Isolate Magic UI Meteors in components/magicui/meteors.tsx with scoped CSS,
  deterministic staggered trails, fewer mobile particles and transform/opacity only.
  Gate playback by intersection and tab visibility. Disconnect on
  unmount. Hide decorative trails and control under reduced motion.
- Explore reads published records locally, renders a readable selection on the same
  route and restores focus on return. Use real pending and error boundaries where
  needed. No fake network request, delay or loading screen for synchronous content.
  About, Contact and policies use reviewed copy. Keep channels absent until verified.
- Future Clerk work can replace informational account pages and supply verified server
  state to the public navigation. Future Supabase reads can map to the public records.
  Do not ship either integration, an identity stub or per-request session reads now.

## Shared design and performance

Use Zinc semantic roles for canvas, surface, text, muted text, border, accent and
focus. Define dark defaults and explicit light overrides with class-based Tailwind
variants. Share a spacing scale, radius and type hierarchy. Use Geist Sans for prose
and controls, Geist Mono for short technical examples. Center fluid containers with
responsive gutters, readable prose widths and wrapping grids. Scale the wordmark within
its container. Fix offending dimensions rather than hiding page overflow. Verify
visible focus and contrast over translucent surfaces in both modes.

Use the [controlled theme design](research.md#one-theme-owner). Check first paint with
a saved light choice, dark default, script failure and blocked storage. A stable label
and fixed-width trigger prevent layout jumps. Verify behavior on Explore and About
without relying on Home styles.

Keep the slogan visible without waiting for fonts or animation. Reuse the existing
next/font setup, avoid duplicate font requests and reserve preview dimensions. Use
local optimized assets, responsive image sizes and explicit aspect ratios. Lazy-load
below-fold imagery. Verify actual LCP before assigning any resource priority.

Record transferred JavaScript and main-thread work per route on the plain shell and
again with effects. Inspect route chunks and confirm Home-only dependencies do not
appear on policy pages. Check footer animation cost separately. Defer nonessential client
effects until near view while retaining static markup. Limit animation to small areas,
prefer transform and opacity, pause offscreen work and clean up observers on navigation.
Use finite effects except the user-pausable marquee, Ripple, hero connections, roadmap and mascot. If targets fail, isolate costly
blur, SVG node counts, pointer handlers or shared imports, adjust and rerun the failed
profile. Escalate before dropping an approved component or relaxing a threshold.

## Verification traceability

| Stories | Requirements | Planned evidence | Outcomes |
| --- | --- | --- | --- |
| 1 | FR-001, FR-010–014, FR-019 | Vitest validates capability labels and claims inventory. Browser checks order, headings, sample labeling and section boundaries. Owner review and five-person exercise. | SC-001, SC-006 |
| 2 | FR-002, FR-019, FR-023 | Content tests for publication, attribution and uniqueness. Disclosure and failure fixtures. Signed-out two-action reading and return. | SC-002, SC-006 |
| 3 | FR-005–006, FR-009, FR-016, FR-018 | All CTA destinations, Coming soon text, account cross-links, no credential fields or dashboard. Defer real session and handoff tests to their features. | SC-003, SC-006 |
| 4 | FR-009, FR-020–023 | Keyboard, storage, hydration, theme persistence, no hover dependency, resize, contrast, visual comparisons, lab and field evidence. | SC-003, SC-004, SC-005 |
| 5 | FR-003–004, FR-007–008, FR-015, FR-017, FR-021 | Accordion state, verified links, policy copy, missing channel fallback, metadata and direct visits. | SC-003, SC-005, SC-006 |

## Risks and approval boundaries

No design-stage constitutional violations. Runtime compatibility and build performance
remain unproven. For each import follow the [source review](research.md), preserve
licenses and reject peer overrides. Verify Vercel package selection and existing build
permissions without changing them speculatively. Obtain owner approval for the two
samples and policy copy before release. Optional contact and social details may stay
absent. The [validation guide](quickstart.md) defines evidence for review.

Exclude live Clerk, Supabase, student dashboard, admin workspace, study modules,
payments, subscriptions, AI and mock tests. No secrets or environment changes.
Before implementation, resolve analysis blockers and obtain explicit authorization.
Review Home structure at T031, published content at T038 and account links at T043.
Complete end-to-end verification after T057. Use the [validation guide](quickstart.md)
for suite selection, performance evidence and revalidation.

## Complexity Tracking

No exception requested. The existing application, local content and two browser
states for theme selection require no new backend, persistence layer or API contract.

### Approved T031 visual revision

Keep the existing server shell and theme provider. Use a Motion spring in
`components/ui/expanding-nav.tsx` with pathname and section visibility tracking.
Share account links between the floating bar and compact Sheet. Show Coming soon via a keyboard-accessible tooltip
on desktop and a shared notice in the compact menu, with prefetch disabled. T043 still owns destination verification.
Keep the hero copy server rendered. Use Caveat Brush above the Geist heading, BlurFade for entrances and one-time Highlighter strokes with static reduced-motion equivalents. Layer local SVG artwork, the shared rocket,
six illustrative cards and curved SVG connections with linear CSS dash motion, viewport pause in the hero.
Use static connectors under reduced motion and reflow cards below narrow scenes.
Do not change the dashboard preview, later sections or product availability.

### T031 feature explorer

Replace the Bento layout at #features. Keep the heading on the server. Use a
client island in features/home/explorer for typed metadata, grouped buttons,
selection and a single keyed demonstration. Keep the official Ripple outside
that key. Use scoped CSS for rings and timed reveals, Motion for selection and
window transitions, IntersectionObserver for visibility and native controls for
answers. Reserve the browser height and allow internal scrolling at enlarged text
sizes. Do not add routes, data services or persistent storage. Verify SC-004–006
in production Chromium, including animation identity and local state reset.

### T031 roadmap, FAQ and contributor presentation

Use one shared next/font/google Caveat Brush regular 400 declaration for selective
phrases and stage titles. Retain site-wide Geist. Use Highlighter on viewport entry.
Measure the roadmap icon centers with ResizeObserver. Drive a normalized cubic
path and icon opacity with one eight-second CSS cycle. Reserve equal mobile rows.
Check endpoints, header clearance, readable copy and pause state at every width.

The FAQ uses a server heading, client single-selection Accordion and a separate
mascot. Reserve the 1312 by 1199 aspect ratio and lazy-load /image.png. Use CSS
for breathing and a short reveal reaction. Preserve the source alpha channel.
Pause motion offscreen, on hidden tabs and under reduced motion.

Render four typed ContributorProfile instances from local data before the footer.
Use CSS and SVG clip paths, equal 5:6 frames and lazy responsive next/image assets.
Keep source proportions, with per-photo scale and position inside masks. Stagger
one-time Blur Fade reveals by 90ms and keep hover scaling inside the clip.
Test 1/2/2/4 columns at 320/390/768/1440, source mapping, alt text, keyboard links,
no-script readability, reduced motion and no horizontal overflow. No social links
are approved. Owner and contributor sign-off is required before publishing.
