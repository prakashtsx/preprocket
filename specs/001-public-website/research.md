# Feature 001 research and decisions

Reviewed 2026-12-16 against [the approved specification](spec.md). Findings are based
on installed files and upstream documentation. Registry entries can change. No package
was added and no runtime compatibility claim follows from this review.

## Retain the starter

**Decision.** Keep the root App Router, strict mode, @/* alias, ESLint, pnpm lockfile,
cacheComponents, partialPrefetching, agentFeedback and Tailwind Turbopack rule.
The installed manifests show Next 16.5.1, React and React DOM 19.3.1, TypeScript
5.9.3, Tailwind and @tailwindcss/turbopack 4.3.3, ESLint 10.17.0 and
eslint-config-next 16.5.1. Local Node is 26.8.2 and pnpm matches packageManager
12.16.1. No UI registry setup or test runners are present.

**Runtime decision for T005.** Node 26.8.2 satisfies the installed Next engine
(>=20.9.0). The installed @types/node 20.19.43 describes an older API surface.
Prefer a stable 26.x declaration release compatible with TypeScript 5.9.3 and the
tooling peers. Record the selected version and evidence before changing dependencies.
If incompatible, document the restricted API baseline and get approval for that
choice or another resolution. Do not force peers or silently upgrade TypeScript.
Keep the owner-enabled agentFeedback workflow and the paired cache and prefetch
settings. Verify behavior against the installed guides during T003.

**Rationale.** The installed Next guides under node_modules/next/dist/docs/app
cover route groups, server/client components and testing/vitest. Route groups preserve
URLs. Server children can pass through a client provider. Async Server Components
need browser coverage. The root already supplies both Geist variables. Replace the
starter Arial override and system-only media rule when implementing themes.

**Alternatives.** A new scaffold, src migration, PostCSS pipeline alongside the existing
loader or a second app would introduce duplication. Preserve pnpm-workspace.yaml build
permissions, including sharp disabled. Verify production asset handling before depending
on image transforms. [Vercel Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
and [package manager selection](https://vercel.com/docs/package-managers) support this
architecture. Match Node major and verify pnpm 12.16.1 in authorized build logs.
Lockfile format alone may select another pnpm major.

## Component acquisition and provenance

**Decision.** Use the free [Magic UI registry](https://magicui.design/docs/installation)
and [shadcn Tailwind 4 guidance](https://ui.shadcn.com/docs/tailwind-v4). For later
implementation only, the documented pnpm flow is pnpm dlx shadcn@latest init followed
by pnpm dlx shadcn@latest add @magicui/<slug>. Resolve and record the reviewed stable
CLI version in place of latest. Configure the existing app once, preserve the CSS
loader, aliases and fonts, and review every proposed CSS, utility and lockfile change.
Select only Button, Accordion and the accessible mobile Sheet primitives as needed.
Use the registry file or official manual source when CLI output would overwrite shared
files. Keep Magic UI under components/magicui and shadcn under components/ui.
Check generated imports, CSS variables, keyframes and helper paths after relocation.

**Rationale.** All 13 named components have official sources. The links below identify
the registry slugs and dependency evidence. React, local class merging and Tailwind are
shared. “Motion” means the motion package imported through motion/react.

| Component and source | Additional dependency or behavior | Adaptation and failure case |
| --- | --- | --- |
| [Dot Pattern](https://magicui.design/r/dot-pattern.json) | Imports Motion even though registry metadata omits it | Hero-only radial mask, no glow, cap dot count and profile SVG nodes. Keep static dots if animation is disabled. |
| [Highlighter](https://magicui.design/docs/components/highlighter) | [Source](https://raw.githubusercontent.com/magicuidesign/magicui/main/apps/www/registry/magicui/highlighter.tsx) uses Motion and rough-notation | Accent only PrepRocket. Render heading immediately. Use a static underline without motion. Check wrapping after fonts load. |
| [Shimmer Button](https://magicui.design/r/shimmer-button.json) | CSS animation and custom properties | Adapt the outer element to one navigable link per CTA. Avoid nested controls. Run a finite shimmer then rest. |
| [Animated Theme Toggler](https://magicui.design/r/animated-theme-toggler.json) | lucide-react, React DOM, browser view transitions | Controlled mode, with instant keyboard-safe switching if unsupported. See below. |
| [Blur Fade](https://magicui.design/r/blur-fade.json) | Motion | Preview, explorer heading and contributors. Keep content visible before enhancement. Limit blur area and duration. |
| [Safari](https://magicui.design/r/safari.json) | React SVG frame | Fixed aspect ratio, original local preview visual, no live embed. Caption and description outside the decorative frame. |
| [Border Beam](https://magicui.design/r/border-beam.json) | Motion | Single preview pass, then a static border. |
| [Marquee](https://magicui.design/r/marquee.json) | CSS keyframes | One semantic company list, hidden duplicate tracks, hover pause, static wrapping list for reduced motion. |
| [Ripple](https://magicui.design/r/ripple.json) | React memo, local cn and CSS | Replaces Bento Grid and Magic Card for FR-013. Radial edge mask, transparent fill, slower staggered transform cycles, pause via animation-play-state. |
| [Animated Beam](https://magicui.design/r/animated-beam.json) | Motion, element measurements | CSS cycle on measured cubic segments with synchronized icon lighting. Vertical on mobile. Static under reduced motion. |
| [Retro Grid](https://magicui.design/r/retro-grid.json) | CSS animation | Retired with the final CTA at T031. |
| [Meteors](https://magicui.design/r/meteors.json) | React and scoped CSS | Replace Dock and supersede Confetti. No canvas, dependency or per-frame JS. |

**License and compatibility gate.** [Magic UI MIT](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md)
requires preserving the copyright and permission notice with copied code. Retain full
notices for [shadcn](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md) and each
applicable dependency. Exclude Pro assets and demo imagery. Use company names in text.
Use one THIRD_PARTY_NOTICES.md inventory. T004 proposes source revisions, versions,
SPDX identifiers and notices. T011 records actual imports and local changes in place.
T070 reconciles the same inventory against distributed code and the final lockfile. Check exact licenses and peers for rough-notation, Motion, Lucide,
class-variance-authority, clsx, tailwind-merge, chosen primitive packages and test tools
before accepting the lockfile. Reject missing rights or unresolved peers. Verify icon
and Geist font redistribution terms separately. Use stable releases with React 19
support and avoid forced peer overrides. Test registry CSS with the installed loader.
No direct dependency on a second animation engine is proposed.

**Alternatives.** Reject installing an entire gallery or copying demos. Official source
customization is limited to semantics, accessibility, styling and measured performance.
Stop for owner approval before replacing a named visual treatment or taking on another
library. No material substitution is proposed.

## One theme owner

**Decision.** [next-themes 0.4.6 metadata](https://raw.githubusercontent.com/pacocoursey/next-themes/main/next-themes/package.json)
declares MIT and React 19 peers. Use its [App Router guidance](https://github.com/pacocoursey/next-themes)
for a small client provider, class attribute, explicit dark default, light/dark choices,
system selection disabled and one scoped key. Use controlled theme and onThemeChange
on the reviewed toggler. Its source also touches the root class during transitions.
Route writes through the provider alone and remove competing class writes if necessary.

**Rationale.** A pre-paint script and dark CSS fallback address first paint. Reserve
control space and defer theme-dependent icons until mount. Limit hydration suppression
to the root attribute changed by the provider. Verify no stale light/dark classes or
console warnings after repeated toggles. If persistence fails, keep in-memory choice.
If view transitions fail or motion is reduced, apply the same choice instantly.

**Alternatives.** A separate storage writer or OS-controlled default would conflict with
FR-020. If the provider itself fails compatibility checks, request approval before changing it.

## Verification choices

**Decision.** Use [Vitest with Next](https://nextjs.org/docs/app/guides/testing/vitest)
for pure logic and synchronous components, with jsdom and React Testing Library where
needed. Use [Playwright comparisons](https://playwright.dev/docs/test-snapshots)
for production routes and screenshots. Keep runner versions, browsers and fonts fixed.
Use [Lighthouse profiles](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md)
and [field metrics](https://web.dev/articles/vitals) as distinct evidence.

**Rationale and alternatives.** A DOM emulator cannot validate real hydration, layout,
async server rendering or field responsiveness. Avoid a second screenshot service,
new analytics client or synthetic API. See [validation procedure](quickstart.md).

Upstream license cross-checks include [rough-notation MIT](https://github.com/rough-stuff/rough-notation/blob/master/LICENSE),
[Motion MIT](https://github.com/motiondivision/motion/blob/main/LICENSE.md),
[Lucide ISC and bundled notices](https://github.com/lucide-icons/lucide/blob/main/LICENSE)
and [class-variance-authority Apache-2.0](https://github.com/joe-bell/cva/blob/main/LICENSE).
Check the exact distributed files again when versions are locked.

## Public content decision

Use typed, versioned local records and direct server reads. Two short original samples
need neither network requests nor credentials. Ship the approved sample bodies with the
Explore page and expose them inline. Prefer compile-time shape checks plus content tests
over runtime parsing of trusted constants. Reserve Zod for future untrusted boundaries.
A database, CMS adapter or separate API would add failure modes without a current consumer.

## Approved implementation decision — ESLint

The original ESLint 10.17.0 baseline failed strict peer resolution against the
installed Next config's import, jsx-a11y and React plugins. The owner approved
ESLint 9.39.5 with eslint-config-next 16.5.1. This exact pin is deprecated upstream.
Revisit when all three plugins accept a supported major. Strict resolution and
an isolated offline frozen install passed without peer overrides. Keep @types/node
26.6.12 with Node 26 and use Vite only for Vitest. No Next or Tailwind changes.

On this NTFS volume, long package symlinks can appear as ordinary files during
directory enumeration even though Node resolves them. Turbopack could not find
Radix here, while a fresh build of the same lockfile succeeded on a native volume.
Setting pnpm virtualStoreDirMaxLength to 60 restored symlink detection and the
production build. This leaves versions, peer checks and Next.js configuration intact.

### T031 artwork and design record

The college study group in `public/study-group.svg` is original project artwork.
All figures, clothing, study props and patterns were drawn directly with SVG paths
and shapes for this revision. No imported images, external fonts, references to
external assets or third-party character licenses are involved. The center mark
reuses PrepRocket's existing brand paths. Milestone icons use the installed Lucide
library under its existing notice. The company name is illustrative text only.

Use the Zinc foreground for pencil lines, use media-aware ink and paper tones in dark mode
and fade distant figures. Arrange examples around the desktop drawing and below
it on compact screens. Distinguish planned practice and assessments from the
public site preview. None of the depicted activity is a student record.

### T031 company artwork review

The owner approved showing the nine company logos in the local T031 review.
[Asset credits](../../public/companies/credits.txt) records each Commons source and
its copyright designation. The SVG files retain their original colors in light mode. Dark mode uses
a monochrome CSS filter over a transparent background. No logo files are fetched at runtime.
The source licenses and public-domain assessments concern copyright only. They
do not demonstrate trademark permission, partner status or company endorsement.
Confirm use against the brand terms below before public release. Retain company
names as alternative text and use the text fallback if release rights are unresolved.

| Target and official source | Review finding |
| --- | --- |
| [TCS brand guidelines](https://www.tcs.com/who-we-are/tcs-brand/tcs-logo) | Published identity guidance alone does not confirm this use. |
| [Infosys terms](https://www.infosys.com/terms-of-use.html) | No applicable trademark grant identified. |
| [Wipro disclaimer](https://www.wipro.com/disclaimer/) | Site reproduction restrictions apply. |
| [Accenture terms](https://www.accenture.com/en/support/terms-of-use) | Graphics reuse calls for prior consent. |
| [Cognizant terms](https://www.cognizant.com/us/en/about-cognizant/terms-conditions) | No implied trademark license. |
| [Capgemini terms](https://www.capgemini.com/us-en/terms-of-use/) | Trademark use calls for specific authorization. |
| [HCLTech disclaimer](https://www.hcltech.com/disclaimer) | No written authorization on file. |
| [Tech Mahindra terms](https://www.techmahindra.com/terms-of-use/) | Logo ownership and reproduction restrictions are stated. |
| [IBM trademark guidance](https://www.ibm.com/legal/copyright-trademark) | Separate logo permission process. |

### T031 Ripple compatibility

Verified the [official component](https://magicui.design/docs/components/ripple)
against the registry JSON and [MIT notice](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md)
recorded in THIRD_PARTY_NOTICES.md. React and the existing Tailwind pipeline
support the source directly. Verified Code2, Database, Calculator, Brain, Languages,
Building2, Timer, MessagesSquare, ChartNoAxesCombined and NotebookPen in the
installed lucide-react package. The dashboard's decorative Safari SVG stays
unchanged. A semantic frame allows real keyboard controls in the explorer.

### T031 typography and image review

Verified Caveat_Brush in the installed Next.js Google font declarations. Use
400 normal, Latin, swap and no preload for below-fold text. The [Google Fonts
license](https://github.com/google/fonts/blob/main/ofl/caveatbrush/OFL.txt)
is SIL OFL 1.1. Copyright 2015 Google Inc. See THIRD_PARTY_NOTICES.md.
Verified Lucide UserRound, BookOpen, ChartNoAxesCombined and Trophy locally.
Animated Beam retains the Magic UI measurement approach, with cubic segments
and CSS stroke offsets to avoid React updates per frame. Verify a full cycle
at desktop and phone sizes and compare icon peaks with the 100-unit intervals.

The original mascot and four transparent portraits were supplied locally.
CSS masks affect only presentation. Next.js optimizes derivatives on demand.
Do not publish until the owner and each contributor approve their photograph,
description and any achievement. No public social URLs have been supplied.

### T031 footer verification

The configured Magic UI registry returned Meteors under the Magic UI MIT license.
The reviewed shadcn 4.24.1 add dry run identified one component and theme CSS.
Adapt the registry head, tail and rotation to container-relative CSS modules, negative
delays and fixed percentages to prevent hydration differences and resize listeners.
Observe visibility and resume automatically on return. Verify automatic repeat,
keyboard operation, reduced motion and no layout shifts. See THIRD_PARTY_NOTICES.md.
