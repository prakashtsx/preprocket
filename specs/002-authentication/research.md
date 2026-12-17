# Authentication decisions and compatibility

Reviewed 2026-12-17 against the local manifest, lockfile, installed package metadata, pnpm registry metadata and linked vendor guides. No Clerk packages are installed. These are proposed exact versions for implementation review.

## SDK and runtime

| Package | Decision | Compatibility evidence |
| --- | --- | --- |
| [@clerk/nextjs 7.15.1](https://www.npmjs.com/package/@clerk/nextjs/v/7.15.1) | Runtime, Next integration and official components | Node ≥20.9.0. Peer alternatives include Next ^16.0.10 and React/DOM ~19.3.0-0, covering 16.5.1 and 19.3.1. |
| [@clerk/ui 1.47.6](https://www.npmjs.com/package/@clerk/ui/v/1.47.6) | Runtime, shadcn theme | Node ≥20.9.0, same React/DOM range. Registry exports include ./themes and ./themes/shadcn.css. |
| [@clerk/testing 2.3.20](https://www.npmjs.com/package/@clerk/testing/v/2.3.20) | Optional development only if Playwright needs Clerk testing tokens | Node ≥20.9.0, Playwright ^1 includes 1.66.0. No Cypress installation. |
| [clerk 4.8.0](https://www.npmjs.com/package/clerk/v/4.8.0) | One-off CLI via pnpm dlx | Node ≥20.0.0. No global or project installation. |

Node 26.8.2 meets declared minimums. Keep pnpm 12.16.1 and existing TypeScript 5.9.3. All four manifests report MIT. Retain upstream copyright and license notices for distributed copies, record direct additions in THIRD_PARTY_NOTICES.md and review resolved transitive licenses and hosted service terms before acceptance. No extra React SDK, backend SDK, theme manager, OAuth client or session store is needed.

Recheck each candidate with `pnpm view <package>@<version> engines peerDependencies license --json` and check UI exports before adoption. Compare CLI changes before adding anything missing. Review pnpm-lock.yaml and run a clean frozen install with strict peers. Do not relax peers or upgrade the framework to force compatibility. Type checking, actual theme resolution, browser behavior and build remain implementation checks.

## Setup and identity

Use the [official skill router](https://clerk.com/.well-known/skills/clerk/SKILL.md), [setup procedure](https://github.com/clerk/skills/blob/main/skills/clerk-setup/SKILL.md), [CLI](https://clerk.com/docs/cli) and [MCP guide](https://clerk.com/docs/guides/ai/mcp/clerk-mcp-server). A scoped initialization may install packages, edit code and pull credentials. An unscoped or accountless initialization risks selecting another app. Existing integration requires linking or restoration only when needed.

Use [sign-up and sign-in options](https://clerk.com/docs/guides/configure/auth-strategies/sign-up-sign-in-options) for Google and **email codes**. The owner’s code decision narrows the verification choice in FR-003. Disable email links, passwords, phone and extra social login. Confirm the existing instance can support this without disrupting other consumers before changing it. Use prebuilt flows for verification, retries and profile management instead of handling proof or recovery locally.

## Rendering and protection

The [Next.js quickstart](https://clerk.com/docs/nextjs/getting-started/quickstart), [rendering guidance](https://clerk.com/docs/guides/development/rendering-modes) and installed Next guide `node_modules/next/dist/docs/app/guides/authentication-with-cache-components.md` support local request boundaries. A globally dynamic provider would unnecessarily couple public rendering to session reads. Use the [shadcn theme](https://clerk.com/docs/js-frontend/guides/customizing-clerk/appearance-prop/themes) with existing theme classes instead of a competing switch.

[Middleware](https://clerk.com/docs/reference/nextjs/clerk-middleware) requires explicit protection. For SC-002, supplement token checks with a fresh [session lookup](https://clerk.com/docs/reference/backend/sessions/get-session) on private reads so a revoked session cannot rely on an otherwise valid token. Accept the extra private round trip and measure it. Never do this on the public shell. [Force redirects](https://clerk.com/docs/guides/development/customize-redirect-urls) override supplied destinations. A fallback alone cannot enforce the single approved target.
