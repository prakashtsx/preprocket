# PrepRocket

PrepRocket is a placement preparation platform for students pursuing software engineering
roles at service companies, multinational companies and other employers.

The [PrepRocket Constitution](.specify/memory/constitution.md) governs engineering decisions,
feature planning and review. Version 1.1.0 approves shadcn/ui for functional components
and Magic UI for visual enhancements and animation. Use Motion only when an approved
component requires it.

## Local authentication

Use the linked Clerk development application with Google and email verification codes.
Provision the two Clerk keys listed in `.env.example` in ignored local configuration.
Never commit real credentials. Start with `pnpm dev` and open `/sign-in` or `/sign-up`.
The private welcome page at `/dashboard` requires a verified session.
See the [validation guide](specs/002-authentication/quickstart.md) for test scope.

## Private profile development

Run Next.js locally against **preprocket-dev** only. Use the pinned CLI through pnpm.
Follow the [hosted setup and validation guide](specs/004-supabase-foundation/quickstart.md)
for the native Clerk integration, CLI login, project verification and migration review.
Never reset the hosted database or link production.

Run `pnpm exec vitest run` for offline checks. The separate `pnpm test:integration`
and `pnpm test:profile` commands require approved isolated accounts and an explicit
target. Record executed counts and blocked checks separately. No live test result
can be inferred from the offline suite.

## Local development

Use the pnpm version declared in [package.json](package.json). From the repository root,
install the locked dependencies and start the development server.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000) or the address printed by Next.js.

## Verification

- Run `pnpm lint` for ESLint.
- Run `pnpm exec tsc --noEmit` for strict TypeScript checks.
- Run `pnpm build` for a production build.

Vitest and Playwright are approved for future feature work. This starter has no test
scripts yet. Use the [Definition of Done](.specify/memory/constitution.md#definition-of-done)
to assess readiness for review.

## Contributing

Read [AGENTS.md](AGENTS.md) for repository instructions. Follow the
[Spec Kit workflow](.specify/memory/constitution.md#workflow-and-review) for major features.
Obtain user authorization before pushing, merging or deploying.

### DSA question bank

Validate an ordered JSON array with `pnpm dsa:import path/to/questions.json`.
The default [bank](content/dsa/questions.json) preserves 190 source rows from
34 days in order. Six repeats share IDs, giving 184 unique completion records
per student at full completion. Repeated rows merge named company tags and
topic memberships. Anonymous extra company counts are excluded. The tags are
source references, not verified interview reports. Use a stable ID and a
`variant` for method-specific exercises sharing a practice link. The validator
flags missing links. Day 10’s Count Inversions 2 needs a problem statement.
The approved catalogue is available on preprocket-dev. The topic sheets save
completion, bookmarks, notes and reviews per Clerk owner. The heatmap and streak
count each question's first completion once. For future approved updates, see
the [development history procedure](supabase/README.md). The importer's
`--apply` mode retains omitted rows and relationships.
