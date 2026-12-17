# Feature 001 validation guide

Use after the approved implementation exists. The starter has dev, lint, build and
start scripts only. These are future checks, not results from planning.

## Environment and commands

Use the repository root, Node 26.8.2 and pnpm 12.16.1. Record the actual OS, architecture,
commit, browser revisions and dependency lockfile. A clean validation checkout needs
the implementation lockfile, test tooling, matching Playwright browsers and a Chrome
installation for Lighthouse. Use the reviewed local Lighthouse CLI. No credentials,
external database, deployment or account are required.

~~~sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm check
pnpm start
~~~

The planned check script runs lint, typecheck, unit and component suites and production
build once. Typecheck must run `next typegen && tsc --noEmit` in that order so a clean
checkout and moved routes have current LayoutProps. Confirm the T005 Node type decision.

Skip dependency setup on an already provisioned, matching checkout. Stop on failures.
Use a second terminal against the same running production build at http://localhost:3000.
Configure Playwright to use that base URL and the planned Chromium project.

~~~sh
pnpm test:e2e
pnpm test:responsive
pnpm test:accessibility
pnpm test:visual
~~~

Use mutually exclusive Playwright file filters under tests/e2e with Chromium.
Each entry below names spec.ts files by basename. Run each group once per full pass.

| Script | Files |
| --- | --- |
| test:e2e | home, explore, accounts, footer, routes |
| test:responsive | responsive |
| test:accessibility | keyboard, theme, motion |
| test:visual | visual (tag @visual) |

At T049, before the convenience scripts exist, use the Playwright CLI against the
three accessibility files and restrict responsive.spec.ts with `--grep @early`.
Only Home and Explore are eligible (16 cases). At T063 remove that filter. T065
owns visual comparison. Browser assertions cover focus, names and announced-state
attributes. T064 owns actual screen-reader output, contrast and visual judgment.

Vitest should isolate unit and component directories from browser tests. Test unique
content keys, required credits, publication status, destination consistency, theme
fallbacks, disclosure focus and retry behavior. Cover async pages through Playwright.
Save logs, browser traces for failures and screenshots. Missing tooling means blocked.

## Journey and accessibility review

1. Open / signed out. Verify the exact slogan, both actions, nine sections, nine company
   examples and disclaimer, ten local demos, four stages, eight FAQs, four contributor profiles and labeled fictional
   preview. Verify Home-only background boundaries and no unavailable controls.
2. Follow Explore in the navigation, then open a sample. Read both approved samples without
   signup, return to the list and check attributions. Use isolated test fixtures for
   pending, empty, failed, retry, removed and unpublished records. Check that successful
   recovery clears stale messages and undisclosed content never enters public output.
3. Visit /, /explore, /about, /contact, /sign-in, /sign-up, /privacy and /terms
   directly and by link. Verify unique titles, descriptions and headings. Follow logo,
   Features, FAQ, footer legal links. Confirm valid external targets manually where
   automated checks cannot verify them. Require zero broken targets. Confirm honest
   contact fallback and approved policy text. Both registration entry points show advance
   notice and open /sign-up. Sign in opens /sign-in. Both pages offer Explore and
   the alternate path. No credential input, session simulation or live dashboard.
4. Test every route at 320, 390, 768 and 1440 CSS pixels in both themes (64 cases).
   Check document width against viewport, clipped content, 200% text, rotating or
   resizing with an open menu, sticky anchors, touch and keyboard access. Check skip
   link, tab sequence, Escape, focus return, Enter and Space on all eight FAQ items.
   Manually review screen reader names and announcements. Require normal text contrast
   ≥4.5:1 and large text and essential boundaries ≥3:1. No trapped or hidden focus.
5. Start with empty storage and light OS preference. Confirm dark first paint. Switch
   both ways, reload and reopen with the same profile. Inspect first frames and console
   for flash and hydration mismatches. Repeat with blocked storage and unsupported
   transitions. Check instant switching, retained focus and current-view theme.
6. Compare normal and reduced motion. Hover the marquee and move away to check automatic pause and resume. Check static
   content, fallback when effects fail, keyboard access and readable labels without
   hover. Verify the theme and controls on About and Explore reuse the shared foundation.

## Visual regression

Pin one Linux image and Chromium revision for comparisons. Record image digest, fonts,
viewport, device scale 1, en-US locale, UTC, stable content and clock. Capture at
390 × 844 and 1440 × 900 with both explicit themes, reduced motion set before load,
animations disabled and caret hidden. Wait for fonts, images and visible UI readiness.
Use full-page comparisons for eight routes (32 captures), then open the Home menu,
expand the first FAQ and open the first Explore preview separately at 390 pixels
in both themes (6 more). Reset state between captures.

Review the first 38 images manually. Inspect typographic hierarchy, brand emphasis,
background clipping, preview frame, accordion, focus, wordmark and Meteors. Keep stable
references for later runs. Require zero unexplained differences. Never regenerate
baselines merely to clear a failure. Separately review normal animation on real mobile
and desktop layouts before acceptance.

## Evidence and revalidation

Identify evidence by build ID, source revision plus working-tree fingerprint, lockfile
and test environment. Retain reports under ignored reports/ and approved images only
in the tracked baseline directory. At T062 record successful Chrome Performance traces
for menu open/close, theme switch, FAQ expansion/collapse and preview open/return.
Save menu, theme, faq and preview as separate JSON exports under reports/interaction/.
Record route, viewport, device and candidate, inspect input delays and long tasks and
provide all four to T067. Failure traces alone are insufficient.

Any change to rendered output, shared CSS, dependencies, runtime configuration or
production code requires a fresh build and affected checks. Repeat the full browser,
visual and performance matrices for shared changes or uncertain impact. For localized
changes repeat affected routes, profiles and interaction traces. Recheck rights and
the five-person exercise if changed material affects approval or Home comprehension.
Test or environment changes invalidate results from affected suites. Document why any
retained evidence still applies to the final candidate. Documentation-only changes
require review for accuracy. Renew affected owner approvals before closing T070.

## Performance and final acceptance

Use an idle fixed host and location. Record CPU, RAM, OS, Chrome and Lighthouse
versions, URL, date, build identifier and actual resolved CPU and network settings.
Use a clean extension-free profile, cold cache, dark default, signed out, fixed content
and normal motion. Run navigation audits serially. Run `pnpm audit:public` once for
the complete matrix. Keep unique JSON reports under reports/lighthouse/.

Use the default simulated mobile and desktop throttling profiles. Repeat each profile
three times per route with unique report names and fresh browser profiles. Retain the
48 reports outside version control. Independently compute each route/profile median
for each metric. All 16 groups must reach Performance ≥90/100, LCP ≤2.5 seconds
and CLS ≤0.10. Rerun affected groups after fixes. Record transferred script sizes,
long main-thread work and interaction traces for menu, theme, FAQ and preview separately.

After an authorized launch, evaluate available real visits at the 75th percentile over
28 days by route and mobile/desktop class. Targets are LCP ≤2.5 seconds, INP ≤200 ms
and CLS ≤0.10. Record insufficient data explicitly and revisit when available.
Lab navigation scores cannot certify INP. No new analytics collection is planned.

Conduct the SC-001 one-minute Home exercise with five representative first-time visitors.
At least four must independently explain the offer and identify a current resource
and an upcoming capability. Record aggregate outcomes only. Require manual visual and
editorial review, all applicable gates in the [plan](plan.md), and owner review of
limitations. Record future session checks as deferred, never passed.
