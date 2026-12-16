# PrepRocket · Feature 001 handoff · 2026-12-16

**STOP at T031.** The owner approved T020. T001–T030 and T031a–i revisions are checked.
Home is assembled and awaits visual and structural approval. Do not start T032
or any further work until explicitly authorized.
Do not commit, push, merge or deploy without separate authorization.

Latest production checks passed (14 Vitest, 19 Playwright, lint, types, build).
See reports/footer/meteors.mp4 and reports/{footer,team,faq,journey,explorer}.
The footer keeps only legal destinations. Policy content is pending. Obtain owner
and contributor approval for all four portraits and labels before publication.

## Resume safely

- Use `git status -sb` and `git log -1` on `001-public-website` to identify
  the local checkpoint. The move from `app/page.tsx` to `app/(public)/page.tsx`
  is intentional. Test reports and recordings are local only.
- Read [AGENTS.md](AGENTS.md), [Constitution v1.1.0](.specify/memory/constitution.md),
  [spec](specs/001-public-website/spec.md), [plan](specs/001-public-website/plan.md)
  and [tasks](specs/001-public-website/tasks.md). Follow the installed Next.js guides.

## Completed and verified

- T001–T009 covered setup, dependency and license review, T005 approval, strict pnpm
  installation, isolated frozen install and tooling. Retain ESLint 9.39.5 (deprecated
  compatibility pin), eslint-config-next 16.5.1, Node 26.8.2, @types/node 26.6.12
  and pnpm 12.16.1. Keep `virtualStoreDirMaxLength: 60` for NTFS symlink resolution.
  Next uses Turbopack. Vite is for tests only.
- T010–T019 added three shadcn primitives, 13 reviewed Magic UI sources, shared
  tokens, theme controls, branding, public layout, navigation, mobile Sheet and footer.
  See [source notices](THIRD_PARTY_NOTICES.md).

## Current design and review

- Keep the fixed floating navbar, hero with dotted background and illustrated
  milestones, dashboard preview, company marquee, ten interactive previews,
  four-stage roadmap, mascot FAQ, contributor profiles and Meteors footer.
- Keep dark as the default, persistent themes, Geist and selective Caveat Brush.
  The latest revision removes per-section playback controls. Retain reduced
  motion and visibility safeguards. Earlier captures can show retired controls.
- Verify logo permissions and contributor consent before release. The achievement
  labels are owner-supplied. The examples do not represent live student activity.
- Explore, account notices at their destination routes, About, Contact and policies
  remain later work. Clerk, Supabase and functional dashboards are out of scope.
- Full release verification still includes 64 responsive combinations, 38 visual
  comparisons, 48 Lighthouse audits and the five-person usability exercise.
